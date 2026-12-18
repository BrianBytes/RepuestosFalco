import { createApp, computed, onMounted, onUnmounted } from 'vue';
import { store, rutaActual } from './store.js';
import Login from './components/Login.js';
import Layout from './components/Layout.js';
import Inicio from './components/Inicio.js';
import Entidades from './components/Entidades.js';
import Sucursales from './components/Sucursales.js';
import ProductoNuevo from './components/ProductoNuevo.js';
import ProductoConsultas from './components/ProductoConsultas.js';
import ProductoHistorial from './components/ProductoHistorial.js';
import Traspasos from './components/Traspasos.js';
import Ventas from './components/Ventas.js';
import Documentos from './components/Documentos.js';
import AsistenteIA from './components/AsistenteIA.js';

// Mapa de rutas (hash) -> componente y propiedades
const rutas = {
  '/inicio': { componente: Inicio },
  '/clientes': { componente: Entidades, props: { tipo: 'cliente' } },
  '/proveedores': { componente: Entidades, props: { tipo: 'proveedor' } },
  '/sucursales': { componente: Sucursales },
  '/productos/nuevo': { componente: ProductoNuevo },
  '/productos/consultas': { componente: ProductoConsultas },
  '/productos/individual': { componente: ProductoHistorial },
  '/traspasos': { componente: Traspasos },
  '/ventas/nueva': { componente: Ventas, props: { modo: 'venta' } },
  '/ventas/preventa': { componente: Ventas, props: { modo: 'preventa' } },
  '/ventas/cotizacion': { componente: Ventas, props: { modo: 'cotizacion' } },
  '/documentos/ventas': { componente: Documentos, props: { tipo: 'ventas' } },
  '/documentos/preventas': { componente: Documentos, props: { tipo: 'preventas' } },
  '/documentos/cotizaciones': { componente: Documentos, props: { tipo: 'cotizaciones' } },
};

const App = {
  components: { Login, Layout, AsistenteIA },
  setup() {
    const vista = computed(() => rutas[store.ruta] || rutas['/inicio']);

    function sincronizarRuta() {
      const r = rutaActual();
      store.ruta = rutas[r] ? r : '/inicio';
    }

    onMounted(() => {
      sincronizarRuta();
      window.addEventListener('hashchange', sincronizarRuta);
      if (store.usuario && !store.sucursales.length) {
        store.cargarCatalogos().catch(() => {});
      }
    });
    onUnmounted(() => window.removeEventListener('hashchange', sincronizarRuta));

    return { store, vista };
  },
  template: `
    <template v-if="store.usuario">
      <Layout>
        <component :is="vista.componente" :key="store.ruta" v-bind="vista.props || {}" />
      </Layout>
      <AsistenteIA />
    </template>
    <Login v-else />
  `,
};

const app = createApp(App);
app.config.errorHandler = (err, _vm, info) => {
  console.error('[RepuestosFAlco] Error en la interfaz:', info, err);
};
app.mount('#app');
