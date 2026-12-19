# RepuestosFAlco

Sistema integral de **inventario, ventas y gestión multi-sucursal** para una empresa de repuestos automotrices. Interfaz web formal con **Vue 3**, backend **Node.js + Express**, base de datos **PostgreSQL 16** y asistente de **inteligencia artificial local con Ollama** usando el modelo `qwen-coder-BrahianCastro:latest`.

La interfaz se compila manualmente con **Vite** y se publica con **Nginx**; el backend se ejecuta directamente con `node server.js` y se encarga de levantar PostgreSQL y Ollama si están detenidos.

---

## Estructura del proyecto

```text
PROYECTO-CRUD/
├── public/                 # Código fuente del frontend Vue 3 (componentes, JS, CSS)
├── package.json            # Dependencias y scripts del frontend (Vue + Vite)
├── vite.config.js          # Configuración de desarrollo y compilación
├── dist/                   # Generado por "npm run build" (no versionado)
├── web/                    # Copia del frontend compilado que sirve Nginx
├── compose.yml             # PostgreSQL + Nginx (proxy /api incluido)
├── backend/
│   ├── server.js           # Arranque del backend: node server.js
│   ├── package.json        # Dependencias propias del backend
│   ├── db.js, env.js, auth.js, stock.js, utils.js
│   ├── schema.sql, seed.js
│   ├── routes/
│   └── services/
├── .env.example
└── README.md
```

No se necesita un archivo `nginx.conf` aparte: la configuración de Nginx está integrada dentro de `compose.yml`.

---

## Requisitos

- Node.js 20 o superior y npm.
- Docker y Docker Compose v2 (para PostgreSQL y Nginx).
- Ollama instalado en el equipo anfitrión con el modelo `qwen-coder-BrahianCastro:latest` disponible (`ollama list`).

---

## Compilar el frontend (manual)

El frontend actual es Vue 3 con plantillas dentro de componentes JavaScript, sin archivos `.vue`. Vite lo empaqueta y minifica sin cambiar el diseño ni la lógica. **La compilación no se ejecuta automáticamente**: debe hacerla usted cuando modifique el frontend.

```bash
cd /home/brahian/PROYECTO-CRUD
npm install          # solo la primera vez
npm run build        # genera dist/
mkdir -p web
cp -r dist/. web/    # copia el contenido compilado a web/
```

`npm run build` no ejecuta el backend ni levanta servicios. Cada vez que recompile, copie nuevamente `dist/` dentro de `web/`.

---

## Ejecución normal (backend + Nginx)

### 1. Iniciar el backend

```bash
cd /home/brahian/PROYECTO-CRUD/backend
npm install          # solo la primera vez
node server.js
```

Al iniciar, `node server.js`:

1. Comprueba si PostgreSQL responde en `localhost:5433`.
2. Si no responde, ejecuta automáticamente `docker compose -f ../compose.yml up -d db` y espera a que la base esté lista.
3. Aplica el esquema idempotente (no borra datos; crea tablas/índices faltantes).
4. Levanta la API en `0.0.0.0:3000`.
5. Si Ollama local no responde, intenta iniciar `ollama serve`; luego precarga el modelo `qwen-coder-BrahianCastro:latest`.
6. Si el modelo requerido no está instalado, **no usa otro modelo**: el asistente responde en modo local por reglas y lo informa.

> Para que el backend pueda levantar PostgreSQL automáticamente, el servicio de Docker debe estar activo. El volumen `proyecto-crud_falco_pgdata` se reutiliza, por lo que los datos existentes se conservan.

### 2. Levantar Nginx desde la raíz

En otra terminal:

```bash
cd /home/brahian/PROYECTO-CRUD
docker compose up -d
```

Esto inicia (o reutiliza) PostgreSQL y levanta Nginx en el puerto **8080**:

- Sirve el frontend compilado desde `./web`.
- Redirige `/api/...` al backend Node en `http://host.docker.internal:3000`.
- Aplica compresión gzip y caché larga a los archivos con hash de `assets/`.

Acceso:

- Local: **http://localhost:8080**
- Desde otra computadora de la red: **http://172.25.4.217:8080** (o la IP actual del equipo anfitrión).

Detener Nginx sin borrar datos: `docker compose stop web`. Detener todo: `docker compose down` (el volumen de PostgreSQL se conserva).

### 3. Comprobar servicios

```bash
docker compose ps
docker compose logs -f web
curl http://localhost:3000/api/salud
curl http://localhost:8080/api/salud
```

---

## Usuarios de demostración

| Usuario        | Contraseña | Nombre              | Rol           | Sucursal   |
|----------------|------------|---------------------|---------------|------------|
| `admin`        | `falco123` | Administrador General | Administrador | LA PAZ   |
| `vendedor.lp`  | `falco123` | Luis Mamani         | Vendedor      | LA PAZ     |
| `vendedor.sc`  | `falco123` | Carla Rojas         | Vendedor      | SANTA CRUZ |
| `vendedor.ea`  | `falco123` | Marco Quispe        | Vendedor      | EL ALTO    |

La base de datos solo se siembra con datos de demostración cuando la tabla `productos` está vacía.

---

## Asistente Falco IA

- Botón flotante en la esquina inferior derecha; saludo inicial **"¡MUY BUENAS EN QUE PUEDO AYUDARTE!"**.
- Responde consultas del sistema usando datos reales (stock por sucursal, stock bajo, ventas del día, preventas, cotizaciones, traspasos, guías de uso y usuarios) y preguntas generales mediante Ollama.
- Modelo obligatorio: **`qwen-coder-BrahianCastro:latest`**. No se selecciona automáticamente otro modelo si falta el requerido.
- Al iniciar el backend, el modelo se precarga en segundo plano y se mantiene cargado según `OLLAMA_KEEP_ALIVE` (por defecto `30m`).
- Si Ollama o el modelo no están disponibles, responde con el motor local por palabras clave e indica que está en modo local.
- En esta versión no existe pantalla CRUD de usuarios; se administran directamente en la tabla `usuarios` de PostgreSQL.

---

## Módulos del sistema

### Mantenimiento

- **Clientes y Proveedores**: alta, edición, búsqueda, eliminación lógica, tipo TIENDA/CLIENTE/TALLER, documento NIT/CI, número, nombre, tienda, teléfono y límite de crédito.
- **Sucursales asociadas**: consulta de stock de otras sucursales por código o descripción.
- **Productos**:
  - **Nuevo producto**: código único, descripción, familia, grupo/medida, precio y stock inicial por sucursal.
  - **Consultas de producto**: búsqueda por código o descripción, stock en las tres sucursales y ajuste manual de stock.
  - **Búsqueda individual**: historial de movimientos del producto con stock antes y después, y stock actual por sucursal.
- **Traspasos**: salida de stock de origen, estado EN TRÁNSITO, recepción en destino o cancelación con devolución a origen.

### Procesos › Ventas

- **Nueva venta**, **Preventa** y **Cotización**.
- Búsqueda con cuatro filtros progresivos: familia, grupo/medida, descripción y código.
- El descuento se aplica una sola vez sobre el total (en % o Bs) y se distribuye automáticamente entre todos los productos.
- Formas de pago **QR, EFECTIVO y CHEQUE**, combinables; el monto se completa automáticamente con el total.
- **VENTA**: exige pagos completos, descuenta stock y queda PAGADA; emite ticket imprimible de 80 mm.
- **PREVENTA**: admite adelanto parcial o **crédito** (sin pago inicial, saldo pendiente por el total). Descuenta stock y queda PENDIENTE hasta su cobro desde el historial.
- **COTIZACIÓN**: no exige pago ni afecta stock; al cobrarla se valida/descuenta stock y se registran pagos.
- **Historial de documentos**: detalle, cobro de saldos, reimpresión de ticket y anulación con devolución de stock cuando corresponde.

### Optimización del catálogo de productos

- `Ventas` y `Consultas de producto` cargan los productos paginados desde PostgreSQL (40 por página) y solicitan más automáticamente al desplazarse.
- Los cuatro filtros se aplican en el servidor con la misma normalización sin acentos del frontend, conservando orden, contadores y stock por sucursal.
- `GET /api/productos/catalogo` devuelve la página, el total de coincidencias, el total de productos activos y los grupos disponibles.
- `GET /api/productos` se mantiene para otras búsquedas internas. El esquema incluye índices B-tree y trigramas (`pg_trgm`) para acelerar las consultas.
- El empaquetado con Vite, la compresión gzip de Nginx/Express y la caché de assets reducen el tiempo de carga en accesos externos por IP.

---

## Configuración

Copie `.env.example` a `.env` en la raíz si desea cambiar valores. El backend carga ese archivo automáticamente; las variables definidas en la terminal tienen prioridad.

| Variable            | Valor por defecto                         | Descripción |
|---------------------|-------------------------------------------|-------------|
| `APP_PORT`          | `8080`                                    | Puerto público de Nginx |
| `POSTGRES_PASSWORD` | `falco_pass`                              | Contraseña de PostgreSQL |
| `JWT_SECRET`        | `repuestosfalco-secreto-local`            | Clave para firmar sesiones (cámbiela en producción) |
| `OLLAMA_MODEL`      | `qwen-coder-BrahianCastro:latest`         | Modelo obligatorio de Ollama; no se sustituye por otro |
| `OLLAMA_URL`        | `http://localhost:11434`                  | URL del Ollama local |
| `OLLAMA_KEEP_ALIVE` | `30m`                                     | Tiempo que Ollama mantiene el modelo cargado |
| `DB_AUTO_START`     | `1`                                       | Si es `1`, el backend levanta PostgreSQL con Docker Compose cuando no responde |
| `OLLAMA_AUTO_START` | `1`                                       | Si es `1`, el backend intenta iniciar `ollama serve` local cuando no responde |
| `DATABASE_URL`      | `postgres://falco:falco_pass@localhost:5433/repuestosfalco` | Conexión a PostgreSQL |
| `PORT`              | `3000`                                    | Puerto de la API Node |

---

## Desarrollo local con recarga automática

```bash
# Terminal 1: backend (levanta PostgreSQL si hace falta)
cd /home/brahian/PROYECTO-CRUD/backend
npm run dev

# Terminal 2: Vite con recarga y proxy /api -> localhost:3000
cd /home/brahian/PROYECTO-CRUD
npm run dev
```

Abra la URL que muestra Vite (por defecto **http://localhost:5173**). No es necesario compilar ni copiar a `web/` para desarrollar; Nginx sigue usando `web/` para el acceso por el puerto 8080.

---

## API principal

Todas requieren `Authorization: Bearer <token>` salvo login y salud:

- `POST /api/auth/login` · `GET /api/auth/yo`
- `GET /api/salud`
- `GET/POST/PUT/DELETE /api/clientes` · `/api/proveedores`
- `GET /api/sucursales` · `GET /api/sucursales/:id/productos?q=`
- `GET /api/familias`
- `GET /api/productos` · `GET /api/productos/catalogo?pagina=&limite=&familia_id=&grupo=&descripcion=&codigo=&q=`
- `POST /api/productos` · `POST /api/productos/:id/ajuste` · `GET /api/productos/:id/historial`
- `GET/POST /api/traspasos` · `POST /api/traspasos/:id/recibir` · `/cancelar`
- `GET/POST /api/documentos` · `GET /api/documentos/:id` · `POST /api/documentos/:id/confirmar` · `/anular`
- `GET /api/dashboard`
- `POST /api/ia/chat` · `GET /api/ia/estado`

---

## Solución de problemas

- **El backend no inicia y queda esperando PostgreSQL**: verifique que Docker esté activo (`docker info`) y que exista `compose.yml` en la raíz. También puede ejecutar manualmente `docker compose up -d db` y reiniciar `node server.js`.
- **El navegador muestra 403/404 en el puerto 8080**: falta compilar/copiar el frontend a `web/`. Ejecute `npm run build` en la raíz y copie `dist/.` dentro de `web/`.
- **La web carga pero las peticiones `/api` fallan**: el backend debe estar ejecutándose con `node server.js` en el puerto 3000 y accesible desde el contenedor (`curl http://localhost:3000/api/salud`). Revise `docker compose logs -f web`.
- **No aparece la IA o responde en modo local**: compruebe `curl http://localhost:11434/api/tags` y que `ollama list` incluya exactamente `qwen-coder-BrahianCastro:latest`. El sistema no usará otro modelo como reemplazo.
- **La primera consulta de IA tarda**: el modelo se está cargando en memoria; el backend lo precarga al iniciar y lo mantiene según `OLLAMA_KEEP_ALIVE`.
- **No se ven los datos anteriores**: el volumen esperado es `proyecto-crud_falco_pgdata`; no ejecute `docker compose down -v` ni elimine ese volumen.
- **Cambiar el puerto web**: defina `APP_PORT=9090` en `.env` y ejecute `docker compose up -d`.
