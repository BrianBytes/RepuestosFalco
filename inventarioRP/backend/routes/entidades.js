import { Router } from 'express';
import { pool } from '../db.js';
import { ah, HttpError, redondear, textoOpcional, textoRequerido } from '../utils.js';

const TIPOS = ['TIENDA', 'CLIENTE', 'TALLER'];
const TIPOS_DOC = ['NIT', 'CI'];

/**
 * Genera las rutas CRUD para clientes y proveedores.
 * Las diferencias de nombres de columnas se parametrizan.
 */
export function rutasEntidad({ tabla, colTipo, colNombre, etiqueta }) {
  const router = Router();

  function validar(body) {
    const b = body || {};
    const tipo = String(b[colTipo] || '').toUpperCase();
    if (!TIPOS.includes(tipo)) throw new HttpError(400, `Seleccione un tipo de ${etiqueta} válido (TIENDA, CLIENTE o TALLER)`);
    const tipoDoc = String(b.tipo_documento || '').toUpperCase();
    if (!TIPOS_DOC.includes(tipoDoc)) throw new HttpError(400, 'Seleccione el tipo de documento (NIT o CI)');
    const nro = textoRequerido(b.nro_documento, 'N° de documento', 30);
    const nombre = textoRequerido(b[colNombre], `Nombre del ${etiqueta}`, 150);
    const tienda = textoOpcional(b.nombre_tienda, 150);
    const telefono = textoOpcional(b.telefono, 30);
    const limite = redondear(Number(b.limite_credito ?? 0));
    if (!Number.isFinite(limite) || limite < 0) {
      throw new HttpError(400, 'El límite de crédito debe ser un número mayor o igual a 0');
    }
    return {
      [colTipo]: tipo,
      tipo_documento: tipoDoc,
      nro_documento: nro,
      [colNombre]: nombre,
      nombre_tienda: tienda,
      telefono,
      limite_credito: limite,
    };
  }

  // Listado (solo activos), con busqueda opcional
  router.get(
    '/',
    ah(async (req, res) => {
      const q = String(req.query.q || '').trim();
      const params = [];
      let where = 'WHERE activo = TRUE';
      if (q) {
        params.push(`%${q}%`);
        where += ` AND (${colNombre} ILIKE $1 OR nro_documento ILIKE $1 OR COALESCE(nombre_tienda, '') ILIKE $1 OR COALESCE(telefono, '') ILIKE $1)`;
      }
      const { rows } = await pool.query(`SELECT * FROM ${tabla} ${where} ORDER BY ${colNombre} ASC`, params);
      res.json(rows);
    })
  );

  router.post(
    '/',
    ah(async (req, res) => {
      const d = validar(req.body);
      const { rows } = await pool.query(
        `INSERT INTO ${tabla} (${colTipo}, tipo_documento, nro_documento, ${colNombre}, nombre_tienda, telefono, limite_credito)
         VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
        [d[colTipo], d.tipo_documento, d.nro_documento, d[colNombre], d.nombre_tienda, d.telefono, d.limite_credito]
      );
      res.status(201).json(rows[0]);
    })
  );

  router.put(
    '/:id',
    ah(async (req, res) => {
      const id = Number(req.params.id);
      const d = validar(req.body);
      const { rows } = await pool.query(
        `UPDATE ${tabla}
         SET ${colTipo} = $1, tipo_documento = $2, nro_documento = $3, ${colNombre} = $4,
             nombre_tienda = $5, telefono = $6, limite_credito = $7
         WHERE id = $8 AND activo = TRUE
         RETURNING *`,
        [d[colTipo], d.tipo_documento, d.nro_documento, d[colNombre], d.nombre_tienda, d.telefono, d.limite_credito, id]
      );
      if (!rows[0]) throw new HttpError(404, `El ${etiqueta} no existe o ya fue eliminado`);
      res.json(rows[0]);
    })
  );

  // Eliminacion logica para conservar el historial de documentos
  router.delete(
    '/:id',
    ah(async (req, res) => {
      const id = Number(req.params.id);
      const { rows } = await pool.query(
        `UPDATE ${tabla} SET activo = FALSE WHERE id = $1 AND activo = TRUE RETURNING id`,
        [id]
      );
      if (!rows[0]) throw new HttpError(404, `El ${etiqueta} no existe o ya fue eliminado`);
      res.json({ ok: true, id });
    })
  );

  return router;
}
