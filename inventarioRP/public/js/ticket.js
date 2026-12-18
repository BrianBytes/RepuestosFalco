// Impresion de comprobantes en formato rollo termico de 80 mm.
// Se genera un documento independiente dentro de un iframe oculto y se lanza
// el dialogo de impresion del navegador (sin librerias externas).

import { escapeHtml, num, fechaHora, round2 } from './format.js';

function construirHtml(doc) {
  const esCotizacion = doc.tipo === 'COTIZACION';
  const tituloDoc = { VENTA: 'VENTA', PREVENTA: 'PREVENTA', COTIZACION: 'COTIZACIÓN' }[doc.tipo] || doc.tipo;
  const cliente = doc.cliente_nombre || 'Consumidor Final';
  const documento = doc.cliente_documento ? `${doc.cliente_tipo_documento || ''} ${doc.cliente_documento}`.trim() : '';
  const total = Number(doc.total) || 0;
  const pagos = doc.pagos || [];
  const pagado = doc.pagado ?? round2(pagos.reduce((a, p) => a + Number(p.monto || 0), 0));
  const saldo = round2(Math.max(0, total - pagado));

  const filas = (doc.items || [])
    .map((it) => {
      const dto = Number(it.descuento_pct) > 0
        ? `<br><span class="mini">Dto. ${num(it.descuento_pct)}% s/ Bs ${num(it.precio_unitario)}</span>`
        : '';
      return `<tr>
        <td class="c">${it.cantidad}</td>
        <td>${escapeHtml(it.codigo)}<br>${escapeHtml(it.descripcion)}${dto}</td>
        <td class="r">${num(it.precio_final)}</td>
        <td class="r">${num(it.subtotal)}</td>
      </tr>`;
    })
    .join('');

  const filasPago = pagos
    .map((p) => `<div class="row"><span>${escapeHtml(p.metodo)}</span><span>Bs ${num(p.monto)}</span></div>`)
    .join('');

  const bloquePagos = esCotizacion
    ? ''
    : `<div class="line"></div>
       ${filasPago || '<div class="row"><span>Sin pagos registrados</span><span>Bs 0.00</span></div>'}
       ${saldo > 0.009 ? `<div class="row b"><span>SALDO PENDIENTE</span><span>Bs ${num(saldo)}</span></div>` : ''}`;

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>${escapeHtml(doc.numero)} · RepuestosFAlco</title>
<style>
  @page { size: 80mm auto; margin: 3mm; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body {
    width: 74mm; margin: 0 auto; color: #000; background: #fff;
    font-family: "Courier New", Courier, monospace; font-size: 10.5px; line-height: 1.32;
    -webkit-print-color-adjust: exact; print-color-adjust: exact;
  }
  .center { text-align: center; }
  .right { text-align: right; }
  .b { font-weight: bold; }
  .brand { font-size: 16px; font-weight: bold; letter-spacing: 1.5px; }
  .tag { font-size: 9px; letter-spacing: 0.4px; margin-top: 1px; }
  .doc { font-size: 12px; font-weight: bold; letter-spacing: 0.5px; margin-top: 5px; }
  .small { font-size: 9px; }
  .mini { font-size: 8.6px; }
  .line { border-top: 1px dashed #000; margin: 5px 0; height: 0; }
  .row { display: flex; justify-content: space-between; gap: 8px; padding: 0.6px 0; }
  .row span:last-child { text-align: right; white-space: nowrap; }
  table { width: 100%; border-collapse: collapse; table-layout: fixed; }
  th, td { padding: 1.6px 0; vertical-align: top; text-align: left; word-break: break-word; overflow-wrap: anywhere; }
  th { font-size: 9px; border-bottom: 1px solid #000; padding-bottom: 2.5px; text-transform: uppercase; }
  td.c, th.c { text-align: center; }
  td.r, th.r { text-align: right; white-space: nowrap; }
  th:nth-child(1), td:nth-child(1) { width: 9mm; }
  th:nth-child(3), td:nth-child(3) { width: 15mm; }
  th:nth-child(4), td:nth-child(4) { width: 17mm; }
  .totals { margin-top: 3px; }
  .totals .row span:first-child { color: #000; }
  .total { display: flex; justify-content: space-between; font-size: 14px; font-weight: bold; margin-top: 3px; padding-top: 3px; border-top: 1px solid #000; }
  .foot { margin-top: 7px; font-size: 9.5px; line-height: 1.45; }
  .legal { margin-top: 4px; font-size: 8px; color: #222; }
</style>
</head>
<body>
  <div class="center">
    <div class="brand">REPUESTOS FALCO</div>
    <div class="tag">REPUESTOS AUTOMOTRICES</div>
    <div class="small" style="margin-top:4px">Sucursal ${escapeHtml(doc.sucursal || '')}</div>
    ${doc.sucursal_direccion ? `<div class="small">${escapeHtml(doc.sucursal_direccion)}</div>` : ''}
    ${doc.sucursal_telefono ? `<div class="small">Tel.: ${escapeHtml(doc.sucursal_telefono)}</div>` : ''}
    <div class="doc">${tituloDoc} N° ${escapeHtml(doc.numero)}</div>
  </div>
  <div class="line"></div>
  <div class="row"><span>Fecha:</span><span>${escapeHtml(fechaHora(doc.creado_en))}</span></div>
  <div class="row"><span>Cliente:</span><span>${escapeHtml(cliente)}</span></div>
  ${documento ? `<div class="row"><span>Documento:</span><span>${escapeHtml(documento)}</span></div>` : ''}
  ${doc.credito ? '<div class="row"><span>Condición:</span><span>CRÉDITO</span></div>' : ''}
  <div class="row"><span>Atendido por:</span><span>${escapeHtml(doc.usuario_nombre || '')}</span></div>
  <div class="line"></div>
  <table>
    <thead>
      <tr><th class="c">Cant</th><th>Descripción</th><th class="r">P.Unit</th><th class="r">Importe</th></tr>
    </thead>
    <tbody>${filas}</tbody>
  </table>
  <div class="line"></div>
  <div class="totals">
    <div class="row"><span>Subtotal</span><span>Bs ${num(doc.subtotal)}</span></div>
    ${Number(doc.descuento) > 0 ? `<div class="row"><span>Descuento</span><span>- Bs ${num(doc.descuento)}</span></div>` : ''}
    <div class="total"><span>TOTAL</span><span>Bs ${num(total)}</span></div>
  </div>
  ${bloquePagos}
  ${doc.observaciones ? `<div class="line"></div><div class="small"><span class="b">Obs.:</span> ${escapeHtml(doc.observaciones)}</div>` : ''}
  <div class="line"></div>
  <div class="center foot">
    <div class="b">${esCotizacion ? 'Cotización válida por 7 días' : '¡Gracias por su compra!'}</div>
    <div>${esCotizacion ? 'Los precios están sujetos a variación sin previo aviso.' : 'Conserve este comprobante para cualquier reclamo.'}</div>
    <div class="legal">RepuestosFAlco · Sistema de Inventario<br>La Paz · Santa Cruz · El Alto</div>
  </div>
</body>
</html>`;
}

/** Abre el dialogo de impresion con el ticket de 80 mm del documento. */
export function imprimirTicket(doc) {
  if (!doc) return;
  const anterior = document.getElementById('falco-print-frame');
  if (anterior) anterior.remove();

  const frame = document.createElement('iframe');
  frame.id = 'falco-print-frame';
  frame.setAttribute('aria-hidden', 'true');
  frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;';
  frame.srcdoc = construirHtml(doc);
  frame.onload = () => {
    try {
      frame.contentWindow.focus();
      frame.contentWindow.print();
    } catch (err) {
      console.error('No se pudo abrir la impresión:', err);
    }
  };
  document.body.appendChild(frame);
}
