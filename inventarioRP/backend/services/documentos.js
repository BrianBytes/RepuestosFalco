import { pool, withTransaction } from '../db.js';
import { moverStock } from '../stock.js';
import { HttpError, redondear } from '../utils.js';

const PREFIJO = { VENTA: 'V', PREVENTA: 'P', COTIZACION: 'C' };
const METODOS = ['QR', 'EFECTIVO', 'CHEQUE'];
const TOLERANCIA = 0.009;

function esVentaOPreventa(tipo) {
  return tipo === 'VENTA' || tipo === 'PREVENTA';
}

function normalizarPagos(pagos, tipo) {
  if (tipo === 'COTIZACION') return [];
  const lista = Array.isArray(pagos) ? pagos : [];
  const salida = [];
  for (const p of lista) {
    const monto = redondear(Number(p?.monto));
    if (!Number.isFinite(monto) || monto <= 0) continue;
    const metodo = String(p?.metodo || '').toUpperCase();
    if (!METODOS.includes(metodo)) throw new HttpError(400, 'Método de pago inválido (use QR, EFECTIVO o CHEQUE)');
    salida.push({ metodo, monto });
  }
  return salida;
}

const sumarPagos = (pagos) => redondear(pagos.reduce((acc, p) => acc + p.monto, 0));

async function insertarPagos(client, documentoId, pagos) {
  for (const p of pagos) {
    await client.query(`INSERT INTO pagos (documento_id, metodo, monto) VALUES ($1, $2, $3)`, [
      documentoId,
      p.metodo,
      p.monto,
    ]);
  }
}

/** Devuelve el documento completo (cabecera, items, pagos y saldo). */
export async function obtenerDocumento(db, id) {
  const { rows } = await db.query(
    `SELECT d.*,
            c.nombre AS cliente_nombre,
            c.nro_documento AS cliente_documento,
            c.tipo_documento AS cliente_tipo_documento,
            c.tipo_cliente AS cliente_tipo,
            c.nombre_tienda AS cliente_tienda,
            s.nombre AS sucursal,
            s.direccion AS sucursal_direccion,
            s.telefono AS sucursal_telefono,
            u.nombre AS usuario_nombre,
            COALESCE((SELECT SUM(monto) FROM pagos p WHERE p.documento_id = d.id), 0) AS pagado
     FROM documentos d
     LEFT JOIN clientes c ON c.id = d.cliente_id
     JOIN sucursales s ON s.id = d.sucursal_id
     JOIN usuarios u ON u.id = d.usuario_id
     WHERE d.id = $1`,
    [id]
  );
  const doc = rows[0];
  if (!doc) throw new HttpError(404, 'Documento no encontrado');

  doc.items = (
    await db.query(`SELECT * FROM documento_items WHERE documento_id = $1 ORDER BY id`, [id])
  ).rows;
  doc.pagos = (
    await db.query(`SELECT * FROM pagos WHERE documento_id = $1 ORDER BY id`, [id])
  ).rows;
  doc.pagado = redondear(Number(doc.pagado) || 0);
  doc.saldo = redondear(Math.max(0, doc.total - doc.pagado));
  return doc;
}

/**
 * Reparte un descuento global (en centavos) de forma proporcional entre las
 * lineas del detalle. Se usa el metodo del mayor resto para que la suma de
 * los descuentos asignados sea exactamente el descuento total.
 */
function repartirDescuento(basesCents, descuentoCents) {
  const asignados = new Array(basesCents.length).fill(0);
  const subtotalCents = basesCents.reduce((a, b) => a + b, 0);
  if (descuentoCents <= 0 || subtotalCents <= 0) return asignados;

  const totalBig = BigInt(subtotalCents);
  const descBig = BigInt(descuentoCents);
  const restos = [];
  let asignado = 0;
  basesCents.forEach((base, idx) => {
    const num = BigInt(base) * descBig;
    const piso = Number(num / totalBig);
    asignados[idx] = piso;
    asignado += piso;
    restos.push({ idx, resto: num % totalBig });
  });
  restos.sort((a, b) => (a.resto === b.resto ? a.idx - b.idx : a.resto > b.resto ? -1 : 1));
  let faltante = descuentoCents - asignado;
  for (let k = 0; k < restos.length && faltante > 0; k++) {
    asignados[restos[k].idx] += 1;
    faltante -= 1;
  }
  return asignados;
}

/**
 * Crea una venta, preventa o cotizacion.
 * - VENTA: exige pagos que sumen exactamente el total y descuenta stock.
 * - PREVENTA: permite pagos parciales (adelanto) o crédito sin pago inicial;
 *   descuenta stock y queda PENDIENTE por el saldo.
 * - COTIZACION: no registra pagos ni toca stock.
 *
 * El descuento se define a nivel de todo el documento con `descuento_total`
 * (monto en Bs) o `descuento_pct` (porcentaje), y se reparte automaticamente
 * entre todos los productos. Si no se envia ninguno de los dos, se mantiene el
 * comportamiento anterior basado en el `precio_final` de cada item.
 */
export async function crearDocumento({
  tipo,
  cliente_id = null,
  items,
  pagos = [],
  descuento_total,
  descuento_pct,
  credito = false,
  observaciones = '',
  usuario,
  fecha = null,
}) {
  if (!['VENTA', 'PREVENTA', 'COTIZACION'].includes(tipo)) {
    throw new HttpError(400, 'Tipo de documento inválido');
  }
  if (!usuario?.id || !usuario?.sucursal_id) throw new HttpError(401, 'Usuario no válido');
  if (!Array.isArray(items) || items.length === 0) {
    throw new HttpError(400, 'Debe agregar al menos un producto al documento');
  }

  const hayDescuentoTotal = descuento_total !== undefined && descuento_total !== null && descuento_total !== '';
  const hayDescuentoPct = descuento_pct !== undefined && descuento_pct !== null && descuento_pct !== '';
  const usaDescuentoGlobal = hayDescuentoTotal || hayDescuentoPct;

  let normalizados;

  if (usaDescuentoGlobal) {
    const base = items.map((it) => {
      const productoId = Number(it?.producto_id);
      const cantidad = Number(it?.cantidad);
      const precioUnitario = redondear(Number(it?.precio_unitario));

      if (!Number.isInteger(productoId) || productoId <= 0) throw new HttpError(400, 'Producto inválido en el detalle');
      if (!Number.isInteger(cantidad) || cantidad <= 0) throw new HttpError(400, 'La cantidad debe ser un entero mayor a 0');
      if (!Number.isFinite(precioUnitario) || precioUnitario < 0) throw new HttpError(400, 'El precio unitario no puede ser negativo');

      return { producto_id: productoId, cantidad, precio_unitario: precioUnitario };
    });

    const basesCents = base.map((it) => Math.round(it.precio_unitario * 100) * it.cantidad);
    const subtotalCents = basesCents.reduce((a, b) => a + b, 0);

    let descuentoCents;
    if (hayDescuentoTotal) {
      const monto = Number(descuento_total);
      if (!Number.isFinite(monto) || monto < 0) throw new HttpError(400, 'El descuento total no puede ser negativo');
      descuentoCents = Math.round(monto * 100);
    } else {
      const pct = Number(descuento_pct);
      if (!Number.isFinite(pct) || pct < 0 || pct > 100) {
        throw new HttpError(400, 'El porcentaje de descuento debe estar entre 0 y 100');
      }
      descuentoCents = Math.round((subtotalCents * pct) / 100);
    }
    if (descuentoCents > subtotalCents) {
      throw new HttpError(400, 'El descuento no puede superar el subtotal del documento');
    }

    const asignados = repartirDescuento(basesCents, descuentoCents);
    normalizados = base.map((it, idx) => {
      const baseCents = basesCents[idx];
      const descCents = asignados[idx];
      const subtotalItem = (baseCents - descCents) / 100;
      return {
        producto_id: it.producto_id,
        cantidad: it.cantidad,
        precio_unitario: it.precio_unitario,
        descuento_pct: baseCents > 0 ? redondear((descCents / baseCents) * 100) : 0,
        precio_final: redondear(subtotalItem / it.cantidad),
        subtotal: subtotalItem,
      };
    });
  } else {
    normalizados = items.map((it) => {
      const productoId = Number(it?.producto_id);
      const cantidad = Number(it?.cantidad);
      const precioUnitario = redondear(Number(it?.precio_unitario));
      // Si el cliente no envia precio_final, se usa el precio unitario (sin
      // descuento por linea). Asi la API tambien acepta el modo simple.
      const sinPrecioFinal = it?.precio_final === undefined || it?.precio_final === null || it?.precio_final === '';
      let precioFinal = sinPrecioFinal ? precioUnitario : redondear(Number(it?.precio_final));

      if (!Number.isInteger(productoId) || productoId <= 0) throw new HttpError(400, 'Producto inválido en el detalle');
      if (!Number.isInteger(cantidad) || cantidad <= 0) throw new HttpError(400, 'La cantidad debe ser un entero mayor a 0');
      if (!Number.isFinite(precioUnitario) || precioUnitario < 0) throw new HttpError(400, 'El precio unitario no puede ser negativo');
      if (!Number.isFinite(precioFinal) || precioFinal < 0) throw new HttpError(400, 'El precio con descuento no puede ser negativo');
      if (precioFinal > precioUnitario) precioFinal = precioUnitario;

      const descuentoPct =
        precioUnitario > 0 ? redondear((1 - precioFinal / precioUnitario) * 100) : 0;

      return {
        producto_id: productoId,
        cantidad,
        precio_unitario: precioUnitario,
        descuento_pct: descuentoPct,
        precio_final: precioFinal,
        subtotal: redondear(precioFinal * cantidad),
      };
    });
  }

  // Totales en centavos para evitar diferencias por redondeo flotante.
  const subtotalCents = normalizados.reduce((a, i) => a + Math.round(i.precio_unitario * 100) * i.cantidad, 0);
  const totalCents = normalizados.reduce((a, i) => a + Math.round(i.subtotal * 100), 0);
  const subtotal = subtotalCents / 100;
  const total = totalCents / 100;
  const descuento = redondear((subtotalCents - totalCents) / 100);

  const esCredito = tipo === 'PREVENTA' && (credito === true || credito === 'true' || credito === 1);
  if (credito && tipo !== 'PREVENTA') {
    throw new HttpError(400, 'Solo las preventas pueden registrarse a crédito');
  }
  const pagosNorm = normalizarPagos(pagos, tipo);
  if (esCredito && pagosNorm.length) {
    throw new HttpError(400, 'Una preventa a crédito no admite pagos iniciales');
  }
  const sumaPagos = sumarPagos(pagosNorm);
  if (tipo === 'VENTA' && Math.abs(sumaPagos - total) > TOLERANCIA) {
    throw new HttpError(
      400,
      `Los pagos (Bs ${sumaPagos.toFixed(2)}) deben sumar exactamente el total de la venta (Bs ${total.toFixed(2)})`
    );
  }
  if (tipo === 'PREVENTA' && sumaPagos > total + TOLERANCIA) {
    throw new HttpError(400, 'El adelanto no puede superar el total de la preventa');
  }

  const idCreado = await withTransaction(async (client) => {
    const fechaDoc = fecha || new Date();

    if (cliente_id) {
      const cli = await client.query('SELECT id FROM clientes WHERE id = $1 AND activo = TRUE', [cliente_id]);
      if (!cli.rows[0]) throw new HttpError(400, 'El cliente seleccionado no existe o está inactivo');
    }

    // Numeracion correlativa por tipo de documento
    await client.query(
      `INSERT INTO contadores (tipo, valor) VALUES ($1, 0) ON CONFLICT (tipo) DO NOTHING`,
      [tipo]
    );
    const cont = await client.query(
      `UPDATE contadores SET valor = valor + 1 WHERE tipo = $1 RETURNING valor`,
      [tipo]
    );
    const numero = `${PREFIJO[tipo]}-${String(cont.rows[0].valor).padStart(6, '0')}`;

    const estado = tipo === 'VENTA' ? 'PAGADA' : tipo === 'PREVENTA' ? 'PENDIENTE' : 'COTIZADA';

    const docRes = await client.query(
      `INSERT INTO documentos
         (tipo, numero, cliente_id, usuario_id, sucursal_id, subtotal, descuento, total, estado, credito, observaciones, creado_en)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
       RETURNING id`,
      [tipo, numero, cliente_id || null, usuario.id, usuario.sucursal_id, subtotal, descuento, total, estado, esCredito, observaciones || null, fechaDoc]
    );
    const docId = docRes.rows[0].id;

    for (const it of normalizados) {
      const prod = await client.query('SELECT id, codigo, descripcion, activo FROM productos WHERE id = $1', [it.producto_id]);
      const p = prod.rows[0];
      if (!p || !p.activo) throw new HttpError(400, `El producto con ID ${it.producto_id} no existe o está inactivo`);

      await client.query(
        `INSERT INTO documento_items
           (documento_id, producto_id, codigo, descripcion, cantidad, precio_unitario, descuento_pct, precio_final, subtotal)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
        [docId, it.producto_id, p.codigo, p.descripcion, it.cantidad, it.precio_unitario, it.descuento_pct, it.precio_final, it.subtotal]
      );

      if (esVentaOPreventa(tipo)) {
        await moverStock(client, {
          productoId: it.producto_id,
          sucursalId: usuario.sucursal_id,
          delta: -it.cantidad,
          tipo,
          referencia: `${numero} · ${p.codigo}`,
          documentoId: docId,
          usuarioId: usuario.id,
          fecha: fechaDoc,
        });
      }
    }

    await insertarPagos(client, docId, pagosNorm);
    return docId;
  });

  return obtenerDocumento(pool, idCreado);
}

/** Anula un documento y devuelve el stock si correspondia a venta o preventa. */
export async function anularDocumento(id, usuario) {
  await withTransaction(async (client) => {
    const res = await client.query('SELECT * FROM documentos WHERE id = $1 FOR UPDATE', [id]);
    const doc = res.rows[0];
    if (!doc) throw new HttpError(404, 'Documento no encontrado');
    if (doc.estado === 'ANULADA') throw new HttpError(400, 'El documento ya se encuentra anulado');

    if (esVentaOPreventa(doc.tipo)) {
      const items = (
        await client.query('SELECT * FROM documento_items WHERE documento_id = $1 ORDER BY id', [id])
      ).rows;
      for (const it of items) {
        await moverStock(client, {
          productoId: it.producto_id,
          sucursalId: doc.sucursal_id,
          delta: it.cantidad,
          tipo: 'ANULACION',
          referencia: `Anulación ${doc.numero} · ${it.codigo}`,
          documentoId: doc.id,
          usuarioId: usuario.id,
        });
      }
    }
    await client.query(`UPDATE documentos SET estado = 'ANULADA' WHERE id = $1`, [id]);
  });
  return obtenerDocumento(pool, id);
}

/**
 * Cobra una preventa pendiente o una cotizacion:
 * - PREVENTA: recibe el saldo pendiente; el stock ya fue descontado al crearla.
 * - COTIZACION: exige el pago completo y recien ahi descuenta stock.
 */
export async function confirmarDocumento(id, { pagos = [], usuario }) {
  await withTransaction(async (client) => {
    const res = await client.query('SELECT * FROM documentos WHERE id = $1 FOR UPDATE', [id]);
    const doc = res.rows[0];
    if (!doc) throw new HttpError(404, 'Documento no encontrado');
    if (doc.estado !== 'PENDIENTE' && doc.estado !== 'COTIZADA') {
      throw new HttpError(400, `El documento ${doc.numero} no está pendiente de cobro`);
    }

    const items = (
      await client.query('SELECT * FROM documento_items WHERE documento_id = $1 ORDER BY id', [id])
    ).rows;
    const total = redondear(doc.total);
    const pagosNorm = normalizarPagos(pagos, 'VENTA');
    const suma = sumarPagos(pagosNorm);

    if (doc.tipo === 'PREVENTA') {
      const pagado = (
        await client.query('SELECT COALESCE(SUM(monto), 0) AS pagado FROM pagos WHERE documento_id = $1', [id])
      ).rows[0].pagado;
      const saldo = redondear(Math.max(0, total - pagado));
      if (Math.abs(suma - saldo) > TOLERANCIA) {
        throw new HttpError(400, `Los pagos deben sumar el saldo pendiente de Bs ${saldo.toFixed(2)}`);
      }
      await insertarPagos(client, id, pagosNorm);
    } else if (doc.tipo === 'COTIZACION') {
      if (Math.abs(suma - total) > TOLERANCIA) {
        throw new HttpError(400, `Los pagos deben sumar exactamente el total de Bs ${total.toFixed(2)}`);
      }
      for (const it of items) {
        await moverStock(client, {
          productoId: it.producto_id,
          sucursalId: doc.sucursal_id,
          delta: -it.cantidad,
          tipo: 'VENTA',
          referencia: `Cobro ${doc.numero} · ${it.codigo}`,
          documentoId: doc.id,
          usuarioId: usuario.id,
        });
      }
      await insertarPagos(client, id, pagosNorm);
    } else {
      throw new HttpError(400, 'Solo se pueden cobrar preventas o cotizaciones');
    }

    await client.query(`UPDATE documentos SET estado = 'PAGADA' WHERE id = $1`, [id]);
  });
  return obtenerDocumento(pool, id);
}
