// Carga opcional del archivo .env de la raiz del proyecto (Node 20.12+).
// Las variables ya definidas en la terminal tienen prioridad.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.join(__dirname, '..', '.env');

if (fs.existsSync(envPath) && typeof process.loadEnvFile === 'function') {
  try {
    process.loadEnvFile(envPath);
  } catch (err) {
    console.warn('[env] No se pudo leer .env:', err.message);
  }
}
