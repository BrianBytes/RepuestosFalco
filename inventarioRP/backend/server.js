import './env.js';
import express from 'express';
import compression from 'compression';
import { initDb, pool } from './db.js';
import { auth, authRouter } from './auth.js';
import { ah } from './utils.js';
import { rutasEntidad } from './routes/entidades.js';
import { productosRouter } from './routes/productos.js';
import { sucursalesRouter } from './routes/sucursales.js';
import { traspasosRouter } from './routes/traspasos.js';
import { documentosRouter } from './routes/documentos.js';
import { dashboardRouter } from './routes/dashboard.js';
import { calentarIA, iaRouter } from './routes/ia.js';

const app = express();
app.disable('x-powered-by');
// Comprime las respuestas JSON (catalogo, historial, etc.) antes de enviarlas.
app.use(compression({ threshold: 1024 }));
app.use(express.json({ limit: '1mb' }));

// ---------- API ----------
app.get('/api/salud', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ ok: true, servicio: 'RepuestosFAlco' });
  } catch {
    res.status(503).json({ ok: false });
  }
});

app.use('/api/auth', authRouter);

app.use('/api/familias', auth, ah(async (_req, res) => {
  const { rows } = await pool.query('SELECT id, nombre FROM familias ORDER BY id');
  res.json(rows);
}));
app.use('/api/sucursales', auth, sucursalesRouter);
app.use('/api/clientes', auth, rutasEntidad({ tabla: 'clientes', colTipo: 'tipo_cliente', colNombre: 'nombre', etiqueta: 'cliente' }));
app.use('/api/proveedores', auth, rutasEntidad({ tabla: 'proveedores', colTipo: 'tipo_proveedor', colNombre: 'nombre_proveedor', etiqueta: 'proveedor' }));
app.use('/api/productos', auth, productosRouter);
app.use('/api/traspasos', auth, traspasosRouter);
app.use('/api/documentos', auth, documentosRouter);
app.use('/api/dashboard', auth, dashboardRouter);
app.use('/api/ia', auth, iaRouter);

app.use('/api', (_req, res) => res.status(404).json({ error: 'Recurso no encontrado' }));

// El frontend compilado lo publica Nginx desde la carpeta web/ de la raiz.
// Este proceso Node es exclusivamente la API y el servicio de IA.
app.use((_req, res) => {
  res.status(404).json({
    error: 'Interfaz no servida por el backend. Use Nginx (docker compose up -d) o Vite (npm run dev).',
  });
});

// ---------- Manejo de errores ----------
app.use((err, _req, res, _next) => {
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'El cuerpo de la solicitud no es un JSON válido' });
  }
  if (err?.type === 'entity.too.large') {
    return res.status(413).json({ error: 'La solicitud es demasiado grande' });
  }
  const status = Number(err?.status) || 500;
  if (status >= 500) console.error('[error]', err);
  res.status(status).json({
    error: status >= 500 ? 'Ocurrió un error interno en el servidor' : err.message,
  });
});

const PORT = Number(process.env.PORT || 3000);

initDb()
  .then(() => {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`RepuestosFAlco API disponible en http://localhost:${PORT}`);
      console.log('Interfaz: ejecute "docker compose up -d" en la raiz y abra http://localhost:8080');
      // Precarga el modelo de Ollama en segundo plano (no bloquea el arranque).
      calentarIA();
    });
  })
  .catch((err) => {
    console.error('No se pudo iniciar el servidor:', err);
    process.exit(1);
  });
