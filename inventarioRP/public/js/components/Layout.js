import { computed, onMounted, ref, watch } from 'vue';
import { store, navegar } from '../store.js';
import { hoyLargo, iniciales } from '../format.js';
import Icon from './Icon.js';

// Mapa de rutas: titulo y ubicacion para el encabezado
export const RUTAS = {
  '/inicio': { titulo: 'Panel principal', grupo: 'Inicio' },
  '/clientes': { titulo: 'Clientes', grupo: 'Mantenimiento' },
  '/proveedores': { titulo: 'Proveedores', grupo: 'Mantenimiento' },
  '/sucursales': { titulo: 'Sucursales asociadas', grupo: 'Mantenimiento' },
  '/productos/nuevo': { titulo: 'Nuevo producto', grupo: 'Mantenimiento · Productos' },
  '/productos/consultas': { titulo: 'Consultas de producto', grupo: 'Mantenimiento · Productos' },
  '/productos/individual': { titulo: 'Búsqueda individual', grupo: 'Mantenimiento · Productos' },
  '/traspasos': { titulo: 'Traspasos entre sucursales', grupo: 'Mantenimiento' },
  '/ventas/nueva': { titulo: 'Nueva venta', grupo: 'Procesos · Ventas' },
  '/ventas/preventa': { titulo: 'Preventa', grupo: 'Procesos · Ventas' },
  '/ventas/cotizacion': { titulo: 'Cotización', grupo: 'Procesos · Ventas' },
  '/documentos/ventas': { titulo: 'Historial de ventas', grupo: 'Procesos' },
  '/documentos/preventas': { titulo: 'Historial de preventas', grupo: 'Procesos' },
  '/documentos/cotizaciones': { titulo: 'Historial de cotizaciones', grupo: 'Procesos' },
};

export default {
  name: 'Layout',
  components: { Icon },
  setup() {
    const productosAbierto = ref(store.ruta.startsWith('/productos'));
    const ventasAbierto = ref(false);

    const meta = computed(() => RUTAS[store.ruta] || RUTAS['/inicio']);
    const productosActivo = computed(() => store.ruta.startsWith('/productos'));
    const fecha = hoyLargo();
    const inicialesUsuario = computed(() => iniciales(store.usuario?.nombre));

    watch(
      () => store.ruta,
      (r) => {
        if (r.startsWith('/productos')) productosAbierto.value = true;
        ventasAbierto.value = false;
      }
    );

    function ir(path) {
      ventasAbierto.value = false;
      navegar(path);
    }
    function toggleProductos() {
      productosAbierto.value = !productosAbierto.value;
    }
    function toggleVentas() {
      ventasAbierto.value = !ventasAbierto.value;
    }
    function salir() {
      store.cerrarSesion();
    }

    onMounted(() => {
      if (store.usuario && !store.sucursales.length) {
        store.cargarCatalogos().catch(() => {});
      }
    });

    return {
      store,
      meta,
      productosAbierto,
      productosActivo,
      ventasAbierto,
      fecha,
      inicialesUsuario,
      ir,
      toggleProductos,
      toggleVentas,
      salir,
    };
  },
  template: `
  <div class="shell">
    <div class="sidebar-overlay" v-if="store.sidebarAbierto" @click="store.sidebarAbierto = false"></div>

    <aside class="sidebar" :class="{ open: store.sidebarAbierto }">
      <div class="sidebar-brand">
        <div class="brand-mark">RF</div>
        <div class="brand-text">
          <div class="brand-name">Repuestos<span>FAlco</span></div>
          <div class="brand-sub">Inventario y Ventas</div>
        </div>
        <button class="icon-btn sidebar-close" type="button" aria-label="Cerrar menú" @click="store.sidebarAbierto = false">
          <icon name="x" :size="18" />
        </button>
      </div>

      <nav class="nav">
        <div class="nav-section">General</div>
        <button class="nav-item" :class="{ active: store.ruta === '/inicio' }" type="button" @click="ir('/inicio')">
          <icon name="home" :size="17" /> Panel principal
        </button>

        <div class="nav-section">Mantenimiento</div>
        <button class="nav-item" :class="{ active: store.ruta === '/clientes' }" type="button" @click="ir('/clientes')">
          <icon name="users" :size="17" /> Clientes
        </button>
        <button class="nav-item" :class="{ active: store.ruta === '/proveedores' }" type="button" @click="ir('/proveedores')">
          <icon name="truck" :size="17" /> Proveedores
        </button>
        <button class="nav-item" :class="{ active: store.ruta === '/sucursales' }" type="button" @click="ir('/sucursales')">
          <icon name="building" :size="17" /> Sucursales asociadas
        </button>

        <button class="nav-item" :class="{ open: productosAbierto, active: productosActivo }" type="button" @click="toggleProductos">
          <icon name="box" :size="17" /> Productos
          <icon class="chev" name="chevron-down" :size="15" />
        </button>
        <div class="nav-sub" v-show="productosAbierto">
          <div class="nav-subitem" :class="{ active: store.ruta === '/productos/nuevo' }" @click="ir('/productos/nuevo')">Nuevo producto</div>
          <div class="nav-subitem" :class="{ active: store.ruta === '/productos/consultas' }" @click="ir('/productos/consultas')">Consultas de producto</div>
          <div class="nav-subitem" :class="{ active: store.ruta === '/productos/individual' }" @click="ir('/productos/individual')">Búsqueda individual</div>
        </div>

        <button class="nav-item" :class="{ active: store.ruta === '/traspasos' }" type="button" @click="ir('/traspasos')">
          <icon name="swap" :size="17" /> Traspasos
        </button>

        <div class="nav-section">Procesos</div>
        <div class="nav-flyout-wrap" @mouseenter="ventasAbierto = true" @mouseleave="ventasAbierto = false">
          <button class="nav-item" :class="{ open: ventasAbierto, active: store.ruta.startsWith('/ventas/') }" type="button" @click="toggleVentas">
            <icon name="cart" :size="17" /> Ventas
            <icon class="chev" name="chevron-right" :size="15" />
          </button>
          <div class="nav-flyout" v-show="ventasAbierto">
            <div class="nav-flyout-title">Procesos · Ventas</div>
            <button class="nav-flyout-item" type="button" @click="ir('/ventas/nueva')">
              <span class="fly-icon gold"><icon name="cart" :size="17" /></span>
              <span><strong>Nueva venta</strong><small>Pago combinado, control de stock y ticket de 80 mm</small></span>
            </button>
            <button class="nav-flyout-item" type="button" @click="ir('/ventas/preventa')">
              <span class="fly-icon"><icon name="clock" :size="17" /></span>
              <span><strong>Preventa</strong><small>Reserva con adelanto y descuento de stock</small></span>
            </button>
            <button class="nav-flyout-item" type="button" @click="ir('/ventas/cotizacion')">
              <span class="fly-icon green"><icon name="file" :size="17" /></span>
              <span><strong>Cotización</strong><small>Presupuesto sin afectar el stock</small></span>
            </button>
          </div>
        </div>
        <button class="nav-item" :class="{ active: store.ruta.startsWith('/documentos/') }" type="button" @click="ir('/documentos/ventas')">
          <icon name="receipt" :size="17" /> Historial de documentos
        </button>
      </nav>

      <div class="sidebar-foot">
        <b>RepuestosFAlco · Sistema v1.0</b>
        La Paz · Santa Cruz · El Alto
      </div>
    </aside>

    <div class="content">
      <header class="topbar">
        <div class="topbar-left">
          <button class="icon-btn hamburger" type="button" aria-label="Abrir menú" @click="store.sidebarAbierto = true">
            <icon name="menu" :size="20" />
          </button>
          <div style="min-width: 0">
            <div class="page-title">{{ meta.titulo }}</div>
            <div class="breadcrumb"><b>RepuestosFAlco</b> &nbsp;/&nbsp; {{ meta.grupo }} &nbsp;/&nbsp; {{ meta.titulo }}</div>
          </div>
        </div>
        <div class="topbar-right">
          <span class="chip-sucursal"><icon name="pin" :size="13" /> {{ store.usuario.sucursal_nombre }}</span>
          <span class="topbar-date">{{ fecha }}</span>
          <div class="user-block">
            <div class="avatar">{{ inicialesUsuario }}</div>
            <div class="user-meta">
              <div class="user-name">{{ store.usuario.nombre }}</div>
              <div class="user-role">{{ store.usuario.rol === 'ADMIN' ? 'Administrador' : 'Vendedor' }} · {{ store.usuario.usuario }}</div>
            </div>
            <button class="icon-btn" type="button" title="Cerrar sesión" aria-label="Cerrar sesión" @click="salir">
              <icon name="logout" :size="18" />
            </button>
          </div>
        </div>
      </header>

      <main class="main"><slot /></main>
    </div>

    <teleport to="body">
      <div class="toasts" aria-live="polite">
        <div v-for="t in store.toasts" :key="t.id" class="toast" :class="{ error: t.tipo === 'error' }">
          <icon :name="t.tipo === 'error' ? 'alert' : 'check'" :size="16" />
          <span>{{ t.mensaje }}</span>
        </div>
      </div>
    </teleport>
  </div>
  `,
};
