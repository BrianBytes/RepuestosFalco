import { store } from './store.js';

/** Cliente HTTP sencillo para la API de RepuestosFAlco. */
export async function api(path, { method = 'GET', body } = {}) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (store.token) headers.Authorization = 'Bearer ' + store.token;

  let res;
  try {
    res = await fetch('/api' + path, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('No se pudo conectar con el servidor. Verifique su conexión.');
  }

  let data = null;
  try {
    data = await res.json();
  } catch {
    /* respuesta sin cuerpo JSON */
  }

  if (res.status === 401 && store.token) {
    store.cerrarSesion();
    throw new Error(data?.error || 'La sesión expiró, vuelva a iniciar sesión');
  }
  if (!res.ok) {
    throw new Error(data?.error || `Error del servidor (${res.status})`);
  }
  return data;
}
