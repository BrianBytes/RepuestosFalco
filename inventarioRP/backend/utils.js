// Utilidades compartidas del backend

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

/** Envuelve un handler async para que Express capture los errores. */
export const ah = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

export function redondear(n) {
  return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
}

export function textoRequerido(valor, etiqueta, max = 200) {
  const t = String(valor ?? '').trim();
  if (!t) throw new HttpError(400, `${etiqueta} es obligatorio`);
  if (t.length > max) throw new HttpError(400, `${etiqueta} no puede superar los ${max} caracteres`);
  return t;
}

export function textoOpcional(valor, max = 200) {
  const t = String(valor ?? '').trim();
  if (!t) return null;
  if (t.length > max) throw new HttpError(400, `El texto no puede superar los ${max} caracteres`);
  return t;
}

export function enteroNoNegativo(valor, etiqueta) {
  const n = Number(valor);
  if (!Number.isInteger(n) || n < 0) throw new HttpError(400, `${etiqueta} debe ser un número entero mayor o igual a 0`);
  return n;
}
