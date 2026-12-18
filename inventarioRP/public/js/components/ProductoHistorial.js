import { onMounted, ref } from 'vue';
import { api } from '../api.js';
import { store, navegar } from '../store.js';
import { claseStock, fechaHora, money, TIPO_MOV_CLASE, TIPO_MOV_LABEL } from '../format.js';
import Icon from './Icon.js';

export default {
  name: 'ProductoHistorial',
  components: { Icon },
  setup() {
    const q = ref('');
    const resultados = ref([]);
    const mostrandoResultados = ref(false);
    const buscando = ref(false);
    const errorBusqueda = ref('');

    const producto = ref(null);
    const movimientos = ref([]);
    const cargandoHistorial = ref(false);
    const errorHistorial = ref('');

    async function seleccionar(p) {
      mostrandoResultados.value = false;
      producto.value = p;
      movimientos.value = [];
      cargandoHistorial.value = true;
      errorHistorial.value = '';
      try {
        const data = await api(`/productos/${p.id}/historial`);
        producto.value = data.producto;
        movimientos.value = data.movimientos;
      } catch (e) {
        errorHistorial.value = e.message;
      } finally {
        cargandoHistorial.value = false;
      }
    }

    async function buscar() {
      const texto = q.value.trim();
      if (!texto) {
        errorBusqueda.value = 'Ingrese un código o parte de la descripción del producto.';
        return;
      }
      errorBusqueda.value = '';
      buscando.value = true;
      try {
        const data = await api('/productos?q=' + encodeURIComponent(texto));
        resultados.value = data;
        const exacto = data.find((p) => p.codigo.toLowerCase() === texto.toLowerCase());
        if (exacto) {
          await seleccionar(exacto);
        } else if (data.length === 1) {
          await seleccionar(data[0]);
        } else {
          mostrandoResultados.value = true;
          if (!data.length) errorBusqueda.value = `No se encontró ningún producto para "${texto}".`;
        }
      } catch (e) {
        errorBusqueda.value = e.message;
      } finally {
        buscando.value = false;
      }
    }

    function limpiar() {
      q.value = '';
      resultados.value = [];
      mostrandoResultados.value = false;
      producto.value = null;
      movimientos.value = [];
      errorBusqueda.value = '';
      errorHistorial.value = '';
    }

    onMounted(() => {});

    return {
      store, q, resultados, mostrandoResultados, buscando, errorBusqueda,
      producto, movimientos, cargandoHistorial, errorHistorial,
      buscar, seleccionar, limpiar, navegar,
      fechaHora, money, claseStock, TIPO_MOV_CLASE, TIPO_MOV_LABEL,
    };
  },
  template: `
  <div>
    <div class="page-head">
      <div>
        <h2>Búsqueda individual de producto</h2>
        <p>Consulte el historial completo de un producto: fechas de venta, traspasos, ajustes, cuánto stock había en cada momento y cuánto hay actualmente.</p>
      </div>
      <div class="head-actions">
        <button class="btn btn-outline" type="button" @click="navegar('/productos/consultas')"><icon name="search" :size="16" /> Consultas de producto</button>
      </div>
    </div>

    <section class="card">
      <div class="card-body">
        <form class="toolbar" @submit.prevent="buscar">
          <div class="search-wrap" style="max-width: none">
            <icon name="search" :size="16" />
            <input class="input" type="search" v-model="q" placeholder="Ingrese el código del producto (Ej. DIS-001) o parte de su descripción…" />
          </div>
          <button class="btn btn-primary" type="submit" :disabled="buscando">
            <icon name="search" :size="16" /> {{ buscando ? 'Buscando…' : 'Buscar producto' }}
          </button>
          <button class="btn btn-ghost" type="button" v-if="producto || mostrandoResultados" @click="limpiar">Limpiar</button>
        </form>
        <div class="alert alert-error" v-if="errorBusqueda" style="margin-top: 12px">
          <icon name="alert" :size="16" /><span>{{ errorBusqueda }}</span>
        </div>
      </div>
    </section>

    <!-- Resultados múltiples para elegir -->
    <section class="card" v-if="mostrandoResultados && resultados.length > 1">
      <div class="card-head">
        <div>
          <div class="card-title">Seleccione el producto</div>
          <div class="card-sub">Se encontraron {{ resultados.length }} coincidencias. Elija el producto cuyo historial desea consultar.</div>
        </div>
      </div>
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr><th>Código</th><th>Descripción</th><th>Familia</th><th class="num">Precio</th><th class="num">Stock total</th><th class="num">Acción</th></tr>
          </thead>
          <tbody>
            <tr v-for="p in resultados" :key="p.id">
              <td class="mono strong">{{ p.codigo }}</td>
              <td>{{ p.descripcion }}</td>
              <td><span class="badge badge-neutral">{{ p.familia }}</span></td>
              <td class="num">{{ money(p.precio) }}</td>
              <td class="num strong">{{ p.stock.reduce((a, s) => a + Number(s.cantidad), 0) }} unid.</td>
              <td>
                <div class="actions">
                  <button class="btn btn-sm btn-primary" type="button" @click="seleccionar(p)"><icon name="history" :size="14" /> Ver historial</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <div class="alert alert-error" v-if="errorHistorial" style="margin-top: 18px">
      <icon name="alert" :size="16" /><span>{{ errorHistorial }}</span>
    </div>

    <template v-if="producto">
      <section class="card" style="margin-top: 18px">
        <div class="card-body">
          <div class="product-hero">
            <div style="min-width: 0">
              <span class="badge badge-navy mono" style="letter-spacing: 0.06em">{{ producto.codigo }}</span>
              <h3>{{ producto.descripcion }}</h3>
              <div class="hero-meta">
                <span>Familia: <b>{{ producto.familia }}</b></span>
                <span v-if="producto.grupo">Grupo: <b>{{ producto.grupo }}</b></span>
                <span>Precio actual: <b>{{ money(producto.precio) }}</b></span>
              </div>
            </div>
            <div class="hero-stock">
              <div class="mini-label" style="margin-bottom: 0">Stock actual por sucursal</div>
              <div class="hs-row" v-for="s in producto.stock" :key="s.sucursal_id" :class="claseStock(s.cantidad)">
                <span><icon name="building" :size="14" style="vertical-align: -2px; margin-right: 5px" />{{ s.sucursal }}</span>
                <b>{{ s.cantidad }} <small style="font-weight: 600; font-size: 11px">unid.</small></b>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="card">
        <div class="card-head">
          <div>
            <div class="card-title">Historial de movimientos</div>
            <div class="card-sub">Ventas, preventas, traspasos, ajustes y anulaciones que afectaron el stock de este producto, del más reciente al más antiguo.</div>
          </div>
          <span class="badge badge-neutral badge-lg">{{ movimientos.length }} movimiento(s)</span>
        </div>

        <div class="table-wrap" v-if="movimientos.length">
          <table class="table">
            <thead>
              <tr>
                <th>Fecha y hora</th>
                <th>Tipo</th>
                <th>Sucursal</th>
                <th class="num">Movimiento</th>
                <th class="num">Stock antes</th>
                <th class="num">Stock después</th>
                <th>Detalle</th>
                <th>Usuario</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="m in movimientos" :key="m.id">
                <td class="nowrap">{{ fechaHora(m.fecha) }}</td>
                <td><span class="badge" :class="TIPO_MOV_CLASE[m.tipo] || 'badge-neutral'">{{ TIPO_MOV_LABEL[m.tipo] || m.tipo }}</span></td>
                <td class="nowrap">{{ m.sucursal }}</td>
                <td class="num strong" :class="m.cantidad > 0 ? 'text-ok' : 'text-danger'">{{ m.cantidad > 0 ? '+' : '' }}{{ m.cantidad }}</td>
                <td class="num">{{ m.stock_antes }}</td>
                <td class="num strong">{{ m.stock_despues }}</td>
                <td>{{ m.referencia || '—' }}</td>
                <td class="nowrap">{{ m.usuario || 'Sistema' }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div v-else-if="cargandoHistorial" class="empty"><icon name="clock" :size="28" /><p>Cargando historial…</p></div>
        <div v-else class="empty">
          <icon name="history" :size="32" />
          <h4>Sin movimientos registrados</h4>
          <p>Este producto todavía no tiene ventas, traspasos, ajustes ni stock inicial. Su stock actual es {{ producto.stock.reduce((a, s) => a + Number(s.cantidad), 0) }} unidad(es).</p>
        </div>
      </section>
    </template>

    <div class="card" v-else-if="!mostrandoResultados" style="margin-top: 18px">
      <div class="empty" style="padding: 46px 22px">
        <icon name="history" :size="36" />
        <h4>Consulta el historial de un producto</h4>
        <p>Escriba el código (por ejemplo <b>DIS-001</b>) o parte de la descripción y presione "Buscar producto". Verá las fechas de venta y el stock que había en ese entonces frente al stock actual.</p>
      </div>
    </div>
  </div>
  `,
};
