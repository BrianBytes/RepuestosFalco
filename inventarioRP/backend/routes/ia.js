import { Router } from 'express';
import { spawn } from 'node:child_process';
import { pool } from '../db.js';
import { ah, HttpError } from '../utils.js';

const OLLAMA_URL = (process.env.OLLAMA_URL || 'http://localhost:11434').replace(/\/+$/, '');
// Modelo obligatorio del proyecto. Si no esta instalado no se elige otro modelo.
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'qwen-coder-BrahianCastro:latest';
const OLLAMA_AUTO_START = process.env.OLLAMA_AUTO_START !== '0';
// Mantiene el modelo cargado en memoria entre consultas para evitar recargas lentas.
const KEEP_ALIVE = process.env.OLLAMA_KEEP_ALIVE || '30m';
const dormir = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const RE_USUARIOS = /(\busuarios?\b|\badmin\b|administrador|roles?\b|contrasena|clave de acceso|crear cuenta)/;

const AYUDA = `Guia de uso del sistema RepuestosFAlco:
- Mantenimiento > Clientes y Proveedores: alta, edicion y eliminacion (tipo TIENDA/CLIENTE/TALLER, documento NIT/CI, limite de credito).
- Mantenimiento > Sucursales asociadas: consulta de stock de las otras sucursales (oculta la sucursal del usuario) por codigo de producto.
- Mantenimiento > Productos: Nuevo producto (codigo, descripcion, familia, precio y stock inicial), Consultas de producto (buscar por codigo y ajustar stock) y Busqueda individual (historial de ventas con stock antes y despues).
- Mantenimiento > Traspasos: se elige producto, cantidad, sucursal origen, sucursal destino, quien envia y quien recibe. Al registrarlo el stock sale de origen y queda EN TRANSITO; al Recibir ingresa a destino; si se Cancela vuelve a origen.
- Procesos > Ventas > Nueva venta: se buscan y agregan productos, se edita cantidad y precio unitario. El descuento se aplica UNA SOLA VEZ sobre el total del documento (en % o en Bs) y el sistema lo reparte automaticamente entre todos los productos. El monto del pago se completa solo con el total y el usuario unicamente elige el metodo de pago (QR, EFECTIVO o CHEQUE), que pueden combinarse. La venta descuenta stock y emite ticket de 80 mm.
- Preventa: igual que la venta pero admite adelanto parcial o la opcion CREDITO (sin pago inicial, todo el total queda como saldo pendiente); descuenta stock y queda PENDIENTE hasta cobrar el saldo en el historial. Cotizacion: no descuenta stock ni registra pagos; se cobra desde el historial y en ese momento descuenta stock. La anulacion devuelve el stock.
- Familias de productos: PRODUCTOS, DISCO, PRENSA, RODAMIENTO DESPLAZADOR, AMORTIGUADORES y RODAMIENTO PILOTO.
- Usuarios: IMPORTANTE, no existe una pantalla CRUD de usuarios en esta version, por lo que un ADMIN no puede crear, editar ni eliminar usuarios desde la interfaz. Los usuarios (roles ADMIN y VENDEDOR, cada uno con su sucursal) solo se crean directamente en la tabla usuarios de PostgreSQL con la contrasena cifrada con bcrypt; los usuarios demo son admin, vendedor.lp, vendedor.sc y vendedor.ea.
- La IA puede responder preguntas generales (tecnologia, matematicas, negocios, cultura, etc.) ademas de las consultas del sistema.`;

const normalizar = (s) =>
  String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

async function construirContexto(usuario, { incluirCatalogo = true } = {}) {
  const [sucursalRes, productosRes, ventasRes, conteosRes] = await Promise.all([
    pool.query('SELECT nombre FROM sucursales WHERE id = $1', [usuario.sucursal_id]),
    pool.query(
      `SELECT p.id, p.codigo, p.descripcion, f.nombre AS familia, p.grupo, p.precio,
              COALESCE(
                json_agg(json_build_object('sucursal', s.nombre, 'cantidad', COALESCE(st.cantidad, 0)) ORDER BY s.id),
                '[]'::json
              ) AS stock
       FROM productos p
       JOIN familias f ON f.id = p.familia_id
       CROSS JOIN sucursales s
       LEFT JOIN stock st ON st.producto_id = p.id AND st.sucursal_id = s.id
       WHERE p.activo = TRUE
       GROUP BY p.id, f.nombre
       ORDER BY p.codigo`,
      []
    ),
    pool.query(
      `SELECT COUNT(*)::int AS cantidad, COALESCE(SUM(total), 0) AS monto
       FROM documentos
       WHERE tipo = 'VENTA' AND estado = 'PAGADA' AND sucursal_id = $1 AND creado_en >= CURRENT_DATE`,
      [usuario.sucursal_id]
    ),
    pool.query(
      `SELECT
         (SELECT COUNT(*)::int FROM clientes WHERE activo) AS clientes,
         (SELECT COUNT(*)::int FROM traspasos WHERE estado = 'EN_TRANSITO') AS traspasos_transito,
         (SELECT COUNT(*)::int FROM documentos
           WHERE tipo = 'PREVENTA' AND estado = 'PENDIENTE' AND sucursal_id = $1) AS preventas_pendientes,
         (SELECT COUNT(*)::int FROM usuarios WHERE activo) AS usuarios,
         (SELECT string_agg(DISTINCT rol, ', ') FROM usuarios WHERE activo) AS roles`,
      [usuario.sucursal_id]
    ),
  ]);

  const sucursal = sucursalRes.rows[0]?.nombre || 'SIN SUCURSAL';
  const productos = productosRes.rows;
  const ventasHoy = ventasRes.rows[0];
  const conteos = conteosRes.rows[0];

  const stockEnSucursal = (p, nombreSucursal) => {
    const s = (p.stock || []).find((x) => x.sucursal === nombreSucursal);
    return s ? s.cantidad : 0;
  };
  const stockBajo = productos
    .map((p) => ({ codigo: p.codigo, descripcion: p.descripcion, cantidad: stockEnSucursal(p, sucursal) }))
    .filter((p) => p.cantidad < 5);

  const lineas = productos.map((p) => {
    const stock = p.stock.map((s) => `${s.sucursal} ${s.cantidad}`).join(', ');
    return `- ${p.codigo} | ${p.descripcion} | ${p.familia} | Bs ${Number(p.precio).toFixed(2)} | ${stock}`;
  });

  const texto = [
    `Fecha y hora: ${new Date().toLocaleString('es-BO')}`,
    `Usuario autenticado: ${usuario.nombre} (${usuario.rol})`,
    `Sucursal del usuario: ${sucursal}`,
    `Ventas de hoy en ${sucursal}: ${ventasHoy.cantidad} operación(es) por Bs ${Number(ventasHoy.monto).toFixed(2)}.`,
    `Preventas pendientes en ${sucursal}: ${conteos.preventas_pendientes}. Traspasos en tránsito: ${conteos.traspasos_transito}. Clientes activos: ${conteos.clientes}.`,
    `Usuarios activos: ${conteos.usuarios} (roles: ${conteos.roles || 'sin roles'}). No existe pantalla CRUD de usuarios; se administran directamente en la tabla usuarios.`,
    `Productos con stock bajo (menos de 5 unidades) en ${sucursal}: ${
      stockBajo.length ? stockBajo.map((p) => `${p.codigo} (${p.cantidad})`).join(', ') : 'ninguno'
    }`,
    `Total de productos activos: ${productos.length}.`,
    ...(incluirCatalogo
      ? ['', 'Catálogo activo (código | descripción | familia | precio | stock por sucursal):', ...lineas]
      : []),
  ].join('\n');

  return {
    texto,
    datos: { sucursal, usuario: usuario.nombre, productos, stockBajo, ventasHoy, conteos },
  };
}

export function respuestaLocal(consulta, datos, { soloCoincide = false } = {}) {
  const t = normalizar(consulta);
  const { sucursal, productos, stockBajo, ventasHoy, conteos } = datos;

  const stockTexto = (p) => p.stock.map((s) => `${s.sucursal}: ${s.cantidad}`).join(' · ');

  if (/^(hola|holi|buenas|buenos dias|buenas tardes|buenas noches|hey|saludos)[\s!.,]*$/.test(t)) {
    return `¡Muy buenas! Estoy para ayudarte con el inventario de RepuestosFAlco. Puedo informarte del stock por sucursal, productos con stock bajo, ventas del día y cómo usar el sistema.`;
  }

  if (/(stock bajo|bajo stock|agotad|reponer|critic|sin stock|stock minimo|poco stock|menos de 5)/.test(t)) {
    if (!stockBajo.length) return `Buenas noticias: en ${sucursal} no hay productos con stock bajo (menos de 5 unidades).`;
    return `Productos con stock bajo (menos de 5 unidades) en ${sucursal}:\n` +
      stockBajo.map((p) => `• ${p.codigo} — ${p.descripcion}: ${p.cantidad} unidad(es)`).join('\n');
  }

  if (/(traspaso|transferir|enviar (productos|mercaderia) a otra sucursal)/.test(t)) {
    return `Para registrar un traspaso entra a Mantenimiento > Traspasos:\n1. Busca y selecciona el producto (verás el stock de cada sucursal).\n2. Indica cantidad, sucursal de origen y sucursal de destino.\n3. Escribe quién envía y quién recibe, y pulsa "Registrar traspaso".\nEl traspaso queda EN TRÁNSITO y el stock sale de origen. Cuando llega, pulsa "Recibir" para ingresarlo al destino, o "Cancelar" para devolverlo a origen.`;
  }

  if (/(sucursales asociadas|otras sucursales|stock de otra sucursal|ver stock de|sucursal asociada)/.test(t)) {
    return `En Mantenimiento > Sucursales asociadas selecciona otra sucursal y busca un producto por código para ver su stock y descripción. Tu propia sucursal no aparece en el selector. Para mover mercadería entre sucursales usa Mantenimiento > Traspasos.`;
  }

  if (/(nueva venta|hacer una venta|registrar una venta|registrar venta|vender un producto|como (puedo )?(vender|hago|hacer|realizo|realizar|registro|registrar) (una |la )?venta|pasos para (vender|una venta))/.test(t)) {
    return `Para registrar una venta:\n1. Ve a Procesos > Ventas > Nueva venta.\n2. Busca y agrega los productos; ajusta cantidad y precio unitario si hace falta.\n3. Si corresponde, escribe el descuento sobre el total (en % o en Bs): se reparte automáticamente entre todos los productos.\n4. El monto del pago ya se completa solo con el total: elige el método (QR, efectivo o cheque) y pulsa "Registrar venta".\n5. Imprime el ticket de 80 mm.`;
  }

  if (/preventa/.test(t)) {
    return `La preventa está en Procesos > Ventas > Preventa. Descuenta stock de tu sucursal (${sucursal}) y admite dos condiciones:\n• Con adelanto: puedes reducir el monto y combinar QR, efectivo o cheque.\n• Crédito: no se registra pago inicial y todo el total queda como saldo pendiente.\nEn ambos casos queda PENDIENTE y luego la cobras desde Procesos > Historial > Preventas con el botón "Cobrar".`;
  }

  if (RE_USUARIOS.test(t)) {
    return `En esta versión no existe un módulo CRUD de usuarios en la interfaz, así que un administrador no puede crear usuarios desde las pantallas del sistema. Los usuarios (roles ADMIN y VENDEDOR, cada uno asignado a una sucursal) se crean directamente en la tabla usuarios de PostgreSQL con la contraseña cifrada con bcrypt. Actualmente hay ${conteos.usuarios ?? 0} usuario(s) activo(s) con rol(es): ${conteos.roles || 'sin roles'}. Si necesitas alta, edición o baja de usuarios desde la aplicación, se puede agregar un CRUD de usuarios.`;
  }

  if (/cotizacion/.test(t)) {
    return `La cotización está en Procesos > Ventas > Cotización. No descuenta stock ni exige pago; el descuento se aplica sobre el total. Cuando el cliente acepta, la cobras desde Procesos > Historial > Cotizaciones: el monto ya aparece completo con el total, eliges el método de pago y en ese momento se valida y descuenta el stock y se emite el ticket.`;
  }

  if (
    /(nuevo producto|producto nuevo|como (puedo )?(agregar|agrego|anadir|crear|creo|registrar|registro) (un |el )?producto|(agregar|agrego|anadir|crear|creo|registrar|registro) (un |el )?producto nuevo)/.test(t)
  ) {
    return `Para agregar un producto nuevo:\n1. Ve a Mantenimiento > Productos > Nuevo producto.\n2. Completa el código, la descripción y la familia (PRODUCTOS, DISCO, PRENSA, RODAMIENTO DESPLAZADOR, AMORTIGUADORES o RODAMIENTO PILOTO).\n3. Ingresa el precio y el stock inicial.\n4. Pulsa "Guardar producto".`;
  }

  if (/(historial|kardex|movimientos|busqueda individual|cuando se vendio|ultimas ventas del producto|historial del producto)/.test(t)) {
    return `En Mantenimiento > Productos > Búsqueda individual escribe el código de un producto para ver su historial: fechas de venta, stock en ese momento y stock actual en cada sucursal.`;
  }

  if (/(ajustar|ajuste|ajusto|aumentar stock|disminuir stock|modificar stock|editar stock|consultas de producto|consultar producto|buscar producto por codigo|donde (veo|consulto|ajusto|ajustar) (el )?stock)/.test(t)) {
    return `En Mantenimiento > Productos > Consultas de producto busca por código para ver el stock por sucursal, la descripción y la opción de ajustar el stock (sumar o restar unidades). Para ver el historial de ventas de un producto usa Búsqueda individual.`;
  }

  if (/descuento/.test(t)) {
    return `El descuento se aplica una sola vez sobre el total del documento, ya sea en porcentaje (%) o en bolivianos (Bs). El sistema lo reparte automáticamente entre todos los productos y actualiza el precio final de cada línea. En ventas y preventas el monto del pago se completa solo con el total; únicamente eliges el método de pago.`;
  }

  if (/(ticket|imprim|80|impresora)/.test(t)) {
    return `Al guardar una venta, preventa o cotización se muestra un botón para imprimir el comprobante en formato de 80 mm. Se abre el diálogo de impresión del navegador con el formato térmico; también puedes reimprimirlo desde el historial.`;
  }

  if (/cliente/.test(t)) {
    return `En Mantenimiento > Clientes puedes registrar tiendas, clientes y talleres con NIT o CI, teléfono y límite de crédito, además de editarlos o eliminarlos. En Nueva venta tienes el botón "Añadir cliente" para crearlos al instante. Hay ${conteos.clientes} clientes activos.`;
  }

  if (/proveedor/.test(t)) {
    return `En Mantenimiento > Proveedores administras los proveedores con los mismos datos que un cliente: tipo, documento NIT/CI, número, nombre, tienda, teléfono y límite de crédito.`;
  }

  if (/(resumen|ventas de hoy|vendid|vendi |cuanto.*hoy|monto.*hoy|total.*hoy)/.test(t)) {
    return `Resumen de hoy en ${sucursal}: ${ventasHoy.cantidad} venta(s) por un total de Bs ${Number(ventasHoy.monto).toFixed(2)}. Preventas pendientes en la sucursal: ${conteos.preventas_pendientes}. Traspasos en tránsito: ${conteos.traspasos_transito}.`;
  }

  // Busqueda por codigo exacto
  const porCodigo = productos.find((p) => t.includes(normalizar(p.codigo)));
  if (porCodigo) {
    return `${porCodigo.codigo} — ${porCodigo.descripcion}\nPrecio: Bs ${Number(porCodigo.precio).toFixed(2)} · Familia: ${porCodigo.familia}\nStock: ${stockTexto(porCodigo)}`;
  }

  // Busqueda por familia
  const familias = [...new Set(productos.map((p) => p.familia))];
  const familia = familias.find((f) => t.includes(normalizar(f)) || t.includes(normalizar(f).split(' ')[0]));
  if (familia) {
    const lista = productos.filter((p) => p.familia === familia);
    return `Productos de la familia ${familia} (${lista.length}):\n` +
      lista
        .map((p) => `• ${p.codigo} — ${p.descripcion} · Bs ${Number(p.precio).toFixed(2)} · ${stockTexto(p)}`)
        .join('\n');
  }

  if (!soloCoincide && /(producto|catalogo|inventario|disponible|stock)/.test(t)) {
    const porFamilia = familias.map((f) => `${f}: ${productos.filter((p) => p.familia === f).length}`).join(' · ');
    return `El catálogo tiene ${productos.length} productos activos: ${porFamilia}. Dime un código, una familia o "stock bajo" para darte más detalle.`;
  }

  if (soloCoincide) return null;

  return `Ahora mismo no puedo consultar el modelo de IA de Ollama, así que no puedo responder preguntas generales. Sí puedo ayudarte con datos del sistema:\n• Stock de un producto o de una familia (por ejemplo "discos" o "DIS-001").\n• Productos con stock bajo en ${sucursal}.\n• Resumen de ventas de hoy.\n• Cómo agregar un producto nuevo, hacer una venta, preventa (con adelanto o crédito), cotización o traspaso.\n\nAhora mismo: ${productos.length} productos activos, ${ventasHoy.cantidad} venta(s) hoy por Bs ${Number(ventasHoy.monto).toFixed(2)} y ${stockBajo.length} producto(s) con stock bajo en ${sucursal}.`;
}

/**
 * Comprueba si Ollama responde y devuelve los nombres de sus modelos.
 */
async function consultarEtiquetas(timeout = 2500) {
  try {
    const r = await fetch(`${OLLAMA_URL}/api/tags`, { signal: AbortSignal.timeout(timeout) });
    if (!r.ok) return { ok: false, nombres: [], error: new Error(`Ollama respondió ${r.status}`) };
    const data = await r.json();
    return { ok: true, nombres: (data.models || []).map((m) => m.name).filter(Boolean) };
  } catch (err) {
    return { ok: false, nombres: [], error: err };
  }
}

function ollamaEsLocal() {
  try {
    const url = new URL(OLLAMA_URL);
    return ['localhost', '127.0.0.1', '::1', '[::1]'].includes(url.hostname);
  } catch {
    return false;
  }
}

function iniciarProcesoOllama() {
  return new Promise((resolve) => {
    let resuelto = false;
    const terminar = (valor) => {
      if (resuelto) return;
      resuelto = true;
      resolve(valor);
    };

    let hijo;
    try {
      hijo = spawn('ollama', ['serve'], { detached: true, stdio: 'ignore' });
    } catch (err) {
      console.warn(`[ia] No se pudo iniciar Ollama: ${err.message}`);
      terminar(false);
      return;
    }
    hijo.once('error', (err) => {
      console.warn(`[ia] No se pudo iniciar "ollama serve": ${err.message}`);
      terminar(false);
    });
    hijo.once('spawn', () => {
      hijo.unref();
      terminar(true);
    });
  });
}

let intentoInicioOllama = null;
let ultimoFalloInicioOllama = 0;

/**
 * Si Ollama es local y no esta respondiendo, intenta levantar "ollama serve"
 * una sola vez (compartido entre peticiones concurrentes) y espera a que abra.
 */
async function asegurarServicioOllama() {
  let etiquetas = await consultarEtiquetas();
  if (etiquetas.ok) return etiquetas;
  if (!OLLAMA_AUTO_START || !ollamaEsLocal()) return etiquetas;
  if (Date.now() - ultimoFalloInicioOllama < 20000) return etiquetas;

  if (!intentoInicioOllama) {
    intentoInicioOllama = (async () => {
      console.log('[ia] Ollama no responde; iniciando "ollama serve"...');
      const lanzado = await iniciarProcesoOllama();
      if (!lanzado) {
        ultimoFalloInicioOllama = Date.now();
        return etiquetas;
      }
      for (let i = 1; i <= 30; i++) {
        await dormir(500);
        const actual = await consultarEtiquetas(1000);
        if (actual.ok) {
          console.log('[ia] Servicio Ollama iniciado y disponible.');
          return actual;
        }
      }
      ultimoFalloInicioOllama = Date.now();
      console.warn('[ia] Ollama no respondió después de iniciarlo. Se usará la respuesta local.');
      return etiquetas;
    })().finally(() => {
      intentoInicioOllama = null;
    });
  }
  return intentoInicioOllama;
}

/**
 * Devuelve exclusivamente el modelo configurado si esta instalado en Ollama.
 * No se sustituye por otro modelo aunque haya otros disponibles.
 */
let cacheModelo = { valor: undefined, expira: 0 };
let ultimoAvisoModelo = 0;

async function resolverModelo() {
  if (Date.now() < cacheModelo.expira) return cacheModelo.valor;

  let valor = null;
  const etiquetas = await asegurarServicioOllama();
  if (etiquetas.ok) {
    valor = etiquetas.nombres.find((n) => n === OLLAMA_MODEL) || null;
    if (!valor && etiquetas.nombres.length && Date.now() - ultimoAvisoModelo > 30000) {
      ultimoAvisoModelo = Date.now();
      console.warn(
        `[ia] El modelo requerido "${OLLAMA_MODEL}" no está instalado. ` +
          'No se usará otro modelo; se responderá en modo local.'
      );
    }
  }
  cacheModelo = { valor, expira: Date.now() + 15000 };
  return valor;
}

/**
 * Precarga el modelo de Ollama en segundo plano al iniciar el servidor y lo
 * mantiene cargado (keep_alive). Asi la primera consulta del usuario no tiene
 * que esperar la carga del modelo (que en CPU puede tardar casi un minuto).
 */
export async function calentarIA() {
  try {
    const modelo = await resolverModelo();
    if (!modelo) {
      console.log(
        `[ia] Ollama no disponible o falta el modelo ${OLLAMA_MODEL}: el asistente responderá en modo local.`
      );
      return;
    }
    console.log(`[ia] Precargando el modelo ${modelo} en Ollama...`);
    const r = await fetch(`${OLLAMA_URL}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: modelo,
        prompt: '',
        stream: false,
        keep_alive: KEEP_ALIVE,
        options: { num_ctx: 3072, num_predict: 1 },
      }),
      signal: AbortSignal.timeout(180000),
    });
    if (r.ok) console.log(`[ia] Modelo ${modelo} listo (se mantiene cargado ${KEEP_ALIVE}).`);
    else console.warn(`[ia] No se pudo precargar el modelo: Ollama respondió ${r.status}`);
  } catch (err) {
    console.warn('[ia] No se pudo precargar el modelo:', err.message);
  }
}

/**
 * Envia la conversacion a Ollama. Reintenta una vez ante errores 5xx o de red
 * (no ante timeouts, para no duplicar una espera larga).
 */
async function consultarOllama(modelo, mensajes) {
  let ultimoError;
  for (let intento = 1; intento <= 2; intento++) {
    try {
      const r = await fetch(`${OLLAMA_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: modelo,
          stream: false,
          keep_alive: KEEP_ALIVE,
          messages: mensajes,
          options: { temperature: 0.25, num_ctx: 3072, num_predict: 240 },
        }),
        signal: AbortSignal.timeout(120000),
      });
      if (!r.ok) {
        let detalle = '';
        try {
          detalle = (await r.text()).replace(/\s+/g, ' ').slice(0, 240);
        } catch {
          /* sin cuerpo de error */
        }
        const error = new Error(`Ollama respondió ${r.status}${detalle ? `: ${detalle}` : ''}`);
        error.estadoHttp = r.status;
        throw error;
      }
      const data = await r.json();
      const respuesta = String(data?.message?.content || '').trim();
      if (!respuesta) throw new Error('Respuesta vacía del modelo');
      const seg = (ns) => (Number(ns) / 1e9).toFixed(1);
      console.log(
        `[ia] ${modelo}: ${data.prompt_eval_count || 0} tokens de contexto (${data.prompt_eval_cached_count || 0} en caché), ` +
          `${data.eval_count || 0} de respuesta, total ${seg(data.total_duration)}s`
      );
      return respuesta;
    } catch (err) {
      ultimoError = err;
      const esTimeout = err?.name === 'TimeoutError' || err?.name === 'AbortError';
      const reintentable = !esTimeout && (!err?.estadoHttp || err.estadoHttp >= 500);
      if (intento < 2 && reintentable) {
        console.warn(`[ia] Fallo temporal con Ollama (${err.message}); reintentando...`);
        await dormir(800);
        continue;
      }
      throw err;
    }
  }
  throw ultimoError;
}

export const iaRouter = Router();

iaRouter.get(
  '/estado',
  ah(async (_req, res) => {
    const modelo = await resolverModelo();
    res.json({
      disponible: !!modelo,
      modelo: modelo || OLLAMA_MODEL,
      modelo_preferido: OLLAMA_MODEL,
      modelo_requerido: OLLAMA_MODEL,
    });
  })
);

iaRouter.post(
  '/chat',
  ah(async (req, res) => {
    const historial = (Array.isArray(req.body?.mensajes) ? req.body.mensajes : [])
      .filter((m) => (m?.role === 'user' || m?.role === 'assistant') && typeof m?.content === 'string' && m.content.trim())
      .slice(-10)
      .map((m) => ({ role: m.role, content: m.content.trim().slice(0, 1500) }));

    if (!historial.length || historial[historial.length - 1].role !== 'user') {
      throw new HttpError(400, 'Debe enviar una consulta');
    }

    const ultimaConsulta = historial[historial.length - 1].content;
    const consultaNormalizada = normalizar(ultimaConsulta);
    // Las consultas de guia, resumen o usuarios no necesitan el catalogo
    // completo: con un contexto ligero el modelo responde mucho mas rapido.
    const consultaDeGuia =
      /(como (puedo )?(agregar|agrego|anadir|crear|creo|registrar|registro|hacer|hago|realizar|realizo|vender|cobrar|ajustar|ajusto|imprimir|eliminar|editar|usar)|nuevo producto|pasos para|donde (esta|veo|encuentro|registro|ajusto|consulto)|que es |explicame|usuarios?|administrador|\badmin\b|roles?\b|contrasena|crud)/.test(
        consultaNormalizada
      );
    const consultaDelSistema =
      /(repuestos?|inventario|productos?|precio|familias?|discos?|prensa|amortiguador|rodamiento|stock|ventas?|preventas?|cotizacion|clientes?|proveedores?|sucursales?|traspasos?|documentos?|ticket|descuento|usuarios?|administrador|\badmin\b|roles?\b|sistema|menu|mantenimiento|procesos)/.test(
        consultaNormalizada
      );
    const incluirCatalogo = consultaDelSistema && !consultaDeGuia;
    const { texto, datos } = await construirContexto(req.usuario, { incluirCatalogo });

    // Consultas de datos o guia del sistema: se responden al instante con
    // reglas verificadas (stock real, guias y usuarios). Las preguntas
    // generales o de analisis siguen usando el modelo de Ollama.
    const consultaCompleja =
      /(compara|comparar|versus|\bvs\b|diferencia|analiza|recomienda|conviene|sugiere|mejor|por que|porque)/.test(
        consultaNormalizada
      );
    const esSaludo = /^(hola|holi|buenas|buenos dias|buenas tardes|buenas noches|hey|saludos)[\s!.,]*$/.test(
      consultaNormalizada
    );
    if (!consultaCompleja && (consultaDelSistema || esSaludo)) {
      const directa = respuestaLocal(ultimaConsulta, datos, { soloCoincide: true });
      if (directa) {
        return res.json({ respuesta: directa, fuente: 'sistema', modelo: null });
      }
    }

    const system = `Eres "Falco IA", el asistente virtual de RepuestosFAlco (repuestos automotrices en La Paz, Santa Cruz y El Alto, Bolivia). Puedes responder CUALQUIER pregunta del usuario, tanto sobre el sistema como sobre temas generales (tecnología, matemáticas, negocios, historia, cultura, etc.).
- Si la pregunta trata sobre datos de RepuestosFAlco (productos, stock, ventas, preventas, cotizaciones, clientes, documentos o usuarios), usa la GUIA y el CONTEXTO ACTUAL; si el dato no está, dilo con honestidad y no lo inventes.
- Si es una pregunta general, responde con tu conocimiento general sin inventar datos de la empresa.
- Si preguntan si un administrador puede crear o gestionar usuarios, responde claramente que NO desde la interfaz: esta versión no tiene CRUD de usuarios; solo se crean en la tabla usuarios de PostgreSQL.
Responde en español, claro, cordial y breve (máximo 8 líneas o una lista corta). Los precios están en bolivianos (Bs). No uses tablas ni markdown complejo; viñetas "•" como máximo.

${AYUDA}

CONTEXTO ACTUAL:
${texto}`;

    try {
      const modelo = await resolverModelo();
      if (!modelo) throw new Error(`El modelo requerido ${OLLAMA_MODEL} no está disponible en Ollama`);
      const respuesta = await consultarOllama(modelo, [{ role: 'system', content: system }, ...historial]);
      res.json({ respuesta, fuente: 'ollama', modelo });
    } catch (err) {
      console.warn('[ia] Ollama no disponible, se usa respuesta local:', err.message);
      res.json({
        respuesta: respuestaLocal(ultimaConsulta, datos),
        fuente: 'local',
        modelo: null,
        modelo_preferido: OLLAMA_MODEL,
      });
    }
  })
);
