import { Router } from 'express';
import { pool } from '../db.js';
import { ah, HttpError } from '../utils.js';

export const sucursalesRouter = Router();

sucursalesRouter.get(
  '/',
  ah(async (_req, res) => {
    const { rows } = await pool.query('SELECT id, nombre, direccion, telefono FROM sucursales ORDER BY id');
    res.json(rows);
  })
);

// Productos con el stock disponible de una sucursal determinada
sucursalesRouter.get(
  '/:id/productos',
  ah(async (req, res) => {
    const sucursalId = Number(req.params.id);
    const suc = await pool.query('SELECT id, nombre FROM sucursales WHERE id = $1', [sucursalId]);
    if (!suc.rows[0]) throw new HttpError(404, 'Sucursal no encontrada');

    const q = String(req.query.q || '').trim();
    const params = [sucursalId];
    let filtro = '';
    if (q) {
      params.push(`%${q}%`);
      filtro = `AND (p.codigo ILIKE $2 OR p.descripcion ILIKE $2 OR COALESCE(p.grupo, '') ILIKE $2)`;
    }

    const { rows } = await pool.query(
      `SELECT p.id, p.codigo, p.descripcion, p.familia_id, f.nombre AS familia, p.grupo, p.precio,
              COALESCE(st.cantidad, 0) AS cantidad
       FROM productos p
       JOIN familias f ON f.id = p.familia_id
       LEFT JOIN stock st ON st.producto_id = p.id AND st.sucursal_id = $1
       WHERE p.activo = TRUE ${filtro}
       ORDER BY p.codigo ASC`,
      params
    );

    res.json({ sucursal: suc.rows[0], productos: rows });
  })
);
