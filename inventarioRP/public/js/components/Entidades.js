import { computed, onMounted, reactive, ref } from 'vue';
import { api } from '../api.js';
import { store } from '../store.js';
import { coincide, money, num, TIPO_ENTIDAD_CLASE } from '../format.js';
import Icon from './Icon.js';
import Modal from './Modal.js';

// Pantalla compartida para Clientes y Proveedores (mismos campos, distinto endpoint)
export default {
  name: 'Entidades',
  components: { Icon, Modal },
  props: {
    tipo: { type: String, default: 'cliente' }, // 'cliente' | 'proveedor'
  },
  setup(props) {
    const esCliente = computed(() => props.tipo === 'cliente');
    const recurso = computed(() => (esCliente.value ? '/clientes' : '/proveedores'));
    const colTipo = computed(() => (esCliente.value ? 'tipo_cliente' : 'tipo_proveedor'));
    const colNombre = computed(() => (esCliente.value ? 'nombre' : 'nombre_proveedor'));
    const titulo = computed(() => (esCliente.value ? 'Clientes' : 'Proveedores'));
    const singular = computed(() => (esCliente.value ? 'cliente' : 'proveedor'));
    const etiquetaTipo = computed(() => (esCliente.value ? 'Tipo de cliente' : 'Tipo de proveedor'));
    const etiquetaNombre = computed(() => (esCliente.value ? 'Nombre del cliente' : 'Nombre del proveedor'));

    const lista = ref([]);
    const cargando = ref(true);
    const errorCarga = ref('');
    const busqueda = ref('');

    const modalAbierto = ref(false);
    const editando = ref(null);
    const guardando = ref(false);
    const errorForm = ref('');
    const form = reactive({
      tipo_cliente: 'CLIENTE',
      tipo_proveedor: 'CLIENTE',
      tipo_documento: 'CI',
      nro_documento: '',
      nombre: '',
      nombre_proveedor: '',
      nombre_tienda: '',
      telefono: '',
      limite_credito: 0,
    });

    const eliminarObj = ref(null);
    const eliminando = ref(false);

    const filtrados = computed(() => {
      const q = busqueda.value.trim();
      if (!q) return lista.value;
      return lista.value.filter(
        (i) =>
          coincide(i[colNombre.value], q) ||
          coincide(i.nro_documento, q) ||
          coincide(i.nombre_tienda, q) ||
          coincide(i.telefono, q)
      );
    });

    async function cargar() {
      cargando.value = true;
      errorCarga.value = '';
      try {
        lista.value = await api(recurso.value);
      } catch (e) {
        errorCarga.value = e.message;
      } finally {
        cargando.value = false;
      }
    }

    function abrirNuevo() {
      editando.value = null;
      Object.assign(form, {
        tipo_cliente: 'CLIENTE',
        tipo_proveedor: 'CLIENTE',
        tipo_documento: 'CI',
        nro_documento: '',
        nombre: '',
        nombre_proveedor: '',
        nombre_tienda: '',
        telefono: '',
        limite_credito: 0,
      });
      errorForm.value = '';
      modalAbierto.value = true;
    }

    function abrirEditar(item) {
      editando.value = item;
      Object.assign(form, {
        tipo_cliente: item.tipo_cliente || 'CLIENTE',
        tipo_proveedor: item.tipo_proveedor || 'CLIENTE',
        tipo_documento: item.tipo_documento || 'CI',
        nro_documento: item.nro_documento || '',
        nombre: item.nombre || '',
        nombre_proveedor: item.nombre_proveedor || '',
        nombre_tienda: item.nombre_tienda || '',
        telefono: item.telefono || '',
        limite_credito: Number(item.limite_credito) || 0,
      });
      errorForm.value = '';
      modalAbierto.value = true;
    }

    async function guardar() {
      errorForm.value = '';
      const nombreVal = String(form[colNombre.value] || '').trim();
      if (!nombreVal) {
        errorForm.value = `${etiquetaNombre.value} es obligatorio.`;
        return;
      }
      if (!String(form.nro_documento || '').trim()) {
        errorForm.value = 'El N° de documento es obligatorio.';
        return;
      }
      const limite = Number(form.limite_credito);
      if (!Number.isFinite(limite) || limite < 0) {
        errorForm.value = 'El límite de crédito debe ser un número mayor o igual a 0.';
        return;
      }

      const body = {
        [colTipo.value]: form[colTipo.value],
        tipo_documento: form.tipo_documento,
        nro_documento: String(form.nro_documento).trim(),
        [colNombre.value]: nombreVal,
        nombre_tienda: form.nombre_tienda,
        telefono: form.telefono,
        limite_credito: limite,
      };

      guardando.value = true;
      try {
        if (editando.value) {
          await api(`${recurso.value}/${editando.value.id}`, { method: 'PUT', body });
          store.toast(`${titulo.value.slice(0, -1)} actualizado correctamente.`);
        } else {
          await api(recurso.value, { method: 'POST', body });
          store.toast(`${titulo.value.slice(0, -1)} registrado correctamente.`);
        }
        modalAbierto.value = false;
        await cargar();
      } catch (e) {
        errorForm.value = e.message;
      } finally {
        guardando.value = false;
      }
    }

    async function confirmarEliminar() {
      if (!eliminarObj.value) return;
      eliminando.value = true;
      try {
        await api(`${recurso.value}/${eliminarObj.value.id}`, { method: 'DELETE' });
        store.toast(`${titulo.value.slice(0, -1)} eliminado del listado.`);
        eliminarObj.value = null;
        await cargar();
      } catch (e) {
        store.toast(e.message, 'error');
      } finally {
        eliminando.value = false;
      }
    }

    onMounted(cargar);

    return {
      esCliente, titulo, singular, etiquetaTipo, etiquetaNombre, colTipo, colNombre,
      lista, cargando, errorCarga, busqueda, filtrados,
      modalAbierto, editando, guardando, errorForm, form,
      eliminarObj, eliminando,
      cargar, abrirNuevo, abrirEditar, guardar, confirmarEliminar,
      money, num, TIPO_ENTIDAD_CLASE,
    };
  },
  template: `
  <div>
    <div class="page-head">
      <div>
        <h2>{{ titulo }}</h2>
        <p v-if="esCliente">Administre tiendas, clientes y talleres: datos de contacto, documento (NIT o CI) y límite de crédito.</p>
        <p v-else>Administre los proveedores de la empresa con los mismos datos que un cliente: tipo, documento, contacto y límite de crédito.</p>
      </div>
      <div class="head-actions">
        <button class="btn btn-primary" type="button" @click="abrirNuevo">
          <icon name="plus" :size="16" /> Nuevo {{ singular }}
        </button>
      </div>
    </div>

    <div class="card">
      <div class="card-head">
        <div class="search-wrap">
          <icon name="search" :size="16" />
          <input class="input" type="search" v-model="busqueda" :placeholder="'Buscar ' + singular + ' por nombre, documento, tienda o teléfono…'" />
        </div>
        <span class="badge badge-neutral badge-lg">{{ filtrados.length }} de {{ lista.length }} registros</span>
      </div>

      <div class="alert alert-error" v-if="errorCarga" style="margin: 14px 20px">
        <icon name="alert" :size="16" /><span>{{ errorCarga }}</span>
      </div>

      <div class="table-wrap" v-if="filtrados.length">
        <table class="table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Tipo</th>
              <th>Documento</th>
              <th>Tienda / taller</th>
              <th>Teléfono</th>
              <th class="num">Límite de crédito</th>
              <th class="num">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in filtrados" :key="item.id">
              <td class="cell-main">{{ item[colNombre] }}</td>
              <td><span class="badge" :class="TIPO_ENTIDAD_CLASE[item[colTipo]]">{{ item[colTipo] }}</span></td>
              <td class="nowrap"><span class="mono">{{ item.tipo_documento }}</span> {{ item.nro_documento }}</td>
              <td>{{ item.nombre_tienda || '—' }}</td>
              <td class="nowrap">{{ item.telefono || '—' }}</td>
              <td class="num">{{ money(item.limite_credito) }}</td>
              <td>
                <div class="actions">
                  <button class="btn btn-sm btn-outline" type="button" @click="abrirEditar(item)"><icon name="edit" :size="14" /> Editar</button>
                  <button class="icon-btn danger" type="button" title="Eliminar" aria-label="Eliminar" @click="eliminarObj = item"><icon name="trash" :size="16" /></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else-if="!cargando" class="empty">
        <icon name="users" :size="34" />
        <h4>{{ busqueda ? 'Sin resultados para la búsqueda' : 'Aún no hay ' + titulo.toLowerCase() + ' registrados' }}</h4>
        <p>{{ busqueda ? 'Pruebe con otro término o limpie el buscador.' : 'Registre el primer ' + singular + ' con el botón superior.' }}</p>
        <button v-if="!busqueda" class="btn btn-primary btn-sm" type="button" @click="abrirNuevo"><icon name="plus" :size="14" /> Nuevo {{ singular }}</button>
      </div>
    </div>

    <!-- Formulario de alta / edición -->
    <Modal v-if="modalAbierto" :titulo="(editando ? 'Editar ' : 'Nuevo ') + singular" :subtitulo="'Complete los datos ' + (esCliente ? 'del cliente.' : 'del proveedor.')" :bloqueado="guardando" @cerrar="modalAbierto = false">
      <form @submit.prevent="guardar" autocomplete="off">
        <div class="alert alert-error form-error" v-if="errorForm" style="margin-bottom: 14px">
          <icon name="alert" :size="16" /><span>{{ errorForm }}</span>
        </div>
        <div class="form-grid cols-2">
          <div class="field">
            <label>{{ etiquetaTipo }} <span class="req">*</span></label>
            <select class="select" v-model="form[colTipo]">
              <option value="TIENDA">Tienda</option>
              <option value="CLIENTE">Cliente</option>
              <option value="TALLER">Taller</option>
            </select>
          </div>
          <div class="field">
            <label>Tipo de documento <span class="req">*</span></label>
            <select class="select" v-model="form.tipo_documento">
              <option value="NIT">NIT</option>
              <option value="CI">CI</option>
            </select>
          </div>
          <div class="field">
            <label>N° de documento <span class="req">*</span></label>
            <input class="input" v-model="form.nro_documento" type="text" maxlength="30" placeholder="Ej. 1020304050" />
          </div>
          <div class="field">
            <label>{{ etiquetaNombre }} <span class="req">*</span></label>
            <input class="input" v-model="form[colNombre]" type="text" maxlength="150" :placeholder="esCliente ? 'Ej. Juan Pérez' : 'Ej. Importadora Diesel S.R.L.'" />
          </div>
          <div class="field">
            <label>Nombre de tienda o taller</label>
            <input class="input" v-model="form.nombre_tienda" type="text" maxlength="150" placeholder="Opcional" />
          </div>
          <div class="field">
            <label>N° de teléfono</label>
            <input class="input" v-model="form.telefono" type="tel" maxlength="30" placeholder="Ej. 71234567" />
          </div>
          <div class="field">
            <label>Límite de crédito (Bs)</label>
            <input class="input" v-model.number="form.limite_credito" type="number" min="0" step="0.01" placeholder="0.00" />
            <span class="hint">Monto máximo de crédito que se puede otorgar. Use 0 si no aplica.</span>
          </div>
        </div>
        <button type="submit" style="display: none"></button>
      </form>
      <template #footer>
        <button class="btn btn-outline" type="button" :disabled="guardando" @click="modalAbierto = false">Cancelar</button>
        <button class="btn btn-primary" type="button" :disabled="guardando" @click="guardar">
          <icon name="check" :size="16" /> {{ guardando ? 'Guardando…' : (editando ? 'Guardar cambios' : 'Registrar ' + singular) }}
        </button>
      </template>
    </Modal>

    <!-- Confirmación de eliminación -->
    <Modal v-if="eliminarObj" tamano="modal-sm" titulo="" :bloqueado="eliminando" @cerrar="eliminarObj = null">
      <div class="modal-center">
        <div class="modal-icon danger"><icon name="trash" :size="24" /></div>
        <h3 style="font-size: 17px; font-weight: 700">¿Eliminar {{ singular }}?</h3>
        <p class="muted" style="margin-top: 6px; font-size: 13px">
          Se quitará del listado a <b>{{ eliminarObj[colNombre] }}</b>. Los documentos históricos que lo mencionan se conservarán.
        </p>
      </div>
      <template #footer>
        <button class="btn btn-outline" type="button" :disabled="eliminando" @click="eliminarObj = null">Cancelar</button>
        <button class="btn btn-danger-solid" type="button" :disabled="eliminando" @click="confirmarEliminar">
          <icon name="trash" :size="15" /> {{ eliminando ? 'Eliminando…' : 'Sí, eliminar' }}
        </button>
      </template>
    </Modal>
  </div>
  `,
};
