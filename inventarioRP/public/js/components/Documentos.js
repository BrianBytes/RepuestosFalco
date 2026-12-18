import { computed, onMounted, reactive, ref, watch } from 'vue';
import { api } from '../api.js';
import { store, navegar } from '../store.js';
import {
  ESTADO_CLASE, ESTADO_LABEL, TIPO_DOC_LABEL, fechaHora, money, round2,
} from '../format.js';
import Icon from './Icon.js';
import Modal from './Modal.js';
import { imprimirTicket } from '../ticket.js';

const CONFIG = {
  ventas: {
    tipoDoc: 'VENTA', ruta: '/documentos/ventas', label: 'Ventas',
    titulo: 'Historial de ventas', singular: 'venta',
    subtitulo: 'Consulte las ventas registradas, reimprima el ticket de 80 mm o anule una operación devolviendo el stock.',
  },
  preventas: {
    tipoDoc: 'PREVENTA', ruta: '/documentos/preventas', label: 'Preventas',
    titulo: 'Historial de preventas', singular: 'preventa',
    subtitulo: 'Las preventas descuentan stock al registrarse. Desde aquí puede cobrar el saldo pendiente o anular la preventa.',
  },
  cotizaciones: {
    tipoDoc: 'COTIZACION', ruta: '/documentos/cotizaciones', label: 'Cotizaciones',
    titulo: 'Historial de cotizaciones', singular: 'cotización',
    subtitulo: 'Las cotizaciones no afectan el stock. Al cobrarlas se descuenta el stock, se registran los pagos y se emite el ticket.',
  },
};

const TABS = [
  { tipo: 'ventas', label: 'Ventas', ruta: '/documentos/ventas', icono: 'cart' },
  { tipo: 'preventas', label: 'Preventas', ruta: '/documentos/preventas', icono: 'clock' },
  { tipo: 'cotizaciones', label: 'Cotizaciones', ruta: '/documentos/cotizaciones', icono: 'file' },
];

export default {
  name: 'Documentos',
  components: { Icon, Modal },
  props: {
    tipo: { type: String, default: 'ventas' },
  },
  setup(props) {
    const cfg = computed(() => CONFIG[props.tipo] || CONFIG.ventas);

    const lista = ref([]);
    const cargando = ref(true);
    const error = ref('');
    const q = ref('');
    let timer = null;

    const detalle = ref(null);
    const cargandoDetalle = ref(false);

    const docAnular = ref(null);
    const anulando = ref(false);

    const cobro = reactive({ abierto: false, doc: null, pagos: [{ metodo: 'EFECTIVO', monto: '' }], procesando: false, error: '' });
    const exito = ref(null);

    async function cargar() {
      cargando.value = true;
      error.value = '';
      try {
        lista.value = await api(`/documentos?tipo=${cfg.value.tipoDoc}&q=${encodeURIComponent(q.value.trim())}`);
      } catch (e) {
        error.value = e.message;
      } finally {
        cargando.value = false;
      }
    }

    watch(q, () => {
      clearTimeout(timer);
      timer = setTimeout(cargar, 280);
    });

    watch(
      () => props.tipo,
      () => {
        q.value = '';
        detalle.value = null;
        docAnular.value = null;
        cobro.abierto = false;
        cargar();
      }
    );

    const puedeCobrar = (doc) => doc.estado === 'PENDIENTE' || doc.estado === 'COTIZADA';

    async function verDetalle(doc) {
      cargandoDetalle.value = true;
      try {
        detalle.value = await api(`/documentos/${doc.id}`);
        detalle.value._cargando = false;
      } catch (e) {
        store.toast(e.message, 'error');
      } finally {
        cargandoDetalle.value = false;
      }
    }

    function imprimir(doc) {
      imprimirTicket(doc);
    }

    async function confirmarAnulacion() {
      if (!docAnular.value) return;
      anulando.value = true;
      try {
        const r = await api(`/documentos/${docAnular.value.id}/anular`, { method: 'POST' });
        store.toast(
          r.tipo === 'COTIZACION'
            ? `Cotización ${r.numero} anulada.`
            : `${TIPO_DOC_LABEL[r.tipo]} ${r.numero} anulada. El stock fue devuelto a ${r.sucursal}.`
        );
        docAnular.value = null;
        detalle.value = null;
        await cargar();
      } catch (e) {
        store.toast(e.message, 'error');
      } finally {
        anulando.value = false;
      }
    }

    // ---------- Cobro de preventas / cotizaciones ----------
    const saldoCobro = computed(() => (cobro.doc ? round2(Math.max(0, Number(cobro.doc.total) - Number(cobro.doc.pagado || 0))) : 0));
    const sumCobro = computed(() => round2(cobro.pagos.reduce((a, p) => a + (Number(p.monto) || 0), 0)));
    const faltaCobro = computed(() => round2(saldoCobro.value - sumCobro.value));

    const estadoCobro = computed(() => {
      const saldo = saldoCobro.value;
      const pagado = sumCobro.value;
      if (pagado < saldo - 0.009) return { clase: 'warn', texto: `Falta por cubrir: ${money(saldo - pagado)}` };
      if (pagado > saldo + 0.009) return { clase: 'error', texto: `Los pagos exceden el saldo en ${money(pagado - saldo)}` };
      return { clase: 'ok', texto: 'Monto completo: el saldo está cubierto.' };
    });

    async function abrirCobro(doc) {
      try {
        const d = await api(`/documentos/${doc.id}`);
        cobro.doc = d;
        // El monto ya queda completo con el saldo; el usuario solo elige el metodo de pago.
        const saldo = round2(Math.max(0, Number(d.total) - Number(d.pagado || 0)));
        cobro.pagos = [{ metodo: 'EFECTIVO', monto: saldo }];
        cobro.error = '';
        cobro.abierto = true;
      } catch (e) {
        store.toast(e.message, 'error');
      }
    }

    function agregarPagoCobro() {
      cobro.pagos.push({ metodo: 'EFECTIVO', monto: '' });
    }
    function quitarPagoCobro(i) {
      if (cobro.pagos.length > 1) cobro.pagos.splice(i, 1);
    }
    function completarPagoCobro(i) {
      if (faltaCobro.value <= 0) return;
      cobro.pagos[i].monto = round2((Number(cobro.pagos[i].monto) || 0) + faltaCobro.value);
    }

    async function ejecutarCobro() {
      if (!cobro.doc) return;
      cobro.error = '';
      if (Math.abs(sumCobro.value - saldoCobro.value) > 0.009) {
        cobro.error = `Los pagos deben sumar exactamente ${money(saldoCobro.value)}.`;
        return;
      }
      cobro.procesando = true;
      try {
        const r = await api(`/documentos/${cobro.doc.id}/confirmar`, {
          method: 'POST',
          body: {
            pagos: cobro.pagos.filter((p) => Number(p.monto) > 0).map((p) => ({ metodo: p.metodo, monto: round2(Number(p.monto)) })),
          },
        });
        cobro.abierto = false;
        cobro.doc = null;
        detalle.value = null;
        exito.value = r;
        await cargar();
      } catch (e) {
        cobro.error = e.message;
      } finally {
        cobro.procesando = false;
      }
    }

    function cerrarExito() {
      exito.value = null;
    }
    function imprimirExito() {
      imprimirTicket(exito.value);
    }

    onMounted(cargar);

    return {
      store, cfg, tabs: TABS, lista, cargando, error, q, detalle, cargandoDetalle,
      docAnular, anulando, cobro, exito, saldoCobro, sumCobro, faltaCobro, estadoCobro, puedeCobrar,
      cargar, verDetalle, imprimir, confirmarAnulacion, abrirCobro, agregarPagoCobro, quitarPagoCobro,
      completarPagoCobro, ejecutarCobro, cerrarExito, imprimirExito, navegar,
      fechaHora, money, TIPO_DOC_LABEL, ESTADO_LABEL, ESTADO_CLASE,
    };
  },
  template: `
  <div>
    <div class="page-head">
      <div>
        <h2>{{ cfg.titulo }}</h2>
        <p>{{ cfg.subtitulo }}</p>
      </div>
      <div class="head-actions">
        <button class="btn btn-outline" type="button" @click="navegar('/ventas/nueva')"><icon name="plus" :size="16" /> Nueva venta</button>
      </div>
    </div>

    <div class="tabs">
      <button v-for="t in tabs" :key="t.tipo" type="button" class="tab" :class="{ active: cfg.tipoDoc === (t.tipo === 'ventas' ? 'VENTA' : t.tipo === 'preventas' ? 'PREVENTA' : 'COTIZACION') }" @click="navegar(t.ruta)">
        <icon :name="t.icono" :size="15" /> {{ t.label }}
      </button>
    </div>

    <section class="card">
      <div class="card-head">
        <div class="search-wrap">
          <icon name="search" :size="16" />
          <input class="input" type="search" v-model="q" placeholder="Buscar por número (Ej. V-000001) o cliente…" />
        </div>
        <div class="toolbar">
          <span class="badge badge-neutral badge-lg">{{ lista.length }} documento(s)</span>
          <button class="btn btn-sm btn-outline" type="button" @click="cargar"><icon name="refresh" :size="14" /> Actualizar</button>
        </div>
      </div>

      <div class="alert alert-error" v-if="error" style="margin: 14px 20px">
        <icon name="alert" :size="16" /><span>{{ error }}</span>
      </div>

      <div class="table-wrap" v-if="lista.length">
        <table class="table">
          <thead>
            <tr>
              <th>Número</th>
              <th>Fecha</th>
              <th>Cliente</th>
              <th>Sucursal</th>
              <th class="num">Total</th>
              <th class="num">Pagado</th>
              <th>Estado</th>
              <th class="num">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="doc in lista" :key="doc.id" :class="{ 'row-muted': doc.estado === 'ANULADA' }">
              <td class="mono strong nowrap">{{ doc.numero }}<div class="cell-sub" style="font-family: var(--font)">{{ doc.items }} ítem(s)</div></td>
              <td class="nowrap">{{ fechaHora(doc.creado_en) }}</td>
              <td>
                <div class="cell-main">{{ doc.cliente }}</div>
                <div class="cell-sub" v-if="doc.cliente_documento">{{ doc.cliente_tipo_documento }} {{ doc.cliente_documento }}</div>
              </td>
              <td class="nowrap">{{ doc.sucursal }}</td>
              <td class="num strong">{{ money(doc.total) }}</td>
              <td class="num">{{ money(doc.pagado) }}</td>
              <td>
                <span class="badge" :class="ESTADO_CLASE[doc.estado]">{{ ESTADO_LABEL[doc.estado] }}</span>
                <span v-if="doc.credito" class="badge badge-gold" style="margin-left: 4px">Crédito</span>
              </td>
              <td>
                <div class="actions">
                  <button class="btn btn-sm btn-outline" type="button" @click="verDetalle(doc)"><icon name="eye" :size="14" /> Ver</button>
                  <button v-if="puedeCobrar(doc)" class="btn btn-sm btn-gold" type="button" @click="abrirCobro(doc)"><icon name="wallet" :size="14" /> Cobrar</button>
                  <button class="icon-btn" type="button" title="Imprimir ticket 80 mm" aria-label="Imprimir" @click="imprimir(doc)"><icon name="printer" :size="16" /></button>
                  <button v-if="doc.estado !== 'ANULADA'" class="icon-btn danger" type="button" title="Anular documento" aria-label="Anular" @click="docAnular = doc"><icon name="trash" :size="16" /></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else-if="!cargando" class="empty">
        <icon name="receipt" :size="34" />
        <h4>No hay {{ cfg.label.toLowerCase() }} para mostrar</h4>
        <p>{{ q ? 'No hay documentos que coincidan con la búsqueda.' : 'Cuando registre ' + cfg.label.toLowerCase() + ' aparecerán en este historial.' }}</p>
      </div>
      <div v-else class="empty"><icon name="clock" :size="28" /><p>Cargando historial…</p></div>
    </section>

    <!-- Detalle del documento -->
    <Modal v-if="detalle" tamano="modal-lg" :titulo="TIPO_DOC_LABEL[detalle.tipo] + ' ' + detalle.numero" :subtitulo="'Registrado el ' + fechaHora(detalle.creado_en) + ' en ' + detalle.sucursal" @cerrar="detalle = null">
      <div class="detail-head">
        <div>
          <div class="mini-label">Comprobante</div>
          <div class="detail-num">{{ detalle.numero }}</div>
        </div>
        <div class="toolbar">
          <span v-if="detalle.credito" class="badge badge-gold badge-lg">Crédito</span>
          <span class="badge badge-lg" :class="ESTADO_CLASE[detalle.estado]">{{ ESTADO_LABEL[detalle.estado] }}</span>
        </div>
      </div>

      <div class="detail-meta">
        <div>
          <div class="mini-label">Cliente</div>
          <b>{{ detalle.cliente_nombre || 'Consumidor Final' }}</b>
          <span class="muted" v-if="detalle.cliente_documento"> · {{ detalle.cliente_tipo_documento }} {{ detalle.cliente_documento }}</span>
        </div>
        <div>
          <div class="mini-label">Atendido por</div>
          {{ detalle.usuario_nombre }} <span class="muted">· Sucursal {{ detalle.sucursal }}</span>
        </div>
        <div v-if="detalle.observaciones" style="grid-column: 1 / -1">
          <div class="mini-label">Observaciones</div>
          {{ detalle.observaciones }}
        </div>
      </div>

      <div class="table-wrap" style="border: 1px solid var(--border); border-radius: 10px">
        <table class="table compact">
          <thead>
            <tr><th class="num">Cant.</th><th>Producto</th><th class="num">P. unitario</th><th class="num">Desc. %</th><th class="num">P. final</th><th class="num">Importe</th></tr>
          </thead>
          <tbody>
            <tr v-for="it in detalle.items" :key="it.id">
              <td class="num">{{ it.cantidad }}</td>
              <td><span class="mono strong">{{ it.codigo }}</span> · {{ it.descripcion }}</td>
              <td class="num">{{ money(it.precio_unitario) }}</td>
              <td class="num">{{ Number(it.descuento_pct) > 0 ? it.descuento_pct + ' %' : '—' }}</td>
              <td class="num">{{ money(it.precio_final) }}</td>
              <td class="num strong">{{ money(it.subtotal) }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="totals-mini">
        <div class="summary-row"><span>Subtotal</span><span>{{ money(detalle.subtotal) }}</span></div>
        <div class="summary-row"><span>Descuento</span><span class="discount">− {{ money(detalle.descuento) }}</span></div>
        <div v-if="detalle.credito" class="summary-row"><span>Condición</span><span>Crédito</span></div>
        <div class="summary-total"><span>TOTAL</span><span>{{ money(detalle.total) }}</span></div>
        <template v-if="detalle.tipo !== 'COTIZACION'">
          <div class="summary-row"><span>Pagado</span><span>{{ money(detalle.pagado) }}</span></div>
          <div class="summary-row" v-if="detalle.saldo > 0"><span>Saldo pendiente</span><span class="text-danger">{{ money(detalle.saldo) }}</span></div>
        </template>
      </div>

      <template v-if="detalle.pagos.length">
        <div class="mini-label" style="margin-top: 14px">Formas de pago registradas</div>
        <div class="pay-list">
          <span class="pay-pill" v-for="p in detalle.pagos" :key="p.id">{{ p.metodo }} <b>{{ money(p.monto) }}</b></span>
        </div>
      </template>

      <template #footer>
        <button v-if="detalle.estado !== 'ANULADA'" class="btn btn-danger" type="button" @click="docAnular = detalle"><icon name="trash" :size="15" /> Anular</button>
        <button class="btn btn-outline" type="button" @click="imprimir(detalle)"><icon name="printer" :size="16" /> Imprimir 80 mm</button>
        <button v-if="puedeCobrar(detalle)" class="btn btn-gold" type="button" @click="abrirCobro(detalle)"><icon name="wallet" :size="16" /> {{ detalle.tipo === 'PREVENTA' ? 'Cobrar saldo' : 'Cobrar cotización' }}</button>
        <button class="btn btn-ghost" type="button" @click="detalle = null">Cerrar</button>
      </template>
    </Modal>

    <!-- Confirmar anulacion -->
    <Modal v-if="docAnular" tamano="modal-sm" titulo="" :bloqueado="anulando" @cerrar="docAnular = null">
      <div class="modal-center">
        <div class="modal-icon danger"><icon name="alert" :size="24" /></div>
        <h3 style="font-size: 17px; font-weight: 700">¿Anular {{ TIPO_DOC_LABEL[docAnular.tipo].toLowerCase() }} {{ docAnular.numero }}?</h3>
        <p class="muted" style="margin-top: 6px; font-size: 13px">
          <template v-if="docAnular.tipo === 'COTIZACION'">La cotización quedará marcada como anulada. No se modifica el stock.</template>
          <template v-else>El documento quedará anulado y las unidades vendidas serán devueltas al stock de <b>{{ docAnular.sucursal }}</b>.</template>
          Esta acción no se puede deshacer.
        </p>
      </div>
      <template #footer>
        <button class="btn btn-outline" type="button" :disabled="anulando" @click="docAnular = null">Volver</button>
        <button class="btn btn-danger-solid" type="button" :disabled="anulando" @click="confirmarAnulacion">
          <icon name="trash" :size="15" /> {{ anulando ? 'Anulando…' : 'Sí, anular' }}
        </button>
      </template>
    </Modal>

    <!-- Cobrar preventa / cotizacion -->
    <Modal v-if="cobro.abierto && cobro.doc" :titulo="cobro.doc.tipo === 'PREVENTA' ? 'Cobrar saldo de la preventa' : 'Cobrar cotización'" :subtitulo="cobro.doc.numero + ' · ' + (cobro.doc.cliente_nombre || 'Consumidor Final')" :bloqueado="cobro.procesando" @cerrar="cobro.abierto = false">
      <div class="alert alert-error form-error" v-if="cobro.error" style="margin-bottom: 14px">
        <icon name="alert" :size="16" /><span>{{ cobro.error }}</span>
      </div>

      <div class="detail-head" style="margin-bottom: 14px">
        <div>
          <div class="mini-label">Total del documento</div>
          <b style="font-size: 16px">{{ money(cobro.doc.total) }}</b>
        </div>
        <div>
          <div class="mini-label">Ya pagado</div>
          <b style="font-size: 14px">{{ money(cobro.doc.pagado) }}</b>
        </div>
        <div>
          <div class="mini-label">Saldo a cobrar</div>
          <b style="font-size: 16px; color: var(--navy-800)">{{ money(saldoCobro) }}</b>
        </div>
      </div>

      <div class="alert alert-warn" v-if="cobro.doc.tipo === 'COTIZACION'" style="margin-bottom: 14px">
        <icon name="info" :size="16" />
        <span>Al cobrar la cotización se validará y descontará el stock de <b>{{ cobro.doc.sucursal }}</b> por {{ cobro.doc.items.length }} producto(s). Si no hay stock suficiente, el cobro no se realizará.</span>
      </div>

      <div class="mini-label">Formas de pago</div>
      <p class="summary-hint" style="margin: 0 0 10px"><icon name="info" :size="13" /> <span>El monto ya está completo con el saldo. Solo elija el método de pago; para pagos combinados añada otra forma de pago.</span></p>
      <div class="pay-row" v-for="(p, i) in cobro.pagos" :key="i">
        <select class="select" v-model="p.metodo" aria-label="Método de pago">
          <option value="QR">QR</option>
          <option value="EFECTIVO">Efectivo</option>
          <option value="CHEQUE">Cheque</option>
        </select>
        <input class="input" type="number" min="0" step="0.01" v-model.number="p.monto" placeholder="Monto en Bs" aria-label="Monto" />
        <button class="btn btn-outline btn-sm" type="button" :disabled="faltaCobro <= 0" @click="completarPagoCobro(i)">Resto</button>
        <button class="icon-btn danger" type="button" :disabled="cobro.pagos.length === 1" aria-label="Quitar forma de pago" @click="quitarPagoCobro(i)"><icon name="trash" :size="15" /></button>
      </div>
      <button class="btn btn-outline btn-sm" type="button" @click="agregarPagoCobro"><icon name="plus" :size="14" /> Añadir forma de pago</button>
      <div class="pay-status" :class="estadoCobro.clase" style="margin-top: 12px">
        <icon name="info" :size="15" /><span>{{ estadoCobro.texto }}</span>
      </div>

      <template #footer>
        <button class="btn btn-outline" type="button" :disabled="cobro.procesando" @click="cobro.abierto = false">Cancelar</button>
        <button class="btn btn-gold" type="button" :disabled="cobro.procesando || Math.abs(sumCobro - saldoCobro) > 0.009" @click="ejecutarCobro">
          <icon name="wallet" :size="16" /> {{ cobro.procesando ? 'Procesando…' : 'Confirmar cobro' }}
        </button>
      </template>
    </Modal>

    <!-- Cobro exitoso -->
    <Modal v-if="exito" tamano="modal-sm" titulo="" @cerrar="cerrarExito">
      <div class="modal-center">
        <div class="modal-icon ok"><icon name="check" :size="26" /></div>
        <h3 style="font-size: 18px; font-weight: 750">¡Cobro registrado correctamente!</h3>
        <p class="muted" style="margin-top: 6px; font-size: 13px">
          Documento <b class="mono">{{ exito.numero }}</b> · Total <b>{{ money(exito.total) }}</b> · Pagado <b>{{ money(exito.pagado) }}</b>
        </p>
      </div>
      <template #footer>
        <button class="btn btn-ghost" type="button" @click="cerrarExito">Cerrar</button>
        <button class="btn btn-primary" type="button" @click="imprimirExito"><icon name="printer" :size="16" /> Imprimir ticket 80 mm</button>
      </template>
    </Modal>
  </div>
  `,
};
