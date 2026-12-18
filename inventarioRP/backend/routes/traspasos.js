import { Router } from 'express';
import { pool, withTransaction } from '../db.js';
import { moverStock } from '../stock.js';
import { ah, HttpError, textoRequerido } from '../utils.js';

const SELECT_TRASPASO = `
  SELECT t.*, p.codigo AS producto_codigo, p.descripcion AS producto_descripcion,
         so.nombre AS origen, sd.nombre AS destino, u.nombre AS usuario_nombre
  FROM traspasos t
  JOIN productos p ON p.id = t.producto_id
  JOIN sucursales so ON so.id = t.sucursal_origen_id
  JOIN sucursales sd ON sd.id = t.sucursal_destino_id
  LEFT JOIN usuarios u ON u.id = t.usuario_id
`;

const codigoTraspaso = (id) => `T-${String(id).padStart(4, '0')}`;

async function obtenerTraspaso(id, db = pool) {
  const { rows } = await db.query(`${SELECT_TRASPASO} WHERE t.id = $1`, [id]);
  if (!rows[0]) throw new HttpError(404, 'Traspaso no encontrado');
  return rows[0];
}

export const traspasosRouter = Router();

traspasosRouter.get(
  '/',
  ah(async (_req, res) => {
    const { rows } = await pool.query(`${SELECT_TRASPASO} ORDER BY t.creado_en DESC, t.id DESC LIMIT 300`);
    res.json(rows);
  })
);

// Registrar traspaso: descuenta el stock de la sucursal de origen y queda EN_TRANSITO
traspasosRouter.post(
  '/',
  ah(async (req, res) => {
    const b = req.body || {};
    const productoId = Number(b.producto_id);
    const cantidad = Number(b.cantidad);
    const origenId = Number(b.sucursal_origen_id);
    const destinoId = Number(b.sucursal_destino_id);
    const enviadoPor = textoRequerido(b.enviado_por, 'Quién envía el traspaso', 120);
    const recibidoPor = textoRequerido(b.recibido_por, 'Quién recibe el traspaso', 120);

    if (!Number.isInteger(productoId) || productoId <= 0) throw new HttpError(400, 'Seleccione el producto a traspasar');
    if (!Number.isInteger(cantidad) || cantidad <= 0) throw new HttpError(400, 'La cantidad debe ser un número entero mayor a 0');
    if (!Number.isInteger(origenId) || !Number.isInteger(destinoId)) throw new HttpError(400, 'Seleccione las sucursales de origen y destino');
    if (origenId === destinoId) throw new HttpError(400, 'La sucursal de origen y destino deben ser diferentes');

    const idCreado = await withTransaction(async (client) => {
      const prod = await client.query('SELECT id, activo FROM productos WHERE id = $1', [productoId]);
      if (!prod.rows[0] || !prod.rows[0].activo) throw new HttpError(400, 'El producto seleccionado no existe o está inactivo');

      const sucs = await client.query('SELECT id FROM sucursales WHERE id = ANY($1::int[])', [[origenId, destinoId]]);
      if (sucs.rows.length !== 2) throw new HttpError(400, 'Sucursal de origen o destino inválida');

      const ins = await client.query(
        `INSERT INTO traspasos (producto_id, cantidad, sucursal_origen_id, sucursal_destino_id, enviado_por, recibido_por, estado, usuario_id)
         VALUES ($1, $2, $3, $4, $5, $6, 'EN_TRANSITO', $7) RETURNING id`,
        [productoId, cantidad, origenId, destinoId, enviadoPor, recibidoPor, req.usuario.id]
      );
      const id = ins.rows[0].id;

      await moverStock(client, {
        productoId,
        sucursalId: origenId,
        delta: -cantidad,
        tipo: 'TRASPASO_SALIDA',
        referencia: `Traspaso ${codigoTraspaso(id)}`,
        usuarioId: req.usuario.id,
      });

      return id;
    });

    res.status(201).json(await obtenerTraspaso(idCreado));
  })
);

// Confirmar recepcion: suma el stock a la sucursal de destino
traspasosRouter.post(
  '/:id/recibir',
  ah(async (req, res) => {
    const id = Number(req.params.id);
    await withTransaction(async (client) => {
      const r = await client.query('SELECT * FROM traspasos WHERE id = $1 FOR UPDATE', [id]);
      const t = r.rows[0];
      if (!t) throw new HttpError(404, 'Traspaso no encontrado');
      if (t.estado !== 'EN_TRANSITO') throw new HttpError(400, `El traspaso ${codigoTraspaso(id)} no está en tránsito (estado actual: ${t.estado})`);

      await moverStock(client, {
        productoId: t.producto_id,
        sucursalId: t.sucursal_destino_id,
        delta: t.cantidad,
        tipo: 'TRASPASO_ENTRADA',
        referencia: `Recepción traspaso ${codigoTraspaso(id)}`,
        usuarioId: req.usuario.id,
      });
      await client.query(`UPDATE traspasos SET estado = 'RECIBIDO', recibido_en = NOW() WHERE id = $1`, [id]);
    });
    res.json(await obtenerTraspaso(id));
  })
);

// Cancelar un traspaso en transito: devuelve el stock a la sucursal de origen
traspasosRouter.post(
  '/:id/cancelar',
  ah(async (req, res) => {
    const id = Number(req.params.id);
    await withTransaction(async (client) => {
      const r = await client.query('SELECT * FROM traspasos WHERE id = $1 FOR UPDATE', [id]);
      const t = r.rows[0];
      if (!t) throw new HttpError(404, 'Traspaso no encontrado');
      if (t.estado !== 'EN_TRANSITO') throw new HttpError(400, `Solo se puede cancelar un traspaso en tránsito (estado actual: ${t.estado})`);

      await moverStock(client, {
        productoId: t.producto_id,
        sucursalId: t.sucursal_origen_id,
        delta: t.cantidad,
        tipo: 'TRASPASO_CANCELACION',
        referencia: `Cancelación traspaso ${codigoTraspaso(id)}`,
        usuarioId: req.usuario.id,
      });
      await client.query(`UPDATE traspasos SET estado = 'CANCELADO' WHERE id = $1`, [id]);
    });
    res.json(await obtenerTraspaso(id));
  })
);
