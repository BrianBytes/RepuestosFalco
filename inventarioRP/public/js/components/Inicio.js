import { computed, onMounted, ref } from 'vue';
import { api } from '../api.js';
import { store, navegar } from '../store.js';
import { ESTADO_CLASE, ESTADO_LABEL, fechaHora, money } from '../format.js';
import Icon from './Icon.js';

export default {
  name: 'Inicio',
  components: { Icon },
  setup() {
    const datos = ref(null);
    const cargando = ref(true);
    const error = ref('');

    const saludo = computed(() => {
      const h = new Date().getHours();
      if (h < 12) return 'Buenos días';
      if (h < 19) return 'Buenas tardes';
      return 'Buenas noches';
    });

    async function cargar() {
      cargando.value = true;
      error.value = '';
      try {
        datos.value = await api('/dashboard');
      } catch (e) {
        error.value = e.message;
      } finally {
        cargando.value = false;
      }
    }

    onMounted(cargar);

    return { store, datos, cargando, error, saludo, navegar, fechaHora, money, ESTADO_CLASE, ESTADO_LABEL, cargar };
  },
  template: `
  <div>
    <div class="welcome">
      <div>
        <h2>{{ saludo }}, {{ store.usuario.nombre }}</h2>
        <p>Este es el resumen operativo de la sucursal <b>{{ store.usuario.sucursal_nombre }}</b> al día de hoy.</p>
      </div>
      <div class="head-actions">
        <button class="btn btn-outline" type="button" @click="navegar('/traspasos')"><icon name="swap" :size="16" /> Registrar traspaso</button>
        <button class="btn btn-gold" type="button" @click="navegar('/ventas/nueva')"><icon name="cart" :size="16" /> Nueva venta</button>
      </div>
    </div>

    <div class="alert alert-error" v-if="error" style="margin-bottom: 18px">
      <icon name="alert" :size="16" /><span>{{ error }}</span>
      <button class="btn btn-sm btn-outline" style="margin-left: auto" @click="cargar">Reintentar</button>
    </div>

    <template v-if="datos">
      <div class="stats">
        <div class="stat">
          <div class="stat-icon tint-navy"><icon name="chart" :size="22" /></div>
          <div style="min-width: 0">
            <div class="stat-label">Ventas de hoy</div>
            <div class="stat-value">{{ money(datos.ventasHoy.monto) }}</div>
            <div class="stat-sub">{{ datos.ventasHoy.cantidad }} operación(es) en {{ store.usuario.sucursal_nombre }}</div>
          </div>
        </div>
        <div class="stat">
          <div class="stat-icon tint-blue"><icon name="box" :size="22" /></div>
          <div style="min-width: 0">
            <div class="stat-label">Productos activos</div>
            <div class="stat-value">{{ datos.conteos.productos }}</div>
            <div class="stat-sub">{{ datos.stockBajo.length }} con stock bajo en su sucursal</div>
          </div>
        </div>
        <div class="stat">
          <div class="stat-icon tint-gold"><icon name="users" :size="22" /></div>
          <div style="min-width: 0">
            <div class="stat-label">Clientes registrados</div>
            <div class="stat-value">{{ datos.conteos.clientes }}</div>
            <div class="stat-sub">{{ datos.conteos.proveedores }} proveedores activos</div>
          </div>
        </div>
        <div class="stat">
          <div class="stat-icon tint-green"><icon name="swap" :size="22" /></div>
          <div style="min-width: 0">
            <div class="stat-label">Traspasos en tránsito</div>
            <div class="stat-value">{{ datos.conteos.traspasos_transito }}</div>
            <div class="stat-sub">{{ datos.conteos.preventas_pendientes }} preventa(s) por cobrar</div>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <section class="card">
          <div class="card-head">
            <div>
              <div class="card-title">Stock bajo en {{ store.usuario.sucursal_nombre }}</div>
              <div class="card-sub">Productos con menos de 5 unidades disponibles. Se recomienda reponer o solicitar un traspaso.</div>
            </div>
            <button class="btn btn-sm btn-outline" type="button" @click="navegar('/productos/consultas')"><icon name="search" :size="14" /> Consultar stock</button>
          </div>
          <div class="table-wrap" v-if="datos.stockBajo.length">
            <table class="table compact">
              <thead>
                <tr><th>Código</th><th>Producto</th><th>Familia</th><th class="num">Stock</th></tr>
              </thead>
              <tbody>
                <tr v-for="p in datos.stockBajo" :key="p.id">
                  <td class="mono strong">{{ p.codigo }}</td>
                  <td>{{ p.descripcion }}</td>
                  <td><span class="badge badge-neutral">{{ p.familia }}</span></td>
                  <td class="num">
                    <span class="badge" :class="p.cantidad === 0 ? 'badge-danger' : 'badge-warn'">{{ p.cantidad }} unid.</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div v-else class="empty">
            <icon name="check" :size="30" />
            <h4>Inventario saludable</h4>
            <p>No hay productos con stock bajo en su sucursal.</p>
          </div>
        </section>

        <section class="card">
          <div class="card-head">
            <div>
              <div class="card-title">Últimas ventas de la sucursal</div>
              <div class="card-sub">Movimientos más recientes registrados en {{ store.usuario.sucursal_nombre }}.</div>
            </div>
            <button class="btn btn-sm btn-outline" type="button" @click="navegar('/documentos/ventas')"><icon name="receipt" :size="14" /> Ver historial</button>
          </div>
          <div class="table-wrap" v-if="datos.ultimasVentas.length">
            <table class="table compact">
              <thead>
                <tr><th>N°</th><th>Fecha</th><th>Cliente</th><th class="num">Total</th><th>Estado</th></tr>
              </thead>
              <tbody>
                <tr v-for="v in datos.ultimasVentas" :key="v.id">
                  <td class="mono strong">{{ v.numero }}</td>
                  <td class="nowrap">{{ fechaHora(v.creado_en) }}</td>
                  <td>{{ v.cliente }}</td>
                  <td class="num strong">{{ money(v.total) }}</td>
                  <td><span class="badge" :class="ESTADO_CLASE[v.estado]">{{ ESTADO_LABEL[v.estado] }}</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div v-else class="empty">
            <icon name="receipt" :size="30" />
            <h4>Aún no hay ventas registradas</h4>
            <p>Registre la primera venta del día desde el botón "Nueva venta".</p>
            <button class="btn btn-primary btn-sm" type="button" @click="navegar('/ventas/nueva')"><icon name="plus" :size="14" /> Nueva venta</button>
          </div>
        </section>
      </div>
    </template>

    <div v-else-if="cargando" class="card"><div class="empty"><icon name="clock" :size="30" /><p>Cargando resumen operativo…</p></div></div>
  </div>
  `,
};
