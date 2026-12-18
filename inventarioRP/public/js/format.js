// Formateo y utilidades de presentacion

const nf = new Intl.NumberFormat('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const round2 = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;

export function money(n) {
  return 'Bs ' + nf.format(Number(n) || 0);
}

/**
 * Reparte un descuento global (en Bs) de forma proporcional entre todas las
 * lineas del detalle, trabajando en centavos para que la suma de los importes
 * coincida exactamente con el total del documento. Es la misma logica que
 * aplica el servidor en server/services/documentos.js.
 */
export function distribuirDescuento(items, descuentoTotal = 0) {
  const lista = Array.isArray(items) ? items : [];
  const cantidades = lista.map((i) => Math.max(0, Math.floor(Number(i.cantidad) || 0)));
  const bases = lista.map((i, idx) => Math.round((Number(i.precio_unitario) || 0) * 100) * cantidades[idx]);
  const subtotalCents = bases.reduce((a, b) => a + b, 0);

  let descRaw = Math.round((Number(descuentoTotal) || 0) * 100);
  if (!Number.isFinite(descRaw) || descRaw < 0) descRaw = 0;
  const descCents = Math.min(descRaw, subtotalCents);

  const asignados = new Array(lista.length).fill(0);
  if (descCents > 0 && subtotalCents > 0) {
    const totalBig = BigInt(subtotalCents);
    const descBig = BigInt(descCents);
    const restos = [];
    let asignado = 0;
    bases.forEach((base, idx) => {
      const num = BigInt(base) * descBig;
      const piso = Number(num / totalBig);
      asignados[idx] = piso;
      asignado += piso;
      restos.push({ idx, resto: num % totalBig });
    });
    restos.sort((a, b) => (a.resto === b.resto ? a.idx - b.idx : a.resto > b.resto ? -1 : 1));
    let faltante = descCents - asignado;
    for (let k = 0; k < restos.length && faltante > 0; k++) {
      asignados[restos[k].idx] += 1;
      faltante -= 1;
    }
  }

  const lineas = lista.map((it, idx) => {
    const base = bases[idx];
    const desc = asignados[idx];
    const cant = cantidades[idx];
    const subtotal = (base - desc) / 100;
    return {
      descuento: desc / 100,
      descuento_pct: base > 0 ? round2((desc / base) * 100) : 0,
      precio_final: cant > 0 ? round2(subtotal / cant) : round2(Number(it.precio_unitario) || 0),
      subtotal,
    };
  });

  return {
    subtotal: subtotalCents / 100,
    descuento: descCents / 100,
    total: (subtotalCents - descCents) / 100,
    lineas,
  };
}

export function num(n) {
  return nf.format(Number(n) || 0);
}

export function fechaCorta(v) {
  if (!v) return '—';
  const d = new Date(v);
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${d.getFullYear()}`;
}

export function fechaHora(v) {
  if (!v) return '—';
  const d = new Date(v);
  const hh = String(d.getHours()).padStart(2, '0');
  const mi = String(d.getMinutes()).padStart(2, '0');
  return `${fechaCorta(d)} ${hh}:${mi}`;
}

export function hoyLargo() {
  const s = new Date().toLocaleDateString('es-BO', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function siglas(nombre) {
  return String(nombre || '')
    .split(/\s+/)
    .filter(Boolean)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function iniciales(nombre) {
  const partes = String(nombre || '').trim().split(/\s+/).filter(Boolean);
  if (!partes.length) return '?';
  if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
  return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase();
}

export function stockDe(producto, sucursalId) {
  const s = (producto?.stock || []).find((x) => x.sucursal_id === sucursalId);
  return s ? Number(s.cantidad) : 0;
}

/** Clase CSS para un chip de stock: zero / low / normal, opcionalmente marcado como actual. */
export function claseStock(cantidad, esActual = false) {
  const c = Number(cantidad) || 0;
  let cl = c <= 0 ? 'zero' : c < 5 ? 'low' : '';
  if (esActual) cl += ' current';
  return cl.trim();
}

export function normalizarTexto(s) {
  return String(s ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function coincide(texto, consulta) {
  const c = normalizarTexto(consulta).trim();
  if (!c) return true;
  return normalizarTexto(texto).includes(c);
}

export function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export const TIPO_DOC_LABEL = { VENTA: 'Venta', PREVENTA: 'Preventa', COTIZACION: 'Cotización' };

export const ESTADO_LABEL = { PAGADA: 'Pagada', PENDIENTE: 'Pendiente', COTIZADA: 'Cotizada', ANULADA: 'Anulada' };
export const ESTADO_CLASE = { PAGADA: 'badge-ok', PENDIENTE: 'badge-warn', COTIZADA: 'badge-info', ANULADA: 'badge-danger' };

export const TIPO_MOV_LABEL = {
  STOCK_INICIAL: 'Stock inicial',
  VENTA: 'Venta',
  PREVENTA: 'Preventa',
  TRASPASO_SALIDA: 'Traspaso · salida',
  TRASPASO_ENTRADA: 'Traspaso · entrada',
  TRASPASO_CANCELACION: 'Traspaso · cancelación',
  AJUSTE: 'Ajuste de stock',
  ANULACION: 'Anulación',
};
export const TIPO_MOV_CLASE = {
  STOCK_INICIAL: 'badge-neutral',
  VENTA: 'badge-info',
  PREVENTA: 'badge-warn',
  TRASPASO_SALIDA: 'badge-warn',
  TRASPASO_ENTRADA: 'badge-ok',
  TRASPASO_CANCELACION: 'badge-neutral',
  AJUSTE: 'badge-neutral',
  ANULACION: 'badge-danger',
};

export const TIPO_ENTIDAD_CLASE = { TIENDA: 'badge-info', CLIENTE: 'badge-neutral', TALLER: 'badge-gold' };
