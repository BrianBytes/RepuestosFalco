import pg from 'pg';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const { Pool, types } = pg;

// NUMERIC -> number y BIGINT -> number (los montos y contadores se manejan como JS number)
types.setTypeParser(1700, (v) => (v === null ? null : parseFloat(v)));
types.setTypeParser(20, (v) => (v === null ? null : parseInt(v, 10)));

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const RAIZ_PROYECTO = path.resolve(__dirname, '..');
const DATABASE_URL =
  process.env.DATABASE_URL || 'postgres://falco:falco_pass@localhost:5433/repuestosfalco';

// En local el backend se conecta al PostgreSQL publicado por el compose.yml
// de la raiz (puerto 5433). Si la base esta detenida, server.js puede levantar
// automaticamente el servicio "db" antes de iniciar la API.
export const pool = new Pool({
  connectionString: DATABASE_URL,
  max: 10,
});

pool.on('error', (err) => {
  console.error('[db] error inesperado en el pool de conexiones:', err.message);
});

const dormir = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function baseEsLocal(connectionString) {
  try {
    const url = new URL(connectionString);
    return ['localhost', '127.0.0.1', '::1', '[::1]'].includes(url.hostname);
  } catch {
    return false;
  }
}

function puedeAutoIniciarBase() {
  return (
    process.env.DB_AUTO_START !== '0' &&
    baseEsLocal(DATABASE_URL) &&
    fs.existsSync(path.join(RAIZ_PROYECTO, 'compose.yml'))
  );
}

function levantarPostgresConDocker() {
  const composePath =
    process.env.COMPOSE_FILE || path.join(RAIZ_PROYECTO, 'compose.yml');
  if (!fs.existsSync(composePath)) {
    console.warn(`[db] No se encontro el compose para levantar PostgreSQL: ${composePath}`);
    return Promise.resolve(false);
  }

  console.log('[db] PostgreSQL no responde; levantando el servicio db con Docker Compose...');
  return new Promise((resolve) => {
    let finalizado = false;
    const terminar = (valor) => {
      if (finalizado) return;
      finalizado = true;
      clearTimeout(temporizador);
      resolve(valor);
    };

    const hijo = spawn('docker', ['compose', '-f', composePath, 'up', '-d', 'db'], {
      cwd: RAIZ_PROYECTO,
      env: process.env,
      stdio: 'inherit',
    });
    const temporizador = setTimeout(() => {
      console.warn('[db] Docker Compose tardó demasiado; continúo esperando a PostgreSQL.');
      try {
        hijo.kill('SIGTERM');
      } catch {
        /* ignore */
      }
      terminar(false);
    }, 120000);

    hijo.on('error', (err) => {
      console.warn(`[db] No se pudo ejecutar Docker Compose: ${err.message}`);
      terminar(false);
    });
    hijo.on('exit', (codigo) => {
      if (codigo === 0) console.log('[db] Servicio db iniciado; esperando a que PostgreSQL acepte conexiones...');
      else console.warn(`[db] Docker Compose terminó con código ${codigo}.`);
      terminar(codigo === 0);
    });
  });
}

async function esperarBaseDeDatos(intentos = 80) {
  let autoInicioIntentado = false;

  for (let i = 1; i <= intentos; i++) {
    try {
      await pool.query('SELECT 1');
      return;
    } catch (err) {
      if (!autoInicioIntentado && puedeAutoIniciarBase()) {
        autoInicioIntentado = true;
        await levantarPostgresConDocker();
      }
      if (i === intentos) throw err;
      if (i === 1 || i % 10 === 0) {
        console.log(`[db] esperando a PostgreSQL (intento ${i}/${intentos})...`);
      }
      await dormir(1500);
    }
  }
}

/** Ejecuta una funcion dentro de una transaccion y libera la conexion siempre. */
export async function withTransaction(fn) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const resultado = await fn(client);
    await client.query('COMMIT');
    return resultado;
  } catch (err) {
    try {
      await client.query('ROLLBACK');
    } catch {
      /* ignore */
    }
    throw err;
  } finally {
    client.release();
  }
}

export async function initDb() {
  await esperarBaseDeDatos();
  const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  await pool.query(schema);

  const { rows } = await pool.query('SELECT COUNT(*)::int AS total FROM productos');
  if (rows[0].total === 0) {
    const { seed } = await import('./seed.js');
    await seed();
    console.log('[db] Datos iniciales de demostracion cargados');
  }
}
