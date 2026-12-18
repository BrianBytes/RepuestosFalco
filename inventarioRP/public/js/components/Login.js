import { ref } from 'vue';
import { api } from '../api.js';
import { store, navegar } from '../store.js';
import Icon from './Icon.js';

export default {
  name: 'Login',
  components: { Icon },
  setup() {
    const usuario = ref('');
    const password = ref('');
    const error = ref('');
    const cargando = ref(false);

    async function entrar() {
      error.value = '';
      if (!usuario.value.trim() || !password.value) {
        error.value = 'Ingrese su usuario y contraseña.';
        return;
      }
      cargando.value = true;
      try {
        const data = await api('/auth/login', {
          method: 'POST',
          body: { usuario: usuario.value.trim(), password: password.value },
        });
        store.setSesion(data.token, data.usuario);
        await store.cargarCatalogos();
        navegar('/inicio');
      } catch (e) {
        error.value = e.message;
      } finally {
        cargando.value = false;
      }
    }

    return { usuario, password, error, cargando, entrar };
  },
  template: `
  <div class="login-page">
    <section class="login-brand">
      <div class="login-brand-top">
        <div class="brand-mark brand-mark-lg">RF</div>
        <div>
          <h1>RepuestosFAlco</h1>
          <div class="brand-sub">Inventario y Gestión Comercial</div>
        </div>
      </div>

      <div class="login-hero">
        <div class="eyebrow">Sistema integral de gestión</div>
        <h2>Control total de su inventario en las tres sucursales.</h2>
        <p>Una plataforma diseñada para tiendas, talleres y distribuidores de repuestos: stock en tiempo real, ventas, preventas, cotizaciones y traspasos con impresión térmica de 80&nbsp;mm.</p>
        <ul class="login-features">
          <li class="login-feature">
            <span class="tick"><icon name="building" :size="14" /></span>
            <div>Stock independiente por sucursal<small>La Paz · Santa Cruz · El Alto</small></div>
          </li>
          <li class="login-feature">
            <span class="tick"><icon name="receipt" :size="14" /></span>
            <div>Ventas, preventas y cotizaciones<small>Pagos combinados, descuentos y ticket de 80 mm</small></div>
          </li>
          <li class="login-feature">
            <span class="tick"><icon name="bot" :size="14" /></span>
            <div>Asistente con inteligencia artificial local<small>Privacidad total: los datos no salen de su empresa</small></div>
          </li>
        </ul>
      </div>

      <div class="login-brand-foot">
        <span>© {{ new Date().getFullYear() }} RepuestosFAlco</span>
        <span>La Paz · Santa Cruz · El Alto</span>
      </div>
    </section>

    <section class="login-side">
      <form class="login-card" @submit.prevent="entrar" autocomplete="off">
        <div class="form-badge"><icon name="box" :size="24" /></div>
        <h2>Iniciar sesión</h2>
        <p class="lead">Acceda con las credenciales asignadas a su sucursal para comenzar a operar.</p>

        <div class="alert alert-error form-error" v-if="error" style="margin-bottom: 14px">
          <icon name="alert" :size="16" /><span>{{ error }}</span>
        </div>

        <div class="field">
          <label for="login-usuario">Usuario</label>
          <input id="login-usuario" class="input" v-model="usuario" type="text" placeholder="Ej. vendedor.lp" autocomplete="username" autofocus />
        </div>
        <div class="field">
          <label for="login-password">Contraseña</label>
          <input id="login-password" class="input" v-model="password" type="password" placeholder="Ingrese su contraseña" autocomplete="current-password" />
        </div>

        <button class="btn btn-primary btn-block" type="submit" :disabled="cargando">
          <icon v-if="!cargando" name="logout" :size="17" />
          <icon v-else name="clock" :size="17" />
          {{ cargando ? 'Verificando credenciales…' : 'Ingresar al sistema' }}
        </button>

        <div class="login-demo">
          <b>Acceso de demostración:</b> usuario <code>admin</code> · contraseña <code>falco123</code><br />
          También puede ingresar con <code>vendedor.lp</code>, <code>vendedor.sc</code> o <code>vendedor.ea</code>.
        </div>
        <div class="login-branches">
          <span>LA PAZ</span><span>SANTA CRUZ</span><span>EL ALTO</span>
        </div>
      </form>
    </section>
  </div>
  `,
};
