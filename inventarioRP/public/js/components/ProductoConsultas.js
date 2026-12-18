import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue';
import { api } from '../api.js';
import { store, navegar } from '../store.js';
import { claseStock, money, siglas, stockDe } from '../format.js';
import Icon from './Icon.js';
import Modal from './Modal.js';

export default {
  name: 'ProductoConsultas',
  components: { Icon, Modal },
  setup() {
    const LIMITE_PRODUCTOS = 40;
    const productos = ref([]);
    const cargando = ref(true);
    const cargandoMas = ref(false);
    const totalProductos = ref(0);
    const paginaActual = ref(0);
    const error = ref('');
    const q = ref('');
    let timer = null;
    let generacionCarga = 0;

    const ajuste = reactive({
      abierto: false,
      producto: null,
      sucursal_id: null,
      nueva_cantidad: 0,
      motivo: '',
    });
    const guardando = ref(false);
    const errorAjuste = ref('');

    async function cargar({ append = false } = {}) {
      if (
        append &&
        (cargando.value ||
          cargandoMas.value ||
          productos.value.length >= totalProductos.value)
      ) {
        return;
      }

      const generacion = append ? generacionCarga : ++generacionCarga;
      const pagina = append ? paginaActual.value + 1 : 1;

      if (append) {
        cargandoMas.value = true;
      } else {
        cargando.value = true;
        cargandoMas.value = false;
        productos.value = [];
        paginaActual.value = 0;
        totalProductos.value = 0;
        error.value = '';
      }

      try {
        const params = new URLSearchParams();
        params.set('pagina', String(pagina));
        params.set('limite', String(LIMITE_PRODUCTOS));
        if (q.value.trim()) params.set('q', q.value.trim());

        const data = await api('/productos/catalogo?' + params.toString());
        if (generacion !== generacionCarga) return;

        productos.value = append ? productos.value.concat(data.items || []) : data.items || [];
        paginaActual.value = data.pagina;
        totalProductos.value = data.total;
      } catch (e) {
        if (generacion === generacionCarga) error.value = e.message;
      } finally {
        if (generacion === generacionCarga) {
          cargando.value = false;
          cargandoMas.value = false;
        }
      }
    }

    function programarCarga() {
      clearTimeout(timer);
      timer = setTimeout(() => cargar(), 280);
    }

    watch(q, programarCarga);

    function alDesplazarPagina() {
      if (
        cargando.value ||
        cargandoMas.value ||
        productos.value.length >= totalProductos.value
      ) {
        return;
      }
      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 220) {
        cargar({ append: true });
      }
    }

    function abrirAjuste(p) {
      ajuste.producto = p;
      ajuste.abierto = true;
      ajuste.sucursal_id = store.usuario.sucursal_id;
      ajuste.nueva_cantidad = stockDe(p, store.usuario.sucursal_id);
      ajuste.motivo = '';
      errorAjuste.value = '';
    }

    const stockActual = computed(() =>
      ajuste.producto ? stockDe(ajuste.producto, ajuste.sucursal_id) : 0
    );
    const diferencia = computed(() => Number(ajuste.nueva_cantidad || 0) - stockActual.value);
    const textoDiferencia = computed(() => {
      const d = diferencia.value;
      if (!Number.isFinite(d) || d === 0) return 'Sin cambios respecto al stock actual.';
      return d > 0 ? `Ingreso de +${d} unidad(es) por ajuste.` : `Salida de ${Math.abs(d)} unidad(es) por ajuste.`;
    });

    watch(
      () => ajuste.sucursal_id,
      (id) => {
        if (ajuste.abierto && ajuste.producto) {
          ajuste.nueva_cantidad = stockDe(ajuste.producto, id);
          errorAjuste.value = '';
        }
      }
    );

    async function guardarAjuste() {
      errorAjuste.value = '';
      const cantidad = Number(ajuste.nueva_cantidad);
      if (!Number.isInteger(cantidad) || cantidad < 0) {
        errorAjuste.value = 'Ingrese una cantidad entera mayor o igual a 0.';
        return;
      }
      if (cantidad === stockActual.value) {
        errorAjuste.value = 'El stock ya tiene esa cantidad. Modifique el valor para realizar el ajuste.';
        return;
      }
      guardando.value = true;
      try {
        const actualizado = await api(`/productos/${ajuste.producto.id}/ajuste`, {
          method: 'POST',
          body: { sucursal_id: ajuste.sucursal_id, nueva_cantidad: cantidad, motivo: ajuste.motivo },
        });
        const indice = productos.value.findIndex((p) => p.id === actualizado.id);
        if (indice >= 0) productos.value[indice] = actualizado;
        store.toast(`Stock de ${ajuste.producto.codigo} actualizado a ${cantidad} unidad(es).`);
        ajuste.abierto = false;
      } catch (e) {
        errorAjuste.value = e.message;
      } finally {
        guardando.value = false;
      }
    }

    onMounted(() => {
      cargar();
      window.addEventListener('scroll', alDesplazarPagina, { passive: true });
    });

    onBeforeUnmount(() => {
      clearTimeout(timer);
      window.removeEventListener('scroll', alDesplazarPagina);
    });

    return {
      store, productos, cargando, totalProductos, error, q,
      ajuste, guardando, errorAjuste, stockActual, diferencia, textoDiferencia,
      abrirAjuste, guardarAjuste,
      money, siglas, stockDe, claseStock, navegar,
    };
  },
  template: `
  <div>
    <div class="page-head">
      <div>
        <h2>Consultas de producto</h2>
        <p>Busque un producto por código o descripción, consulte su stock en las tres sucursales y realice ajustes manuales cuando sea necesario.</p>
      </div>
      <div class="head-actions">
        <button class="btn btn-outline" type="button" @click="navegar('/productos/individual')"><icon name="history" :size="16" /> Ver historial individual</button>
      </div>
    </div>

    <section class="card">
      <div class="card-head">
        <div class="search-wrap">
          <icon name="search" :size="16" />
          <input class="input" type="search" v-model="q" placeholder="Buscar por código (Ej. DIS-001) o descripción…" />
        </div>
        <div class="toolbar">
          <span class="badge badge-neutral badge-lg">{{ totalProductos }} producto(s)</span>
          <button class="btn btn-sm btn-outline" type="button" @click="cargar" title="Actualizar listado"><icon name="refresh" :size="14" /> Actualizar</button>
        </div>
      </div>

      <div class="alert alert-error" v-if="error" style="margin: 14px 20px">
        <icon name="alert" :size="16" /><span>{{ error }}</span>
      </div>

      <div class="table-wrap" v-if="productos.length">
        <table class="table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Descripción</th>
              <th>Familia</th>
              <th class="num">Precio</th>
              <th>Stock por sucursal</th>
              <th class="num">Acción</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in productos" :key="p.id">
              <td class="mono strong nowrap">{{ p.codigo }}</td>
              <td>
                <div class="cell-main">{{ p.descripcion }}</div>
                <div class="cell-sub" v-if="p.grupo">{{ p.grupo }}</div>
              </td>
              <td><span class="badge badge-neutral">{{ p.familia }}</span></td>
              <td class="num">{{ money(p.precio) }}</td>
              <td>
                <div class="stock-inline">
                  <span v-for="s in p.stock" :key="s.sucursal_id" class="stock-chip" :class="claseStock(s.cantidad, s.sucursal_id === store.usuario.sucursal_id)" :title="s.sucursal">
                    {{ siglas(s.sucursal) }} <b>{{ s.cantidad }}</b>
                  </span>
                </div>
              </td>
              <td>
                <div class="actions">
                  <button class="btn btn-sm btn-outline" type="button" @click="abrirAjuste(p)"><icon name="edit" :size="14" /> Ajustar stock</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else-if="!cargando" class="empty">
        <icon name="box" :size="32" />
        <h4>No se encontraron productos</h4>
        <p>No hay coincidencias para "{{ q }}". Verifique el código o pruebe con otra descripción.</p>
      </div>
      <div v-else class="empty"><icon name="clock" :size="28" /><p>Cargando productos…</p></div>
    </section>

    <!-- Ajuste de stock -->
    <Modal v-if="ajuste.abierto && ajuste.producto" titulo="Ajustar stock" :subtitulo="ajuste.producto.codigo + ' · ' + ajuste.producto.descripcion" :bloqueado="guardando" @cerrar="ajuste.abierto = false">
      <div class="alert alert-error form-error" v-if="errorAjuste" style="margin-bottom: 14px">
        <icon name="alert" :size="16" /><span>{{ errorAjuste }}</span>
      </div>

      <div class="mini-label">Stock actual por sucursal</div>
      <div class="stock-inline" style="margin-bottom: 16px">
        <span v-for="s in ajuste.producto.stock" :key="s.sucursal_id" class="stock-chip" :class="claseStock(s.cantidad, s.sucursal_id === ajuste.sucursal_id)">
          {{ s.sucursal }} <b>{{ s.cantidad }}</b>
        </span>
      </div>

      <div class="form-grid cols-2">
        <div class="field">
          <label>Sucursal a ajustar <span class="req">*</span></label>
          <select class="select" v-model="ajuste.sucursal_id" :disabled="guardando">
            <option v-for="s in store.sucursales" :key="s.id" :value="s.id">{{ s.nombre }} ({{ stockDe(ajuste.producto, s.id) }} unid.)</option>
          </select>
        </div>
        <div class="field">
          <label>Nuevo stock <span class="req">*</span></label>
          <input class="input" type="number" min="0" step="1" v-model.number="ajuste.nueva_cantidad" :disabled="guardando" />
          <span class="hint">Cantidad final que debe quedar en la sucursal.</span>
        </div>
        <div class="field span-2">
          <label>Motivo del ajuste</label>
          <input class="input" type="text" maxlength="160" v-model="ajuste.motivo" placeholder="Ej. Conteo físico, producto dañado, corrección de carga…" :disabled="guardando" />
        </div>
      </div>

      <div class="alert" :class="diferencia === 0 ? 'alert-info' : 'alert-warn'" style="margin-top: 14px">
        <icon name="info" :size="16" />
        <span>Stock actual en la sucursal: <b>{{ stockActual }}</b> · Nuevo stock: <b>{{ Number(ajuste.nueva_cantidad) || 0 }}</b>.<br />{{ textoDiferencia }}</span>
      </div>

      <template #footer>
        <button class="btn btn-outline" type="button" :disabled="guardando" @click="ajuste.abierto = false">Cancelar</button>
        <button class="btn btn-primary" type="button" :disabled="guardando" @click="guardarAjuste">
          <icon name="check" :size="16" /> {{ guardando ? 'Aplicando…' : 'Aplicar ajuste' }}
        </button>
      </template>
    </Modal>
  </div>
  `,
};
