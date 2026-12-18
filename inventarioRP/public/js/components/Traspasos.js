import { computed, onMounted, reactive, ref, watch } from 'vue';
import { api } from '../api.js';
import { store } from '../store.js';
import { claseStock, fechaHora, money, siglas, stockDe } from '../format.js';
import Icon from './Icon.js';
import Modal from './Modal.js';

const codigoTraspaso = (t) => 'T-' + String(t.id).padStart(4, '0');

export default {
  name: 'Traspasos',
  components: { Icon, Modal },
  setup() {
    const lista = ref([]);
    const cargandoLista = ref(true);
    const errorLista = ref('');

    const form = reactive({
      producto: null,
      busqueda: '',
      cantidad: 1,
      origen_id: store.usuario.sucursal_id,
      destino_id: null,
      enviado_por: store.usuario.nombre,
      recibido_por: '',
    });
    const resultados = ref([]);
    const dropdown = ref(false);
    const buscandoProd = ref(false);
    const guardando = ref(false);
    const error = ref('');
    let timer = null;

    const confirmar = reactive({ abierto: false, accion: null, traspaso: null, procesando: false });

    const otraSucursal = computed(() => store.sucursales.find((s) => s.id !== form.origen_id) || null);
    const stockOrigen = computed(() => (form.producto ? stockDe(form.producto, form.origen_id) : 0));

    const puedeRegistrar = computed(
      () =>
        !!form.producto &&
        Number.isInteger(Number(form.cantidad)) &&
        Number(form.cantidad) > 0 &&
        form.origen_id !== form.destino_id &&
        String(form.enviado_por || '').trim() !== '' &&
        String(form.recibido_por || '').trim() !== '' &&
        !guardando.value
    );

    watch(
      () => form.origen_id,
      (id) => {
        if (form.destino_id === id) {
          const otra = store.sucursales.find((s) => s.id !== id);
          form.destino_id = otra ? otra.id : null;
        }
      }
    );

    watch(
      () => form.busqueda,
      (texto) => {
        clearTimeout(timer);
        const t = String(texto || '').trim();
        if (t.length < 2) {
          resultados.value = [];
          dropdown.value = false;
          return;
        }
        timer = setTimeout(async () => {
          buscandoProd.value = true;
          try {
            const data = await api('/productos?q=' + encodeURIComponent(t));
            resultados.value = data.slice(0, 8);
            dropdown.value = true;
          } catch (e) {
            resultados.value = [];
          } finally {
            buscandoProd.value = false;
          }
        }, 260);
      }
    );

    function seleccionarProducto(p) {
      form.producto = p;
      form.busqueda = '';
      form.cantidad = 1;
      resultados.value = [];
      dropdown.value = false;
      error.value = '';
    }

    function quitarProducto() {
      form.producto = null;
      form.busqueda = '';
    }

    async function cargarLista() {
      cargandoLista.value = true;
      errorLista.value = '';
      try {
        lista.value = await api('/traspasos');
      } catch (e) {
        errorLista.value = e.message;
      } finally {
        cargandoLista.value = false;
      }
    }

    function refrescarProductoSeleccionado() {
      // Vuelve a consultar el producto para reflejar el stock actualizado
      if (!form.producto) return;
      api('/productos?codigo=' + encodeURIComponent(form.producto.codigo))
        .then((data) => {
          const actual = data.find((p) => p.id === form.producto.id);
          if (actual) form.producto = actual;
        })
        .catch(() => {});
    }

    async function registrar() {
      error.value = '';
      if (!form.producto) return (error.value = 'Seleccione el producto que desea traspasar.');
      const cantidad = Number(form.cantidad);
      if (!Number.isInteger(cantidad) || cantidad <= 0) return (error.value = 'La cantidad debe ser un número entero mayor a 0.');
      if (form.origen_id === form.destino_id) return (error.value = 'La sucursal de origen y destino deben ser diferentes.');
      if (!String(form.enviado_por || '').trim()) return (error.value = 'Indique quién envía el traspaso.');
      if (!String(form.recibido_por || '').trim()) return (error.value = 'Indique quién recibirá el traspaso.');
      if (cantidad > stockOrigen.value) {
        return (error.value = `Stock insuficiente en la sucursal de origen: disponible ${stockOrigen.value}, solicitado ${cantidad}.`);
      }

      guardando.value = true;
      try {
        const creado = await api('/traspasos', {
          method: 'POST',
          body: {
            producto_id: form.producto.id,
            cantidad,
            sucursal_origen_id: form.origen_id,
            sucursal_destino_id: form.destino_id,
            enviado_por: form.enviado_por.trim(),
            recibido_por: form.recibido_por.trim(),
          },
        });
        store.toast(`Traspaso ${codigoTraspaso(creado)} registrado. El stock quedó en tránsito.`);
        form.producto = null;
        form.busqueda = '';
        form.cantidad = 1;
        form.recibido_por = '';
        await cargarLista();
      } catch (e) {
        error.value = e.message;
      } finally {
        guardando.value = false;
      }
    }

    function pedirConfirmacion(accion, traspaso) {
      confirmar.accion = accion;
      confirmar.traspaso = traspaso;
      confirmar.abierto = true;
    }

    async function ejecutarConfirmacion() {
      if (!confirmar.traspaso) return;
      confirmar.procesando = true;
      try {
        const r = await api(`/traspasos/${confirmar.traspaso.id}/${confirmar.accion}`, { method: 'POST' });
        store.toast(
          confirmar.accion === 'recibir'
            ? `Recepción confirmada: ${r.cantidad} unidad(es) ingresaron a ${r.destino}.`
            : `Traspaso ${codigoTraspaso(r)} cancelado. El stock volvió a ${r.origen}.`
        );
        confirmar.abierto = false;
        confirmar.traspaso = null;
        await cargarLista();
        refrescarProductoSeleccionado();
      } catch (e) {
        store.toast(e.message, 'error');
      } finally {
        confirmar.procesando = false;
      }
    }

    onMounted(() => {
      if (!form.destino_id && otraSucursal.value) form.destino_id = otraSucursal.value.id;
      cargarLista();
    });

    return {
      store, lista, cargandoLista, errorLista, form, resultados, dropdown, buscandoProd,
      guardando, error, confirmar, stockOrigen, puedeRegistrar,
      seleccionarProducto, quitarProducto, cargarLista, registrar, pedirConfirmacion, ejecutarConfirmacion,
      codigoTraspaso, fechaHora, money, siglas, claseStock, stockDe,
    };
  },
  template: `
  <div>
    <div class="page-head">
      <div>
        <h2>Traspasos entre sucursales</h2>
        <p>Transfiera stock entre La Paz, Santa Cruz y El Alto. Al registrar el traspaso el stock sale de la sucursal de origen y queda en tránsito hasta que se confirme su recepción.</p>
      </div>
      <div class="head-actions">
        <button class="btn btn-outline" type="button" @click="cargarLista"><icon name="refresh" :size="16" /> Actualizar listado</button>
      </div>
    </div>

    <!-- Formulario de nuevo traspaso -->
    <section class="card">
      <div class="card-head">
        <div>
          <div class="card-title">Nuevo traspaso</div>
          <div class="card-sub">Seleccione el producto, la ruta y las personas responsables del envío y la recepción.</div>
        </div>
      </div>
      <div class="card-body">
        <div class="alert alert-error form-error" v-if="error" style="margin-bottom: 14px">
          <icon name="alert" :size="16" /><span>{{ error }}</span>
        </div>

        <div class="form-grid" style="margin-bottom: 14px">
          <div class="field product-picker">
            <label>Producto a traspasar <span class="req">*</span></label>

            <template v-if="!form.producto">
              <div class="search-wrap" style="max-width: none">
                <icon name="search" :size="16" />
                <input class="input" type="text" v-model="form.busqueda" placeholder="Buscar por código o descripción (Ej. DIS-002)…" autocomplete="off" />
              </div>
              <div v-if="dropdown" style="position: fixed; inset: 0; z-index: 25" @click="dropdown = false"></div>
              <div class="picker-dropdown" v-if="dropdown">
                <button v-for="p in resultados" :key="p.id" type="button" class="picker-option" @click="seleccionarProducto(p)">
                  <span style="min-width: 0">
                    <strong><span class="mono">{{ p.codigo }}</span> · {{ p.descripcion }}</strong>
                    <small>{{ p.familia }} · {{ money(p.precio) }}</small>
                  </span>
                  <span class="stock-inline">
                    <span v-for="s in p.stock" :key="s.sucursal_id" class="stock-chip" :class="claseStock(s.cantidad)" :title="s.sucursal">{{ siglas(s.sucursal) }} <b>{{ s.cantidad }}</b></span>
                  </span>
                </button>
                <div v-if="!resultados.length" class="picker-empty">{{ buscandoProd ? 'Buscando…' : 'No se encontraron productos con ese criterio.' }}</div>
              </div>
              <span class="hint">Escriba al menos 2 caracteres. Se muestran hasta 8 coincidencias con su stock por sucursal.</span>
            </template>

            <div v-else class="selected-product">
              <div style="min-width: 0">
                <div class="sp-code">{{ form.producto.codigo }}</div>
                <div class="sp-name">{{ form.producto.descripcion }}</div>
                <div class="sp-meta">{{ form.producto.familia }} · {{ money(form.producto.precio) }}</div>
                <div class="stock-inline" style="margin-top: 8px">
                  <span v-for="s in form.producto.stock" :key="s.sucursal_id" class="stock-chip" :class="claseStock(s.cantidad, s.sucursal_id === form.origen_id)">
                    {{ s.sucursal }} <b>{{ s.cantidad }}</b>
                  </span>
                </div>
              </div>
              <button class="btn btn-sm btn-outline" type="button" @click="quitarProducto"><icon name="x" :size="14" /> Cambiar producto</button>
            </div>
          </div>
        </div>

        <div class="form-grid cols-4">
          <div class="field">
            <label>Cantidad <span class="req">*</span></label>
            <input class="input" type="number" min="1" step="1" v-model.number="form.cantidad" />
            <span class="hint" v-if="form.producto">Disponible en origen: <b>{{ stockOrigen }}</b></span>
          </div>
          <div class="field">
            <label>Sucursal de origen <span class="req">*</span></label>
            <select class="select" v-model.number="form.origen_id">
              <option v-for="s in store.sucursales" :key="s.id" :value="s.id">{{ s.nombre }}</option>
            </select>
          </div>
          <div class="field">
            <label>Sucursal de destino <span class="req">*</span></label>
            <select class="select" v-model.number="form.destino_id">
              <option v-for="s in store.sucursales" :key="s.id" :value="s.id" :disabled="s.id === form.origen_id">{{ s.nombre }}{{ s.id === form.origen_id ? ' (misma sucursal)' : '' }}</option>
            </select>
          </div>
          <div class="field">
            <label>Quién envía el traspaso <span class="req">*</span></label>
            <input class="input" type="text" maxlength="120" v-model="form.enviado_por" placeholder="Nombre de quien envía" />
          </div>
          <div class="field">
            <label>Quién recibe el traspaso <span class="req">*</span></label>
            <input class="input" type="text" maxlength="120" v-model="form.recibido_por" placeholder="Nombre de quien recibe" />
          </div>
        </div>
      </div>
      <div class="card-foot">
        <button class="btn btn-ghost" type="button" :disabled="guardando" @click="quitarProducto(); form.recibido_por = ''; error = ''">Limpiar</button>
        <button class="btn btn-primary" type="button" :disabled="!puedeRegistrar" @click="registrar">
          <icon name="swap" :size="16" /> {{ guardando ? 'Registrando…' : 'Registrar traspaso' }}
        </button>
      </div>
    </section>

    <!-- Listado de traspasos -->
    <section class="card">
      <div class="card-head">
        <div>
          <div class="card-title">Traspasos registrados</div>
          <div class="card-sub">Estados: <b>En tránsito</b> (stock descontado de origen), <b>Recibido</b> (stock sumado a destino) y <b>Cancelado</b> (stock devuelto a origen).</div>
        </div>
        <span class="badge badge-neutral badge-lg">{{ lista.length }} traspaso(s)</span>
      </div>

      <div class="alert alert-error" v-if="errorLista" style="margin: 14px 20px">
        <icon name="alert" :size="16" /><span>{{ errorLista }}</span>
      </div>

      <div class="table-wrap" v-if="lista.length">
        <table class="table">
          <thead>
            <tr>
              <th>N°</th>
              <th>Fecha</th>
              <th>Producto</th>
              <th class="num">Cant.</th>
              <th>Recorrido</th>
              <th>Envía</th>
              <th>Recibe</th>
              <th>Estado</th>
              <th class="num">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="t in lista" :key="t.id">
              <td class="mono strong nowrap">{{ codigoTraspaso(t) }}</td>
              <td class="nowrap">{{ fechaHora(t.creado_en) }}</td>
              <td>
                <div class="cell-main"><span class="mono" style="font-size: 12px">{{ t.producto_codigo }}</span> · {{ t.producto_descripcion }}</div>
              </td>
              <td class="num strong">{{ t.cantidad }}</td>
              <td class="nowrap">
                {{ t.origen }} <icon name="arrow-right" :size="13" style="vertical-align: -2px; color: var(--text-3)" /> {{ t.destino }}
              </td>
              <td class="nowrap">{{ t.enviado_por }}</td>
              <td class="nowrap">{{ t.recibido_por }}</td>
              <td>
                <span class="badge" :class="t.estado === 'RECIBIDO' ? 'badge-ok' : t.estado === 'EN_TRANSITO' ? 'badge-warn' : 'badge-danger'">
                  {{ t.estado === 'EN_TRANSITO' ? 'En tránsito' : t.estado === 'RECIBIDO' ? 'Recibido' : 'Cancelado' }}
                </span>
              </td>
              <td>
                <div class="actions" v-if="t.estado === 'EN_TRANSITO'">
                  <button class="btn btn-sm btn-primary" type="button" @click="pedirConfirmacion('recibir', t)"><icon name="check" :size="14" /> Recibir</button>
                  <button class="btn btn-sm btn-danger" type="button" @click="pedirConfirmacion('cancelar', t)">Cancelar</button>
                </div>
                <span v-else class="muted" style="font-size: 12px; display: block; text-align: right">—</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else-if="!cargandoLista" class="empty">
        <icon name="swap" :size="34" />
        <h4>Aún no hay traspasos registrados</h4>
        <p>Use el formulario superior para enviar stock de una sucursal a otra.</p>
      </div>
      <div v-else class="empty"><icon name="clock" :size="28" /><p>Cargando traspasos…</p></div>
    </section>

    <!-- Confirmación de recibir / cancelar -->
    <Modal v-if="confirmar.abierto && confirmar.traspaso" tamano="modal-sm" titulo="" :bloqueado="confirmar.procesando" @cerrar="confirmar.abierto = false">
      <div class="modal-center">
        <div class="modal-icon" :class="confirmar.accion === 'recibir' ? 'ok' : 'danger'">
          <icon :name="confirmar.accion === 'recibir' ? 'check' : 'x'" :size="24" />
        </div>
        <h3 style="font-size: 17px; font-weight: 700">{{ confirmar.accion === 'recibir' ? '¿Confirmar recepción?' : '¿Cancelar el traspaso?' }}</h3>
        <p class="muted" style="margin-top: 6px; font-size: 13px">
          Traspaso <b>{{ codigoTraspaso(confirmar.traspaso) }}</b> · {{ confirmar.traspaso.cantidad }} unidad(es) de
          <b>{{ confirmar.traspaso.producto_codigo }}</b>.
          <template v-if="confirmar.accion === 'recibir'">El stock ingresará a <b>{{ confirmar.traspaso.destino }}</b>.</template>
          <template v-else>El stock será devuelto a <b>{{ confirmar.traspaso.origen }}</b> y el traspaso quedará cancelado.</template>
        </p>
      </div>
      <template #footer>
        <button class="btn btn-outline" type="button" :disabled="confirmar.procesando" @click="confirmar.abierto = false">Volver</button>
        <button class="btn" :class="confirmar.accion === 'recibir' ? 'btn-primary' : 'btn-danger-solid'" type="button" :disabled="confirmar.procesando" @click="ejecutarConfirmacion">
          {{ confirmar.procesando ? 'Procesando…' : (confirmar.accion === 'recibir' ? 'Sí, recibir' : 'Sí, cancelar traspaso') }}
        </button>
      </template>
    </Modal>
  </div>
  `,
};
