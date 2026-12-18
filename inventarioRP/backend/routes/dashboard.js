import { Router } from 'express';
import { pool } from '../db.js';
import { ah } from '../utils.js';

export const dashboardRouter = Router();

// Resumen para el panel principal (datos de la sucursal del usuario)
dashboardRouter.get(
  '/',
  ah(async (req, res) => {
    const sucursalId = req.usuario.sucursal_id;

    const [ventasHoy, conteos, stockBajo, ultimasVentas] = await Promise.all([
      pool.query(
        `SELECT COUNT(*)::int AS cantidad, COALESCE(SUM(total), 0) AS monto
         FROM documentos
         WHERE tipo = 'VENTA' AND estado = 'PAGADA' AND sucursal_id = $1 AND creado_en >= CURRENT_DATE`,
        [sucursalId]
      ),
      pool.query(
        `SELECT
           (SELECT COUNT(*)::int FROM productos WHERE activo) AS productos,
           (SELECT COUNT(*)::int FROM clientes WHERE activo) AS clientes,
           (SELECT COUNT(*)::int FROM proveedores WHERE activo) AS proveedores,
           (SELECT COUNT(*)::int FROM traspasos WHERE estado = 'EN_TRANSITO') AS traspasos_transito,
           (SELECT COUNT(*)::int FROM documentos
             WHERE tipo = 'PREVENTA' AND estado = 'PENDIENTE' AND sucursal_id = $1) AS preventas_pendientes`,
        [sucursalId]
      ),
      pool.query(
        `SELECT p.id, p.codigo, p.descripcion, f.nombre AS familia, COALESCE(st.cantidad, 0) AS cantidad
         FROM productos p
         JOIN familias f ON f.id = p.familia_id
         LEFT JOIN stock st ON st.producto_id = p.id AND st.sucursal_id = $1
         WHERE p.activo = TRUE AND COALESCE(st.cantidad, 0) < 5
         ORDER BY cantidad ASC, p.codigo ASC
         LIMIT 8`,
        [sucursalId]
      ),
      pool.query(
        `SELECT d.id, d.numero, d.total, d.estado, d.creado_en,
                COALESCE(c.nombre, 'Consumidor Final') AS cliente
         FROM documentos d
         LEFT JOIN clientes c ON c.id = d.cliente_id
         WHERE d.tipo = 'VENTA' AND d.sucursal_id = $1
         ORDER BY d.creado_en DESC, d.id DESC
         LIMIT 5`,
        [sucursalId]
      ),
    ]);

    res.json({
      ventasHoy: ventasHoy.rows[0],
      conteos: conteos.rows[0],
      stockBajo: stockBajo.rows,
      ultimasVentas: ultimasVentas.rows,
    });
  })
);
