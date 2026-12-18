import { computed, onMounted, ref, watch } from 'vue';
import { api } from '../api.js';
import { store } from '../store.js';
import { money } from '../format.js';
import Icon from './Icon.js';

export default {
  name: 'Sucursales',
  components: { Icon },
  setup() {
    // Solo se muestran las sucursales distintas a la del usuario autenticado
    const otras = computed(() => store.sucursales.filter((s) => s.id !== store.usuario.sucursal_id));
    const seleccionada = ref(null);
    const productos = ref([]);
    const cargando = ref(false);
    const error = ref('');
    const q = ref('');
    let timer = null;

    async function cargar() {
      if (!seleccionada.value) return;
      cargando.value = true;
      error.value = '';
      try {
        const data = await api(`/sucursales/${seleccionada.value.id}/productos?q=${encodeURIComponent(q.value.trim())}`);
        productos.value = data.productos;
      } catch (e) {
        error.value = e.message;
      } finally {
        cargando.value = false;
      }
    }

    function seleccionar(suc) {
      seleccionada.value = suc;
      q.value = '';
      productos.value = [];
      cargar();
    }

    watch(q, () => {
      clearTimeout(timer);
      timer = setTimeout(cargar, 260);
    });

    onMounted(() => {
      if (otras.value.length) seleccionar(otras.value[0]);
    });

    return { store, otras, seleccionada, productos, cargando, error, q, seleccionar, money };
  },
  template: `
  <div>
    <div class="page-head">
      <div>
        <h2>Sucursales asociadas</h2>
        <p>Seleccione otra sucursal para consultar la disponibilidad de sus productos por código o descripción. Su sucursal asignada no aparece en la lista.</p>
      </div>
    </div>

    <div class="alert alert-info" style="margin-bottom: 18px">
      <icon name="info" :size="16" />
      <span>
        Su sucursal asignada es <b>{{ store.usuario.sucursal_nombre }}</b>; por eso no se muestra aquí. Esta consulta es solo de lectura: el stock se modifica desde <b>Productos › Consultas de producto</b> o mediante traspasos.
      </span>
    </div>

    <section class="card">
      <div class="card-head">
        <div>
          <div class="card-title">Seleccione la sucursal a consultar</div>
          <div class="card-sub">Solo se listan las sucursales asociadas disponibles.</div>
        </div>
      </div>
      <div class="card-body">
        <div class="branch-cards">
          <button v-for="s in otras" :key="s.id" type="button" class="branch-card" :class="{ active: seleccionada && seleccionada.id === s.id }" @click="seleccionar(s)">
            <span class="branch-icon"><icon name="building" :size="20" /></span>
            <span style="min-width: 0; text-align: left">
              <strong>{{ s.nombre }}</strong>
              <small>{{ s.direccion || 'Sucursal asociada' }}</small>
              <small v-if="s.telefono">Tel. {{ s.telefono }}</small>
            </span>
            <span class="branch-check" v-if="seleccionada && seleccionada.id === s.id"><icon name="check" :size="19" /></span>
          </button>
        </div>
        <div v-if="!otras.length" class="empty">
          <icon name="building" :size="30" />
          <p>No hay otras sucursales configuradas para consultar.</p>
        </div>
      </div>
    </section>

    <section class="card" v-if="seleccionada">
      <div class="card-head">
        <div>
          <div class="card-title">Productos disponibles en {{ seleccionada.nombre }}</div>
          <div class="card-sub">Stock y descripción actualizados de la sucursal seleccionada.</div>
        </div>
        <div class="search-wrap">
          <icon name="search" :size="16" />
          <input class="input" type="search" v-model="q" placeholder="Buscar por código o descripción…" />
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
              <th>Descripción del producto</th>
              <th>Familia</th>
              <th class="num">Precio</th>
              <th class="num">Stock disponible</th>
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
              <td class="num">
                <span class="badge badge-lg" :class="p.cantidad === 0 ? 'badge-danger' : p.cantidad < 5 ? 'badge-warn' : 'badge-ok'">{{ p.cantidad }} unid.</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else-if="!cargando" class="empty">
        <icon name="box" :size="32" />
        <h4>{{ q ? 'No se encontraron productos' : 'Esta sucursal no tiene productos activos' }}</h4>
        <p>{{ q ? 'Verifique el código ingresado o pruebe con parte de la descripción.' : 'Registre productos desde el módulo correspondiente.' }}</p>
      </div>
      <div v-else class="empty"><icon name="clock" :size="28" /><p>Cargando productos de {{ seleccionada.nombre }}…</p></div>
    </section>
  </div>
  `,
};
