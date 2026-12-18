import { HttpError } from './utils.js';

/**
 * Aplica un movimiento de stock de forma segura dentro de una transaccion.
 * Bloquea la fila de stock (SELECT ... FOR UPDATE) para evitar condiciones de carrera.
 *
 * @param {import('pg').PoolClient} client
 * @param {object} opciones
 * @param {number} opciones.productoId
 * @param {number} opciones.sucursalId
 * @param {number} opciones.delta           positivo = ingreso, negativo = salida
 * @param {string} opciones.tipo            VENTA | PREVENTA | TRASPASO_SALIDA | ...
 * @param {string|null} [opciones.referencia]
 * @param {number|null} [opciones.documentoId]
 * @param {number|null} [opciones.usuarioId]
 * @param {Date|string|null} [opciones.fecha]
 */
export async function moverStock(
  client,
  {
    productoId,
    sucursalId,
    delta,
    tipo,
    referencia = null,
    documentoId = null,
    usuarioId = null,
    fecha = null,
  }
) {
  await client.query(
    `INSERT INTO stock (producto_id, sucursal_id, cantidad)
     VALUES ($1, $2, 0)
     ON CONFLICT (producto_id, sucursal_id) DO NOTHING`,
    [productoId, sucursalId]
  );

  const { rows } = await client.query(
    `SELECT s.cantidad, p.codigo, s2.nombre AS sucursal
     FROM stock s
     JOIN productos p ON p.id = s.producto_id
     JOIN sucursales s2 ON s2.id = s.sucursal_id
     WHERE s.producto_id = $1 AND s.sucursal_id = $2
     FOR UPDATE OF s`,
    [productoId, sucursalId]
  );

  const antes = rows[0].cantidad;
  const despues = antes + delta;
  if (despues < 0) {
    throw new HttpError(
      400,
      `Stock insuficiente para ${rows[0].codigo} en ${rows[0].sucursal}: disponible ${antes}, solicitado ${Math.abs(delta)}`
    );
  }

  await client.query(
    `UPDATE stock SET cantidad = $1 WHERE producto_id = $2 AND sucursal_id = $3`,
    [despues, productoId, sucursalId]
  );

  await client.query(
    `INSERT INTO movimientos_stock
       (producto_id, sucursal_id, tipo, cantidad, stock_antes, stock_despues, referencia, documento_id, usuario_id, fecha)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, COALESCE($10::timestamptz, NOW()))`,
    [productoId, sucursalId, tipo, delta, antes, despues, referencia, documentoId, usuarioId, fecha]
  );

  return { antes, despues };
}
