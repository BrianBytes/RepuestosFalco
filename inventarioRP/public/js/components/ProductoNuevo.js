import { onMounted, reactive, ref } from 'vue';
import { api } from '../api.js';
import { store, navegar } from '../store.js';
import Icon from './Icon.js';

export default {
  name: 'ProductoNuevo',
  components: { Icon },
  setup() {
    const form = reactive({ codigo: '', descripcion: '', familia_id: '', grupo: '', precio: '' });
    const stock = reactive({});
    const grupos = ref([]);
    const guardando = ref(false);
    const error = ref('');

    async function cargarGrupos() {
      try {
        const productos = await api('/productos');
        grupos.value = [...new Set(productos.map((p) => p.grupo).filter(Boolean))].sort((a, b) => a.localeCompare(b));
      } catch {
        grupos.value = [];
      }
    }

    function limpiar() {
      form.codigo = '';
      form.descripcion = '';
      form.familia_id = '';
      form.grupo = '';
      form.precio = '';
      for (const s of store.sucursales) stock[s.id] = 0;
      error.value = '';
    }

    async function guardar() {
      error.value = '';
      if (!form.codigo.trim()) return (error.value = 'El código de producto es obligatorio.');
      if (!form.descripcion.trim()) return (error.value = 'La descripción del producto es obligatoria.');
      if (!form.familia_id) return (error.value = 'Seleccione una familia de producto.');
      const precio = Number(form.precio);
      if (!Number.isFinite(precio) || precio < 0 || form.precio === '') {
        return (error.value = 'Ingrese un precio válido (mayor o igual a 0).');
      }
      const stockInicial = {};
      for (const s of store.sucursales) {
        const valor = Number(stock[s.id] || 0);
        if (!Number.isInteger(valor) || valor < 0) {
          return (error.value = `El stock inicial de ${s.nombre} debe ser un número entero mayor o igual a 0.`);
        }
        stockInicial[s.id] = valor;
      }

      guardando.value = true;
      try {
        const creado = await api('/productos', {
          method: 'POST',
          body: {
            codigo: form.codigo.trim(),
            descripcion: form.descripcion.trim(),
            familia_id: Number(form.familia_id),
            grupo: form.grupo.trim(),
            precio,
            stock_inicial: stockInicial,
          },
        });
        store.toast(`Producto ${creado.codigo} registrado correctamente.`);
        limpiar();
        await cargarGrupos();
      } catch (e) {
        error.value = e.message;
      } finally {
        guardando.value = false;
      }
    }

    onMounted(() => {
      for (const s of store.sucursales) stock[s.id] = 0;
      cargarGrupos();
    });

    return { store, form, stock, grupos, guardando, error, guardar, limpiar, navegar };
  },
  template: `
  <div>
    <div class="page-head">
      <div>
        <h2>Nuevo producto</h2>
        <p>Registre un producto con su código, descripción, familia y precio. Puede cargar de una vez el stock inicial en cada sucursal.</p>
      </div>
      <div class="head-actions">
        <button class="btn btn-outline" type="button" @click="navegar('/productos/consultas')"><icon name="search" :size="16" /> Ir a consultas</button>
      </div>
    </div>

    <div class="form-layout">
      <form class="card" @submit.prevent="guardar" autocomplete="off">
        <div class="card-head">
          <div>
            <div class="card-title">Información del producto</div>
            <div class="card-sub">Los campos marcados con asterisco son obligatorios.</div>
          </div>
        </div>
        <div class="card-body">
          <div class="alert alert-error form-error" v-if="error" style="margin-bottom: 14px">
            <icon name="alert" :size="16" /><span>{{ error }}</span>
          </div>

          <div class="form-section-title">Identificación</div>
          <div class="form-grid cols-2" style="margin-top: 8px">
            <div class="field">
              <label>Código de producto <span class="req">*</span></label>
              <input class="input mono" v-model="form.codigo" type="text" maxlength="40" placeholder="Ej. DIS-005" style="text-transform: uppercase" />
              <span class="hint">Debe ser único. Se guarda en mayúsculas.</span>
            </div>
            <div class="field">
              <label>Familia <span class="req">*</span></label>
              <select class="select" v-model="form.familia_id">
                <option value="">Seleccione una familia…</option>
                <option v-for="f in store.familias" :key="f.id" :value="f.id">{{ f.nombre }}</option>
              </select>
            </div>
            <div class="field span-2">
              <label>Descripción del producto <span class="req">*</span></label>
              <input class="input" v-model="form.descripcion" type="text" maxlength="200" placeholder="Ej. Disco de freno delantero ventilado 280 mm" />
            </div>
            <div class="field">
              <label>Grupo o medida</label>
              <input class="input" v-model="form.grupo" type="text" maxlength="60" list="falco-grupos" placeholder="Ej. Frenos, Embrague, Suspensión" />
              <datalist id="falco-grupos">
                <option v-for="g in grupos" :key="g" :value="g"></option>
              </datalist>
              <span class="hint">Se usa en el segundo cuadro de búsqueda de ventas.</span>
            </div>
            <div class="field">
              <label>Precio de venta (Bs) <span class="req">*</span></label>
              <input class="input" v-model="form.precio" type="number" min="0" step="0.01" placeholder="0.00" />
              <span class="hint">Precio final de venta al público.</span>
            </div>
          </div>

          <div class="form-section-title" style="margin-top: 22px">Stock inicial por sucursal</div>
          <div class="form-grid" style="margin-top: 6px">
            <div class="stock-inicial-row" v-for="s in store.sucursales" :key="s.id">
              <div>
                <div class="suc-name">{{ s.nombre }}</div>
                <div class="suc-addr">{{ s.direccion || 'Sucursal' }}</div>
              </div>
              <input class="input" type="number" min="0" step="1" v-model.number="stock[s.id]" :aria-label="'Stock inicial en ' + s.nombre" />
            </div>
          </div>
          <p class="hint" style="margin-top: 8px">Las unidades ingresadas quedan registradas como "Stock inicial" en el historial del producto. Puede dejarlas en 0 y ajustarlas después.</p>
        </div>
        <div class="card-foot">
          <button class="btn btn-ghost" type="button" :disabled="guardando" @click="limpiar">Limpiar formulario</button>
          <button class="btn btn-primary" type="submit" :disabled="guardando">
            <icon name="check" :size="16" /> {{ guardando ? 'Registrando…' : 'Guardar producto' }}
          </button>
        </div>
      </form>

      <aside class="card">
        <div class="card-head">
          <div class="card-title">Familias disponibles</div>
        </div>
        <div class="card-body">
          <div class="family-list" style="margin-top: 0">
            <span v-for="f in store.familias" :key="f.id">{{ f.nombre }}</span>
          </div>
          <div class="divider-label">Buenas prácticas</div>
          <ul class="info-list">
            <li><icon name="check" :size="16" /><span><b>Código único:</b> use el formato FAMILIA-NNN (por ejemplo DIS-005, PRE-005) para facilitar la búsqueda.</span></li>
            <li><icon name="check" :size="16" /><span><b>Descripción clara:</b> incluya medida o posición (delantero, trasero, 215 mm) para distinguir productos similares.</span></li>
            <li><icon name="check" :size="16" /><span><b>Stock independiente:</b> cada sucursal maneja su propio stock; los traspasos y ventas lo actualizan automáticamente.</span></li>
            <li><icon name="check" :size="16" /><span><b>Ajustes posteriores:</b> cualquier corrección de stock se realiza en <b>Consultas de producto</b> y queda registrada en el historial.</span></li>
          </ul>
        </div>
      </aside>
    </div>
  </div>
  `,
};
