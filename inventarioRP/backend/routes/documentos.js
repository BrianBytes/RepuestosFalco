import { Router } from 'express';
import { pool } from '../db.js';
import { ah, HttpError } from '../utils.js';
import {
  anularDocumento,
  confirmarDocumento,
  crearDocumento,
  obtenerDocumento,
} from '../services/documentos.js';

const TIPOS = ['VENTA', 'PREVENTA', 'COTIZACION'];

export const documentosRouter = Router();

// Historial de documentos con filtros por tipo y texto (numero o cliente)
documentosRouter.get(
  '/',
  ah(async (req, res) => {
    const params = [];
    const where = [];

    if (req.query.tipo) {
      const tipo = String(req.query.tipo).toUpperCase();
      if (!TIPOS.includes(tipo)) throw new HttpError(400, 'Tipo de documento inválido');
      params.push(tipo);
      where.push(`d.tipo = $${params.length}`);
    }
    const q = String(req.query.q || '').trim();
    if (q) {
      params.push(`%${q}%`);
      where.push(`(d.numero ILIKE $${params.length} OR COALESCE(c.nombre, '') ILIKE $${params.length})`);
    }

    const { rows } = await pool.query(
      `SELECT d.id, d.tipo, d.numero, d.estado, d.credito, d.subtotal, d.descuento, d.total, d.creado_en, d.sucursal_id,
              COALESCE(c.nombre, 'Consumidor Final') AS cliente,
              c.tipo_documento AS cliente_tipo_documento, c.nro_documento AS cliente_documento,
              s.nombre AS sucursal, u.nombre AS usuario,
              COALESCE((SELECT SUM(monto) FROM pagos p WHERE p.documento_id = d.id), 0) AS pagado,
              (SELECT COUNT(*)::int FROM documento_items i WHERE i.documento_id = d.id) AS items
       FROM documentos d
       LEFT JOIN clientes c ON c.id = d.cliente_id
       JOIN sucursales s ON s.id = d.sucursal_id
       JOIN usuarios u ON u.id = d.usuario_id
       ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
       ORDER BY d.creado_en DESC, d.id DESC
       LIMIT 300`,
      params
    );
    res.json(rows);
  })
);

documentosRouter.get(
  '/:id',
  ah(async (req, res) => {
    res.json(await obtenerDocumento(pool, Number(req.params.id)));
  })
);

// Registrar venta, preventa o cotizacion
documentosRouter.post(
  '/',
  ah(async (req, res) => {
    const { tipo, cliente_id, items, pagos, descuento_total, descuento_pct, credito, observaciones } = req.body || {};
    const doc = await crearDocumento({
      tipo: String(tipo || '').toUpperCase(),
      cliente_id: cliente_id ? Number(cliente_id) : null,
      items,
      pagos,
      descuento_total,
      descuento_pct,
      credito: credito === true || credito === 'true' || credito === 1,
      observaciones,
      usuario: req.usuario,
    });
    res.status(201).json(doc);
  })
);

documentosRouter.post(
  '/:id/anular',
  ah(async (req, res) => {
    res.json(await anularDocumento(Number(req.params.id), req.usuario));
  })
);

documentosRouter.post(
  '/:id/confirmar',
  ah(async (req, res) => {
    const doc = await confirmarDocumento(Number(req.params.id), {
      pagos: req.body?.pagos || [],
      usuario: req.usuario,
    });
    res.json(doc);
  })
);
