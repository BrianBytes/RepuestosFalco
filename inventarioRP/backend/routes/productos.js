import { Router } from 'express';
import { pool, withTransaction } from '../db.js';
import { moverStock } from '../stock.js';
import { ah, enteroNoNegativo, HttpError, redondear, textoOpcional, textoRequerido } from '../utils.js';

const SELECT_PRODUCTO = `
  SELECT p.id, p.codigo, p.descripcion, p.familia_id, f.nombre AS familia, p.grupo, p.precio, p.activo,
         COALESCE(st.stock, '[]'::json) AS stock
  FROM productos p
  JOIN familias f ON f.id = p.familia_id
  LEFT JOIN LATERAL (
    SELECT json_agg(
             json_build_object('sucursal_id', s.id, 'sucursal', s.nombre, 'cantidad', COALESCE(st.cantidad, 0))
             ORDER BY s.id
           ) AS stock
    FROM sucursales s
    LEFT JOIN stock st ON st.sucursal_id = s.id AND st.producto_id = p.id
  ) st ON TRUE
`;

const ACENTOS_SQL = "'áàäâãéèëêíìïîóòöôõúùüûñç'";
const SIN_ACENTOS_SQL = "'aaaaaeeeeiiiiooooouuuunc'";
const EXPR_CODIGO_NORMALIZADO = `replace(translate(lower(p.codigo), ${ACENTOS_SQL}, ${SIN_ACENTOS_SQL}), '-', '')`;
const EXPR_DESCRIPCION_NORMALIZADA = `translate(lower(p.descripcion), ${ACENTOS_SQL}, ${SIN_ACENTOS_SQL})`;

const normalizarBusqueda = (valor) =>
  String(valor ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

const escaparLike = (valor) => String(valor).replace(/[\\%_]/g, '\\$&');

async function obtenerProducto(id, db = pool) {
  const { rows } = await db.query(`${SELECT_PRODUCTO} WHERE p.id = $1`, [id]);
  if (!rows[0]) throw new HttpError(404, 'Producto no encontrado');
  return rows[0];
}

function validarProducto(body) {
  const b = body || {};
  const codigo = textoRequerido(b.codigo, 'El código de producto', 40).toUpperCase().replace(/\s+/g, ' ');
  const descripcion = textoRequerido(b.descripcion, 'La descripción del producto', 200);
  const familiaId = Number(b.familia_id);
  if (!Number.isInteger(familiaId) || familiaId <= 0) throw new HttpError(400, 'Seleccione una familia de producto');
  const grupo = textoOpcional(b.grupo, 60);
  const precio = redondear(Number(b.precio));
  if (!Number.isFinite(precio) || precio < 0) {
    throw new HttpError(400, 'El precio debe ser un número mayor o igual a 0');
  }
  return { codigo, descripcion, familia_id: familiaId, grupo, precio };
}

function traducirErrorPg(err) {
  if (err?.code === '23505') return new HttpError(400, 'Ya existe un producto registrado con ese código');
  if (err?.code === '23503') return new HttpError(400, 'La familia seleccionada no existe');
  return err;
}

export const productosRouter = Router();

// Listado y busqueda de productos con su stock por sucursal
productosRouter.get(
  '/',
  ah(async (req, res) => {
    const { q, codigo, descripcion, familia_id, grupo } = req.query;
    const condiciones = [];
    const params = [];

    if (req.query.incluir_inactivos !== '1') condiciones.push('p.activo = TRUE');
    if (String(q || '').trim()) {
      params.push(`%${String(q).trim()}%`);
      condiciones.push(`(p.codigo ILIKE $${params.length} OR p.descripcion ILIKE $${params.length})`);
    }
    if (String(codigo || '').trim()) {
      params.push(`%${String(codigo).trim()}%`);
      condiciones.push(`p.codigo ILIKE $${params.length}`);
    }
    if (String(descripcion || '').trim()) {
      params.push(`%${String(descripcion).trim()}%`);
      condiciones.push(`p.descripcion ILIKE $${params.length}`);
    }
    if (String(grupo || '').trim()) {
      params.push(`%${String(grupo).trim()}%`);
      condiciones.push(`p.grupo ILIKE $${params.length}`);
    }
    if (String(familia_id || '').trim()) {
      params.push(Number(familia_id));
      condiciones.push(`p.familia_id = $${params.length}`);
    }

    const where = condiciones.length ? `WHERE ${condiciones.join(' AND ')}` : '';
    const { rows } = await pool.query(
      `${SELECT_PRODUCTO} ${where} ORDER BY p.codigo COLLATE "C" ASC, p.id ASC`,
      params
    );
    res.json(rows);
  })
);

// Catalogo paginado para las pantallas de productos:
// aplica los cuatro filtros progresivos en PostgreSQL, devuelve solo la pagina
// solicitada (con stock por sucursal) y los contadores/facetas necesarios.
productosRouter.get(
  '/catalogo',
  ah(async (req, res) => {
    const paginaSolicitada = Number.parseInt(String(req.query.pagina || '1'), 10);
    const limiteSolicitado = Number.parseInt(String(req.query.limite || '40'), 10);
    const pagina = Number.isInteger(paginaSolicitada) && paginaSolicitada > 0 ? paginaSolicitada : 1;
    const limite =
      Number.isInteger(limiteSolicitado) && limiteSolicitado > 0
        ? Math.min(limiteSolicitado, 100)
        : 40;

    const condiciones = ['p.activo = TRUE'];
    const paramsFiltro = [];

    const familiaId = Number(req.query.familia_id);
    if (Number.isInteger(familiaId) && familiaId > 0) {
      paramsFiltro.push(familiaId);
      condiciones.push(`p.familia_id = $${paramsFiltro.length}`);
    }

    const grupo = String(req.query.grupo || '').trim();
    if (grupo) {
      paramsFiltro.push(grupo);
      condiciones.push(`p.grupo = $${paramsFiltro.length}`);
    }

    const descripcion = normalizarBusqueda(req.query.descripcion).trim();
    if (descripcion) {
      paramsFiltro.push(`%${escaparLike(descripcion)}%`);
      condiciones.push(`${EXPR_DESCRIPCION_NORMALIZADA} LIKE $${paramsFiltro.length}`);
    }

    const codigo = normalizarBusqueda(req.query.codigo).trim().replace(/-/g, '');
    if (codigo) {
      paramsFiltro.push(`%${escaparLike(codigo)}%`);
      condiciones.push(`${EXPR_CODIGO_NORMALIZADO} LIKE $${paramsFiltro.length}`);
    }

    // Búsqueda general (código o descripción), usada por Consultas de producto.
    const q = normalizarBusqueda(req.query.q).trim();
    if (q) {
      paramsFiltro.push(`%${escaparLike(q)}%`);
      const indiceQ = paramsFiltro.length;
      condiciones.push(
        `(${EXPR_CODIGO_NORMALIZADO} LIKE $${indiceQ} OR ${EXPR_DESCRIPCION_NORMALIZADA} LIKE $${indiceQ})`
      );
    }

    const where = `WHERE ${condiciones.join(' AND ')}`;

    const paramsPagina = [...paramsFiltro];
    let prioridadCodigo = '0';
    if (codigo) {
      paramsPagina.push(`${escaparLike(codigo)}%`);
      prioridadCodigo = `CASE WHEN ${EXPR_CODIGO_NORMALIZADO} LIKE $${paramsPagina.length} THEN 0 ELSE 1 END`;
    }
    paramsPagina.push(limite);
    const idxLimite = paramsPagina.length;
    paramsPagina.push((pagina - 1) * limite);
    const idxOffset = paramsPagina.length;

    const consultaPagina = `
      WITH pagina AS (
        SELECT p.id, p.codigo, p.descripcion, p.familia_id, f.nombre AS familia,
               p.grupo, p.precio, p.activo,
               ${prioridadCodigo} AS prioridad
        FROM productos p
        JOIN familias f ON f.id = p.familia_id
        ${where}
        ORDER BY prioridad ASC, p.codigo COLLATE "C" ASC, p.id ASC
        LIMIT $${idxLimite} OFFSET $${idxOffset}
      )
      SELECT pagina.id, pagina.codigo, pagina.descripcion, pagina.familia_id,
             pagina.familia, pagina.grupo, pagina.precio, pagina.activo,
             COALESCE(
               json_agg(
                 json_build_object(
                   'sucursal_id', s.id,
                   'sucursal', s.nombre,
                   'cantidad', COALESCE(st.cantidad, 0)
                 ) ORDER BY s.id
               ),
               '[]'::json
             ) AS stock
      FROM pagina
      CROSS JOIN sucursales s
      LEFT JOIN stock st ON st.producto_id = pagina.id AND st.sucursal_id = s.id
      GROUP BY pagina.id, pagina.codigo, pagina.descripcion, pagina.familia_id,
               pagina.familia, pagina.grupo, pagina.precio, pagina.activo, pagina.prioridad
      ORDER BY pagina.prioridad ASC, pagina.codigo COLLATE "C" ASC, pagina.id ASC
    `;

    const consultaTotal = `
      SELECT COUNT(*)::int AS total
      FROM productos p
      ${where}
    `;

    const paramsGrupos = [];
    let filtroFamiliaGrupos = '';
    if (Number.isInteger(familiaId) && familiaId > 0) {
      paramsGrupos.push(familiaId);
      filtroFamiliaGrupos = 'AND familia_id = $1';
    }
    const consultaMeta = `
      SELECT
        (SELECT COUNT(*)::int FROM productos WHERE activo = TRUE) AS total_activos,
        COALESCE(
          (
            SELECT json_agg(grupo)
            FROM (
              SELECT DISTINCT grupo
              FROM productos
              WHERE activo = TRUE AND grupo IS NOT NULL AND grupo <> '' ${filtroFamiliaGrupos}
            ) grupos
          ),
          '[]'::json
        ) AS grupos
    `;

    const [resPagina, resTotal, resMeta] = await Promise.all([
      pool.query(consultaPagina, paramsPagina),
      pool.query(consultaTotal, paramsFiltro),
      pool.query(consultaMeta, paramsGrupos),
    ]);

    const total = resTotal.rows[0]?.total ?? 0;
    const grupos = (resMeta.rows[0]?.grupos || []).slice().sort((a, b) => a.localeCompare(b));

    res.json({
      items: resPagina.rows,
      total,
      totalActivos: resMeta.rows[0]?.total_activos ?? 0,
      grupos,
      pagina,
      limite,
      totalPaginas: total > 0 ? Math.ceil(total / limite) : 0,
    });
  })
);

// Registro de un nuevo producto con stock inicial opcional por sucursal
productosRouter.post(
  '/',
  ah(async (req, res) => {
    const datos = validarProducto(req.body);
    const stockInicial = req.body?.stock_inicial || {};

    const idCreado = await withTransaction(async (client) => {
      const fam = await client.query('SELECT id FROM familias WHERE id = $1', [datos.familia_id]);
      if (!fam.rows[0]) throw new HttpError(400, 'La familia seleccionada no existe');

      let insertado;
      try {
        insertado = await client.query(
          `INSERT INTO productos (codigo, descripcion, familia_id, grupo, precio)
           VALUES ($1, $2, $3, $4, $5) RETURNING id`,
          [datos.codigo, datos.descripcion, datos.familia_id, datos.grupo, datos.precio]
        );
      } catch (err) {
        throw traducirErrorPg(err);
      }
      const productoId = insertado.rows[0].id;

      if (stockInicial && typeof stockInicial === 'object') {
        for (const [claveSucursal, valor] of Object.entries(stockInicial)) {
          const sucursalId = Number(claveSucursal);
          const cantidad = Number(valor);
          if (!Number.isFinite(cantidad) || cantidad === 0) continue;
          const cantidadEntera = enteroNoNegativo(cantidad, 'El stock inicial');
          const suc = await client.query('SELECT id FROM sucursales WHERE id = $1', [sucursalId]);
          if (!suc.rows[0]) throw new HttpError(400, 'Sucursal inválida para el stock inicial');

          await moverStock(client, {
            productoId,
            sucursalId,
            delta: cantidadEntera,
            tipo: 'STOCK_INICIAL',
            referencia: 'Registro de producto · stock inicial',
            usuarioId: req.usuario.id,
          });
        }
      }
      return productoId;
    });

    res.status(201).json(await obtenerProducto(idCreado));
  })
);

// Historial de movimientos del producto (fechas de venta, stock antes y despues)
productosRouter.get(
  '/:id/historial',
  ah(async (req, res) => {
    const id = Number(req.params.id);
    const producto = await obtenerProducto(id);
    const { rows: movimientos } = await pool.query(
      `SELECT m.id, m.tipo, m.cantidad, m.stock_antes, m.stock_despues, m.referencia, m.fecha,
              s.nombre AS sucursal, u.nombre AS usuario
       FROM movimientos_stock m
       JOIN sucursales s ON s.id = m.sucursal_id
       LEFT JOIN usuarios u ON u.id = m.usuario_id
       WHERE m.producto_id = $1
       ORDER BY m.fecha DESC, m.id DESC
       LIMIT 300`,
      [id]
    );
    res.json({ producto, movimientos });
  })
);

// Edicion de datos del producto (el stock se modifica con ajustes)
productosRouter.put(
  '/:id',
  ah(async (req, res) => {
    const id = Number(req.params.id);
    const datos = validarProducto(req.body);
    try {
      const { rows } = await pool.query(
        `UPDATE productos
         SET codigo = $1, descripcion = $2, familia_id = $3, grupo = $4, precio = $5
         WHERE id = $6 AND activo = TRUE RETURNING id`,
        [datos.codigo, datos.descripcion, datos.familia_id, datos.grupo, datos.precio, id]
      );
      if (!rows[0]) throw new HttpError(404, 'El producto no existe o está inactivo');
    } catch (err) {
      throw traducirErrorPg(err);
    }
    res.json(await obtenerProducto(id));
  })
);

productosRouter.delete(
  '/:id',
  ah(async (req, res) => {
    const id = Number(req.params.id);
    const { rows } = await pool.query(
      'UPDATE productos SET activo = FALSE WHERE id = $1 AND activo = TRUE RETURNING id',
      [id]
    );
    if (!rows[0]) throw new HttpError(404, 'El producto no existe o ya está inactivo');
    res.json({ ok: true, id });
  })
);

// Ajuste manual de stock de una sucursal
productosRouter.post(
  '/:id/ajuste',
  ah(async (req, res) => {
    const productoId = Number(req.params.id);
    const { sucursal_id, nueva_cantidad, motivo } = req.body || {};
    const sucursalId = Number(sucursal_id);
    const cantidad = Number(nueva_cantidad);

    if (!Number.isInteger(sucursalId) || sucursalId <= 0) throw new HttpError(400, 'Seleccione la sucursal a ajustar');
    if (!Number.isInteger(cantidad) || cantidad < 0) {
      throw new HttpError(400, 'La nueva cantidad debe ser un número entero mayor o igual a 0');
    }
    const referencia = textoOpcional(motivo, 160);

    await withTransaction(async (client) => {
      const prod = await client.query('SELECT id, codigo FROM productos WHERE id = $1', [productoId]);
      if (!prod.rows[0]) throw new HttpError(404, 'Producto no encontrado');
      const suc = await client.query('SELECT id FROM sucursales WHERE id = $1', [sucursalId]);
      if (!suc.rows[0]) throw new HttpError(400, 'Sucursal inválida');

      await client.query(
        `INSERT INTO stock (producto_id, sucursal_id, cantidad) VALUES ($1, $2, 0)
         ON CONFLICT (producto_id, sucursal_id) DO NOTHING`,
        [productoId, sucursalId]
      );
      const actualRes = await client.query(
        'SELECT cantidad FROM stock WHERE producto_id = $1 AND sucursal_id = $2 FOR UPDATE',
        [productoId, sucursalId]
      );
      const actual = actualRes.rows[0].cantidad;
      if (actual === cantidad) throw new HttpError(400, 'El stock de esa sucursal ya tiene esa cantidad');

      await moverStock(client, {
        productoId,
        sucursalId,
        delta: cantidad - actual,
        tipo: 'AJUSTE',
        referencia: referencia || `Ajuste manual (${actual} → ${cantidad})`,
        usuarioId: req.usuario.id,
      });
    });

    res.json(await obtenerProducto(productoId));
  })
);
