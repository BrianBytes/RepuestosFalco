import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue';
import { api } from '../api.js';
import { store, navegar } from '../store.js';
import { claseStock, coincide, distribuirDescuento, money, round2, siglas, stockDe } from '../format.js';
import Icon from './Icon.js';
import Modal from './Modal.js';
import { imprimirTicket } from '../ticket.js';

const CONFIG = {
  venta: {
    tipo: 'VENTA',
    titulo: 'Nueva venta',
    subtitulo: 'Busque los productos, aplique el descuento sobre el total, elija la forma de pago y emita el ticket de 80 mm. La venta descuenta stock de su sucursal.',
    boton: 'Registrar venta',
    icono: 'cart',
    exito: '¡Venta registrada correctamente!',
    rutaHistorial: '/documentos/ventas',
  },
  preventa: {
    tipo: 'PREVENTA',
    titulo: 'Preventa',
    subtitulo: 'Reserve productos para un cliente con adelanto opcional. El descuento se aplica sobre el total y la preventa descuenta el stock de su sucursal hasta el cobro del saldo.',
    boton: 'Registrar preventa',
    icono: 'clock',
    exito: '¡Preventa registrada correctamente!',
    rutaHistorial: '/documentos/preventas',
  },
  cotizacion: {
    tipo: 'COTIZACION',
    titulo: 'Cotización',
    subtitulo: 'Elabore un presupuesto para su cliente sin afectar el stock ni exigir pago. El descuento se aplica sobre el total y podrá cobrarla más adelante desde el historial.',
    boton: 'Emitir cotización',
    icono: 'file',
    exito: '¡Cotización emitida correctamente!',
    rutaHistorial: '/documentos/cotizaciones',
  },
};

export default {
  name: 'Ventas',
  components: { Icon, Modal },
  props: {
    modo: { type: String, default: 'venta' }, // venta | preventa | cotizacion
  },
  setup(props) {
    const cfg = computed(() => CONFIG[props.modo] || CONFIG.venta);
    const tipo = computed(() => cfg.value.tipo);
    const controlaStock = computed(() => tipo.value !== 'COTIZACION');
    const conPagos = computed(() => tipo.value !== 'COTIZACION');
    const esVenta = computed(() => tipo.value === 'VENTA');
    const esPreventa = computed(() => tipo.value === 'PREVENTA');
    const etiquetaComprobante = computed(() =>
      tipo.value === 'COTIZACION' ? 'cotización' : tipo.value === 'PREVENTA' ? 'preventa' : 'venta'
    );

    // ---------- Catalogo de productos (paginado desde el servidor) ----------
    const LIMITE_PRODUCTOS = 40;
    const productos = ref([]);
    const cargandoProductos = ref(true);
    const cargandoMas = ref(false);
    const grupos = ref([]);
    const totalCoincidencias = ref(0);
    const totalActivos = ref(0);
    const paginaActual = ref(0);
    const resultadosRef = ref(null);
    const busquedaTipo = ref('codigo');
    const filtros = reactive({ familia_id: '', grupo: '', descripcion: '', codigo: '' });

    let generacionCarga = 0;
    let temporizadorFiltros = null;

    function parametrosCatalogo(pagina) {
      const params = new URLSearchParams();
      params.set('pagina', String(pagina));
      params.set('limite', String(LIMITE_PRODUCTOS));
      if (filtros.familia_id) params.set('familia_id', String(filtros.familia_id));
      if (filtros.grupo) params.set('grupo', filtros.grupo);
      if (filtros.descripcion.trim()) params.set('descripcion', filtros.descripcion.trim());
      if (filtros.codigo.trim()) params.set('codigo', filtros.codigo.trim());
      return params;
    }

    async function cargarProductos({ append = false } = {}) {
      if (
        append &&
        (cargandoProductos.value ||
          cargandoMas.value ||
          productos.value.length >= totalCoincidencias.value)
      ) {
        return;
      }

      const generacion = append ? generacionCarga : ++generacionCarga;
      const pagina = append ? paginaActual.value + 1 : 1;

      if (append) {
        cargandoMas.value = true;
      } else {
        cargandoProductos.value = true;
        cargandoMas.value = false;
        productos.value = [];
        paginaActual.value = 0;
        totalCoincidencias.value = 0;
      }

      try {
        const params = parametrosCatalogo(pagina);
        const data = await api('/productos/catalogo?' + params.toString());
        if (generacion !== generacionCarga) return;

        productos.value = append ? productos.value.concat(data.items || []) : data.items || [];
        paginaActual.value = data.pagina;
        totalCoincidencias.value = data.total;
        totalActivos.value = data.totalActivos;
        grupos.value = data.grupos || [];
      } catch (e) {
        if (generacion === generacionCarga) store.toast(e.message, 'error');
      } finally {
        if (generacion === generacionCarga) {
          cargandoProductos.value = false;
          cargandoMas.value = false;
        }
      }
    }

    watch(grupos, (lista) => {
      if (filtros.grupo && !lista.includes(filtros.grupo)) filtros.grupo = '';
    });

    watch(
      [() => filtros.familia_id, () => filtros.grupo, () => filtros.descripcion, () => filtros.codigo],
      () => {
        clearTimeout(temporizadorFiltros);
        temporizadorFiltros = setTimeout(() => cargarProductos(), 240);
      }
    );

    onBeforeUnmount(() => clearTimeout(temporizadorFiltros));

    const productosVisibles = computed(() => productos.value);

    function alDesplazarResultados(ev) {
      const el = ev?.target;
      if (!el) return;
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 90) {
        cargarProductos({ append: true });
      }
    }

    function stockSucursal(p) {
      return stockDe(p, store.usuario.sucursal_id);
    }

    // ---------- Cliente ----------
    const cliente = ref(null);
    const clientesModal = ref(false);
    const clientes = ref([]);
    const clienteQ = ref('');
    const cargandoClientes = ref(false);
    const mostrarNuevoCliente = ref(false);
    const guardandoCliente = ref(false);
    const errorCliente = ref('');
    const nuevoCliente = reactive({
      tipo_cliente: 'CLIENTE',
      tipo_documento: 'CI',
      nro_documento: '',
      nombre: '',
      nombre_tienda: '',
      telefono: '',
      limite_credito: 0,
    });

    const clientesFiltrados = computed(() => {
      const q = clienteQ.value.trim();
      if (!q) return clientes.value;
      return clientes.value.filter(
        (c) => coincide(c.nombre, q) || coincide(c.nro_documento, q) || coincide(c.nombre_tienda, q)
      );
    });

    async function abrirClientes() {
      clientesModal.value = true;
      clienteQ.value = '';
      mostrarNuevoCliente.value = false;
      errorCliente.value = '';
      cargandoClientes.value = true;
      try {
        clientes.value = await api('/clientes');
      } catch (e) {
        errorCliente.value = e.message;
      } finally {
        cargandoClientes.value = false;
      }
    }

    function elegirCliente(c) {
      cliente.value = c;
      clientesModal.value = false;
    }

    function nuevoClienteRapido() {
      Object.assign(nuevoCliente, {
        tipo_cliente: 'CLIENTE',
        tipo_documento: 'CI',
        nro_documento: '',
        nombre: '',
        nombre_tienda: '',
        telefono: '',
        limite_credito: 0,
      });
      errorCliente.value = '';
      mostrarNuevoCliente.value = true;
    }

    async function guardarNuevoCliente() {
      errorCliente.value = '';
      if (!nuevoCliente.nombre.trim()) return (errorCliente.value = 'Ingrese el nombre del cliente.');
      if (!nuevoCliente.nro_documento.trim()) return (errorCliente.value = 'Ingrese el N° de documento (NIT o CI).');
      guardandoCliente.value = true;
      try {
        const creado = await api('/clientes', {
          method: 'POST',
          body: {
            tipo_cliente: nuevoCliente.tipo_cliente,
            tipo_documento: nuevoCliente.tipo_documento,
            nro_documento: nuevoCliente.nro_documento.trim(),
            nombre: nuevoCliente.nombre.trim(),
            nombre_tienda: nuevoCliente.nombre_tienda,
            telefono: nuevoCliente.telefono,
            limite_credito: Number(nuevoCliente.limite_credito) || 0,
          },
        });
        clientes.value.unshift(creado);
        cliente.value = creado;
        clientesModal.value = false;
        store.toast(`Cliente ${creado.nombre} registrado y seleccionado.`);
      } catch (e) {
        errorCliente.value = e.message;
      } finally {
        guardandoCliente.value = false;
      }
    }

    // ---------- Carrito / detalle ----------
    const carrito = ref([]);
    const observaciones = ref('');

    function agregarProducto(p) {
      const stock = stockSucursal(p);
      if (controlaStock.value && stock <= 0) {
        store.toast(`Sin stock de ${p.codigo} en ${store.usuario.sucursal_nombre}.`, 'error');
        return;
      }
      const existente = carrito.value.find((i) => i.producto_id === p.id);
      if (existente) {
        if (controlaStock.value && existente.cantidad >= existente.stockMax) {
          store.toast(`Solo hay ${existente.stockMax} unidad(es) de ${p.codigo} en ${store.usuario.sucursal_nombre}.`, 'error');
          return;
        }
        existente.cantidad += 1;
        return;
      }
      carrito.value.push({
        producto_id: p.id,
        codigo: p.codigo,
        descripcion: p.descripcion,
        precio_unitario: round2(Number(p.precio)),
        cantidad: 1,
        stockMax: stock,
      });
    }

    function setCantidad(item, ev) {
      let n = parseInt(ev.target.value, 10);
      if (!Number.isInteger(n) || n < 1) n = 1;
      if (controlaStock.value && n > item.stockMax) {
        n = item.stockMax;
        store.toast(`Stock máximo disponible de ${item.codigo}: ${item.stockMax} unidad(es).`, 'error');
      }
      item.cantidad = n;
      ev.target.value = n;
    }

    function setPrecio(item, ev) {
      let p = round2(Number(ev.target.value));
      if (!Number.isFinite(p) || p < 0) p = 0;
      item.precio_unitario = p;
      ev.target.value = p;
    }

    function quitarItem(index) {
      carrito.value.splice(index, 1);
    }

    // ---------- Descuento unico sobre el total ----------
    // Solo existe un descuento a nivel de documento (en % o en Bs). Se reparte
    // automaticamente entre todos los productos y cada linea muestra el
    // descuento y el precio final que le corresponden.
    const descuentoMonto = ref(0);
    const descuentoPct = ref(0);
    const descuentoBase = ref('monto'); // 'monto' = se fija en Bs | 'pct' = se fija en %

    const subtotalBase = computed(() => {
      const cents = carrito.value.reduce(
        (a, i) => a + Math.round(i.precio_unitario * 100) * i.cantidad,
        0
      );
      return cents / 100;
    });

    function sincronizarDescuento() {
      const sub = subtotalBase.value;
      if (sub <= 0) {
        descuentoMonto.value = 0;
        descuentoPct.value = 0;
        descuentoBase.value = 'monto';
        return;
      }
      if (descuentoBase.value === 'pct') {
        const pct = Math.min(100, Math.max(0, Number(descuentoPct.value) || 0));
        descuentoPct.value = pct;
        descuentoMonto.value = round2((sub * pct) / 100);
      } else {
        const monto = Math.min(sub, Math.max(0, round2(Number(descuentoMonto.value) || 0)));
        descuentoMonto.value = monto;
        descuentoPct.value = round2((monto / sub) * 100);
      }
    }

    watch(subtotalBase, sincronizarDescuento);

    function setDescuentoMonto(ev) {
      let monto = round2(Number(ev.target.value));
      if (!Number.isFinite(monto) || monto < 0) monto = 0;
      if (monto > subtotalBase.value) {
        monto = subtotalBase.value;
        store.toast('El descuento no puede superar el subtotal.', 'error');
      }
      descuentoBase.value = 'monto';
      descuentoMonto.value = monto;
      descuentoPct.value = subtotalBase.value > 0 ? round2((monto / subtotalBase.value) * 100) : 0;
      ev.target.value = monto;
    }

    function setDescuentoPct(ev) {
      let pct = Number(ev.target.value);
      if (!Number.isFinite(pct) || pct < 0) pct = 0;
      if (pct > 100) {
        pct = 100;
        store.toast('El descuento máximo es 100 %.', 'error');
      }
      pct = round2(pct);
      descuentoBase.value = 'pct';
      descuentoPct.value = pct;
      descuentoMonto.value = round2((subtotalBase.value * pct) / 100);
      ev.target.value = pct;
    }

    function reiniciarDescuento() {
      descuentoMonto.value = 0;
      descuentoPct.value = 0;
      descuentoBase.value = 'monto';
    }

    const totales = computed(() => {
      const dist = distribuirDescuento(carrito.value, descuentoMonto.value);
      const lineas = new Map();
      carrito.value.forEach((item, idx) => lineas.set(item.producto_id, dist.lineas[idx]));
      const unidades = carrito.value.reduce((a, i) => a + i.cantidad, 0);
      return {
        subtotal: dist.subtotal,
        descuento: dist.descuento,
        total: dist.total,
        unidades,
        lineas,
      };
    });

    function lineaDe(item) {
      return (
        totales.value.lineas.get(item.producto_id) || {
          descuento_pct: 0,
          precio_final: item.precio_unitario,
          subtotal: round2(item.precio_unitario * item.cantidad),
        }
      );
    }

    const resumenCarrito = computed(() => {
      const conteo = new Map();
      for (const i of carrito.value) conteo.set(i.producto_id, i.cantidad);
      return conteo;
    });

    // ---------- Pagos ----------
    // Mientras haya una sola forma de pago, el monto se completa solo con el
    // total del documento: el usuario unicamente elige el metodo de pago.
    const pagos = ref([{ metodo: 'EFECTIVO', monto: 0 }]);
    const pagoAuto = ref(true);
    // En preventa se puede elegir "Crédito": no se registra adelanto y todo el
    // total queda como saldo pendiente para cobrarlo después desde el historial.
    const credito = ref(false);
    const sumPagos = computed(() => round2(pagos.value.reduce((a, p) => a + (Number(p.monto) || 0), 0)));
    const falta = computed(() => round2(totales.value.total - sumPagos.value));

    watch(
      () => totales.value.total,
      (total) => {
        if (pagoAuto.value && pagos.value.length === 1) {
          pagos.value[0].monto = total;
        }
      },
      { immediate: true }
    );

    function pagoEditado() {
      pagoAuto.value = false;
    }

    function setCredito(valor) {
      if (!esPreventa.value) return;
      credito.value = !!valor;
      if (credito.value) {
        pagoAuto.value = false;
        pagos.value = [];
      } else {
        pagoAuto.value = true;
        pagos.value = [{ metodo: 'EFECTIVO', monto: totales.value.total }];
      }
    }

    function agregarPago() {
      if (credito.value) return;
      pagoAuto.value = false;
      pagos.value.push({ metodo: 'EFECTIVO', monto: 0 });
    }
    function quitarPago(i) {
      if (pagos.value.length > 1) pagos.value.splice(i, 1);
      if (pagos.value.length === 1) {
        pagoAuto.value = true;
        pagos.value[0].monto = totales.value.total;
      }
    }
    function completarPago(i) {
      if (falta.value <= 0) return;
      pagoAuto.value = false;
      pagos.value[i].monto = round2((Number(pagos.value[i].monto) || 0) + falta.value);
    }

    const estadoPago = computed(() => {
      const total = totales.value.total;
      const pagado = sumPagos.value;
      if (esVenta.value) {
        if (pagado < total - 0.009) return { clase: 'warn', texto: `Falta por cubrir: ${money(total - pagado)}` };
        if (pagado > total + 0.009) return { clase: 'error', texto: `Los pagos exceden el total en ${money(pagado - total)}` };
        return { clase: 'ok', texto: 'Pago completo: el total está cubierto.' };
      }
      // Preventa a crédito: no hay adelanto y todo el total queda pendiente.
      if (credito.value) {
        return { clase: 'warn', texto: `Preventa a crédito: sin adelanto · Saldo pendiente: ${money(total)}` };
      }
      // Preventa con adelanto
      if (pagado > total + 0.009) return { clase: 'error', texto: `El adelanto excede el total en ${money(pagado - total)}` };
      const saldo = round2(total - pagado);
      if (saldo > 0.009) {
        return {
          clase: pagado > 0 ? 'ok' : 'warn',
          texto: pagado > 0 ? `Adelanto de ${money(pagado)} · Saldo pendiente: ${money(saldo)}` : `Sin adelanto · Saldo pendiente: ${money(total)}`,
        };
      }
      return { clase: 'ok', texto: 'Adelanto completo: la preventa no quedará con saldo pendiente.' };
    });

    // ---------- Guardado ----------
    const guardando = ref(false);
    const errorGuardar = ref('');
    const modalExito = ref(false);
    const docGuardado = ref(null);

    const puedeGuardar = computed(() => {
      if (guardando.value || !carrito.value.length) return false;
      if (esVenta.value) return Math.abs(sumPagos.value - totales.value.total) < 0.01;
      if (esPreventa.value) return sumPagos.value <= totales.value.total + 0.001;
      return true;
    });

    const textoBoton = computed(() => (guardando.value ? 'Procesando…' : cfg.value.boton));

    function limpiar() {
      carrito.value = [];
      cliente.value = null;
      observaciones.value = '';
      reiniciarDescuento();
      credito.value = false;
      pagoAuto.value = true;
      pagos.value = [{ metodo: 'EFECTIVO', monto: 0 }];
      errorGuardar.value = '';
      filtros.familia_id = '';
      filtros.grupo = '';
      filtros.descripcion = '';
      filtros.codigo = '';
    }

    async function guardar() {
      if (!puedeGuardar.value) return;
      errorGuardar.value = '';
      guardando.value = true;
      try {
        const doc = await api('/documentos', {
          method: 'POST',
          body: {
            tipo: tipo.value,
            cliente_id: cliente.value ? cliente.value.id : null,
            items: carrito.value.map((i) => ({
              producto_id: i.producto_id,
              cantidad: i.cantidad,
              precio_unitario: i.precio_unitario,
            })),
            descuento_total: totales.value.descuento,
            credito: esPreventa.value && credito.value,
            pagos: conPagos.value && !credito.value
              ? pagos.value
                  .filter((p) => Number(p.monto) > 0)
                  .map((p) => ({ metodo: p.metodo, monto: round2(Number(p.monto)) }))
              : [],
            observaciones: observaciones.value.trim(),
          },
        });
        docGuardado.value = doc;
        modalExito.value = true;
        limpiar();
        await cargarProductos();
      } catch (e) {
        errorGuardar.value = e.message;
        store.toast(e.message, 'error');
      } finally {
        guardando.value = false;
      }
    }

    function cerrarExito() {
      modalExito.value = false;
      docGuardado.value = null;
    }

    function imprimirDoc() {
      imprimirTicket(docGuardado.value);
    }

    function irHistorial() {
      const ruta = cfg.value.rutaHistorial;
      cerrarExito();
      navegar(ruta);
    }

    onMounted(() => cargarProductos());

    return {
      store, cfg, tipo, controlaStock, conPagos, esVenta, esPreventa, etiquetaComprobante,
      productos, cargandoProductos, cargandoMas, busquedaTipo, filtros, grupos,
      productosVisibles, totalCoincidencias, totalActivos, resultadosRef, alDesplazarResultados,
      stockSucursal, agregarProducto, resumenCarrito,
      cliente, clientesModal, clientes, clienteQ, cargandoClientes, clientesFiltrados,
      mostrarNuevoCliente, guardandoCliente, errorCliente, nuevoCliente,
      abrirClientes, elegirCliente, nuevoClienteRapido, guardarNuevoCliente,
      carrito, observaciones, limpiar, totales,
      setCantidad, setPrecio, quitarItem, lineaDe,
      descuentoMonto, descuentoPct, setDescuentoMonto, setDescuentoPct,
      pagos, pagoAuto, credito, setCredito, sumPagos, falta, pagoEditado, agregarPago, quitarPago, completarPago, estadoPago,
      guardando, errorGuardar, modalExito, docGuardado, puedeGuardar, textoBoton, guardar,
      cerrarExito, imprimirDoc, irHistorial, cargarProductos,
      money, siglas, claseStock, stockDe,
    };
  },
  template: `
  <div>
    <div class="page-head">
      <div>
        <h2>{{ cfg.titulo }}</h2>
        <p>{{ cfg.subtitulo }}</p>
      </div>
      <div class="head-actions">
        <span class="badge badge-navy badge-lg"><icon name="pin" :size="13" /> {{ store.usuario.sucursal_nombre }}</span>
        <button class="btn btn-outline btn-sm" type="button" @click="irHistorial"><icon name="receipt" :size="15" /> Ver historial</button>
      </div>
    </div>

    <!-- Busqueda de productos -->
    <section class="card">
      <div class="card-head">
        <div>
          <div class="card-title">Buscar producto</div>
          <div class="card-sub">Elija el tipo de búsqueda y filtre con los cuatro cuadros hasta encontrar el producto exacto. El stock se muestra por sucursal.</div>
        </div>
        <div class="seg" role="tablist" aria-label="Tipo de búsqueda">
          <button type="button" :class="{ active: busquedaTipo === 'familia' }" @click="busquedaTipo = 'familia'">Por familia</button>
          <button type="button" :class="{ active: busquedaTipo === 'codigo' }" @click="busquedaTipo = 'codigo'">Por código</button>
        </div>
      </div>
      <div class="card-body">
        <div class="filters-4">
          <div class="filter-box" :class="{ enfasis: busquedaTipo === 'familia' }">
            <label><span class="step">1</span> Familia</label>
            <select class="select" v-model="filtros.familia_id" aria-label="Filtrar por familia">
              <option value="">Todas las familias</option>
              <option v-for="f in store.familias" :key="f.id" :value="f.id">{{ f.nombre }}</option>
            </select>
          </div>
          <div class="filter-box">
            <label><span class="step">2</span> Grupo / medida</label>
            <select class="select" v-model="filtros.grupo" aria-label="Filtrar por grupo o medida">
              <option value="">Todos los grupos</option>
              <option v-for="g in grupos" :key="g" :value="g">{{ g }}</option>
            </select>
          </div>
          <div class="filter-box">
            <label><span class="step">3</span> Descripción</label>
            <input class="input" type="text" v-model="filtros.descripcion" placeholder="Ej. delantero, 215 mm…" aria-label="Filtrar por descripción" />
          </div>
          <div class="filter-box" :class="{ enfasis: busquedaTipo === 'codigo' }">
            <label><span class="step">4</span> Código</label>
            <input class="input mono" type="text" v-model="filtros.codigo" placeholder="Ej. DIS-001" aria-label="Filtrar por código" />
          </div>
        </div>

        <div class="results-scroll" ref="resultadosRef" @scroll.passive="alDesplazarResultados">
          <table class="table compact">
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
              <tr v-for="p in productosVisibles" :key="p.id">
                <td class="mono strong nowrap">{{ p.codigo }}</td>
                <td>
                  <div class="cell-main">{{ p.descripcion }}</div>
                  <div class="cell-sub" v-if="p.grupo">{{ p.grupo }}</div>
                </td>
                <td><span class="badge badge-neutral">{{ p.familia }}</span></td>
                <td class="num nowrap">{{ money(p.precio) }}</td>
                <td>
                  <div class="stock-inline">
                    <span v-for="s in p.stock" :key="s.sucursal_id" class="stock-chip" :class="claseStock(s.cantidad, s.sucursal_id === store.usuario.sucursal_id)" :title="s.sucursal">
                      {{ siglas(s.sucursal) }} <b>{{ s.cantidad }}</b>
                    </span>
                  </div>
                </td>
                <td>
                  <div class="actions">
                    <button class="btn btn-sm btn-primary" type="button" :disabled="controlaStock && stockSucursal(p) <= 0" :title="controlaStock && stockSucursal(p) <= 0 ? 'Sin stock en su sucursal' : 'Agregar al documento'" @click="agregarProducto(p)">
                      <icon name="plus" :size="14" /> {{ controlaStock && stockSucursal(p) <= 0 ? 'Sin stock' : 'Agregar' }}<span v-if="resumenCarrito.get(p.id)"> ({{ resumenCarrito.get(p.id) }})</span>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          <div v-if="!productosVisibles.length" class="empty" style="padding: 26px 16px">
            <icon name="search" :size="28" />
            <h4>Sin coincidencias</h4>
            <p>Pruebe limpiando algún filtro o buscando solo por código.</p>
          </div>
        </div>
        <div class="results-foot">
          <span>Mostrando <b>{{ productosVisibles.length }}</b> de <b>{{ totalCoincidencias }}</b> coincidencia(s) · <b>{{ totalActivos }}</b> productos activos.</span>
          <span v-if="cargandoProductos">Actualizando catálogo…</span>
          <span v-else-if="cargandoMas">Cargando más productos…</span>
          <span v-else>Stock de referencia: <b>{{ store.usuario.sucursal_nombre }}</b> (resaltado).</span>
        </div>
      </div>
    </section>

    <!-- Cliente -->
    <section class="card">
      <div class="card-body doc-client">
        <div style="min-width: 0">
          <div class="mini-label">Cliente del documento</div>
          <div class="client-line" v-if="cliente">
            <strong>{{ cliente.nombre }}</strong>
            <span class="muted">{{ cliente.tipo_documento }} {{ cliente.nro_documento }} · {{ cliente.tipo_cliente }}<template v-if="cliente.nombre_tienda"> · {{ cliente.nombre_tienda }}</template></span>
          </div>
          <div class="client-line" v-else>
            <strong>Consumidor Final</strong>
            <span class="muted">Sin registro · puede añadir un cliente si lo requiere</span>
          </div>
        </div>
        <div class="doc-client-actions">
          <button class="btn btn-outline btn-sm" type="button" @click="abrirClientes"><icon name="user-plus" :size="15" /> Añadir cliente</button>
          <button class="btn btn-ghost btn-sm" type="button" v-if="cliente" @click="cliente = null">Quitar cliente</button>
        </div>
      </div>
    </section>

    <!-- Detalle del documento -->
    <section class="card">
      <div class="card-head">
        <div>
          <div class="card-title">Detalle de la {{ etiquetaComprobante }}</div>
          <div class="card-sub">Edite la cantidad y el precio unitario de cada producto. El descuento se aplica una sola vez sobre el total y se reparte automáticamente entre todos los productos.</div>
        </div>
        <span class="badge badge-neutral badge-lg">{{ totales.unidades }} unidad(es)</span>
      </div>

      <div class="table-wrap" v-if="carrito.length">
        <table class="table cart-table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Descripción</th>
              <th>Stock {{ siglas(store.usuario.sucursal_nombre) }}</th>
              <th class="num">Cantidad</th>
              <th class="num">Precio unitario (Bs)</th>
              <th class="num">Desc. asignado</th>
              <th class="num">P. final (Bs)</th>
              <th class="num">Subtotal</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, idx) in carrito" :key="item.producto_id">
              <td class="mono strong nowrap">{{ item.codigo }}</td>
              <td class="cell-desc">
                <strong>{{ item.descripcion }}</strong>
                <small v-if="controlaStock">Stock máximo en {{ store.usuario.sucursal_nombre }}: {{ item.stockMax }}</small>
                <small v-else>La cotización no descuenta stock</small>
              </td>
              <td>
                <span v-if="controlaStock" class="stock-chip" :class="claseStock(item.stockMax, true)">{{ siglas(store.usuario.sucursal_nombre) }} <b>{{ item.stockMax }}</b></span>
                <span v-else class="badge badge-neutral">Sin control</span>
              </td>
              <td class="num">
                <input class="cell-input" type="number" min="1" step="1" :max="controlaStock ? item.stockMax : null" :value="item.cantidad" aria-label="Cantidad" @change="setCantidad(item, $event)" />
              </td>
              <td class="num">
                <input class="cell-input" type="number" min="0" step="0.01" :value="item.precio_unitario" aria-label="Precio unitario" @change="setPrecio(item, $event)" />
              </td>
              <td class="num nowrap">
                <span class="line-discount" :class="{ zero: !lineaDe(item).descuento_pct }">{{ lineaDe(item).descuento_pct ? lineaDe(item).descuento_pct + ' %' : '—' }}</span>
              </td>
              <td class="num nowrap strong">{{ money(lineaDe(item).precio_final) }}</td>
              <td class="num cell-subtotal">{{ money(lineaDe(item).subtotal) }}</td>
              <td>
                <button class="icon-btn danger" type="button" title="Quitar producto" aria-label="Quitar producto" @click="quitarItem(idx)"><icon name="trash" :size="16" /></button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else class="empty">
        <icon name="cart" :size="34" />
        <h4>El detalle está vacío</h4>
        <p>Busque un producto en la parte superior y presione "Agregar" para incluirlo en la {{ etiquetaComprobante }}.</p>
      </div>
    </section>

    <!-- Cobro y totales -->
    <div class="checkout">
      <div>
        <section class="card" v-if="conPagos">
          <div class="card-head">
            <div>
              <div class="card-title">Formas de pago</div>
              <div class="card-sub">{{ esVenta ? 'El monto ya está completo con el total del documento: solo elija el método de pago (QR, efectivo o cheque). Para pagos combinados añada otra forma de pago.' : credito ? 'Preventa a crédito: no se exige adelanto. El total queda como saldo pendiente para cobrarlo después desde el historial.' : 'El monto se completa con el total: elija el método de pago. Si el cliente entrega solo una parte, reduzca el monto como adelanto; puede combinar formas de pago.' }}</div>
            </div>
            <div class="toolbar">
              <div class="seg" v-if="esPreventa" role="group" aria-label="Condición de la preventa">
                <button type="button" :class="{ active: !credito }" @click="setCredito(false)">Con adelanto</button>
                <button type="button" :class="{ active: credito }" @click="setCredito(true)">Crédito</button>
              </div>
              <button v-if="!credito" class="btn btn-outline btn-sm" type="button" @click="agregarPago"><icon name="plus" :size="14" /> Añadir forma de pago</button>
            </div>
          </div>
          <div class="card-body">
            <div class="pay-status warn" v-if="credito">
              <icon name="info" :size="15" />
              <span>Preventa a crédito: sin adelanto. Saldo pendiente de <b>{{ money(totales.total) }}</b>; se cobra desde Procesos > Historial > Preventas.</span>
            </div>
            <template v-else>
              <div class="pay-row" v-for="(p, i) in pagos" :key="i">
                <select class="select" v-model="p.metodo" aria-label="Método de pago">
                  <option value="QR">QR</option>
                  <option value="EFECTIVO">Efectivo</option>
                  <option value="CHEQUE">Cheque</option>
                </select>
                <input class="input" type="number" min="0" step="0.01" v-model.number="p.monto" placeholder="Monto en Bs" aria-label="Monto" @input="pagoEditado" />
                <button class="btn btn-outline btn-sm" type="button" :disabled="falta <= 0" title="Completar el monto restante" @click="completarPago(i)">Resto</button>
                <button class="icon-btn danger" type="button" :disabled="pagos.length === 1" title="Quitar forma de pago" aria-label="Quitar forma de pago" @click="quitarPago(i)"><icon name="trash" :size="15" /></button>
              </div>
              <div class="pay-status" :class="estadoPago.clase">
                <icon name="info" :size="15" /> <span>{{ estadoPago.texto }}</span>
              </div>
            </template>
          </div>
        </section>

        <section class="card">
          <div class="card-body">
            <div class="field">
              <label>Observaciones (opcional)</label>
              <textarea class="textarea" rows="2" maxlength="300" v-model="observaciones" placeholder="Notas que se imprimirán en el comprobante…"></textarea>
            </div>
          </div>
        </section>
      </div>

      <aside class="card summary-card">
        <div class="card-body">
          <div class="mini-label">Resumen de la {{ etiquetaComprobante }}</div>
          <div class="summary-row"><span>Subtotal</span><span>{{ money(totales.subtotal) }}</span></div>
          <div class="summary-row summary-discount">
            <span>Descuento total</span>
            <div class="discount-editor">
              <div class="input-suffix">
                <input class="cell-input pct" type="number" min="0" max="100" step="0.01" :value="descuentoPct" aria-label="Descuento total en porcentaje" @change="setDescuentoPct($event)" />
                <span>%</span>
              </div>
              <div class="input-suffix">
                <input class="cell-input" type="number" min="0" :max="totales.subtotal" step="0.01" :value="descuentoMonto" aria-label="Descuento total en bolivianos" @change="setDescuentoMonto($event)" />
                <span>Bs</span>
              </div>
            </div>
          </div>
          <div class="summary-total"><span>TOTAL</span><span>{{ money(totales.total) }}</span></div>
          <p class="summary-hint" v-if="totales.descuento > 0"><icon name="info" :size="13" /> <span>El descuento de <b>{{ money(totales.descuento) }}</b> ya está repartido entre los {{ carrito.length }} producto(s).</span></p>

          <template v-if="esPreventa">
            <div class="summary-row"><span>Condición</span><span>{{ credito ? 'Crédito' : 'Con adelanto' }}</span></div>
            <div class="summary-row"><span>Adelanto recibido</span><span>{{ money(sumPagos) }}</span></div>
            <div class="summary-row"><span>Saldo pendiente</span><span>{{ money(Math.max(0, totales.total - sumPagos)) }}</span></div>
          </template>

          <div class="alert alert-error" v-if="errorGuardar">
            <icon name="alert" :size="16" /><span>{{ errorGuardar }}</span>
          </div>

          <button class="btn btn-primary btn-block btn-lg" type="button" :disabled="!puedeGuardar" @click="guardar">
            <icon :name="cfg.icono" :size="17" /> {{ textoBoton }}
          </button>
          <button class="btn btn-ghost btn-block" type="button" :disabled="guardando || (!carrito.length && !cliente)" @click="limpiar">Cancelar / limpiar</button>

          <p class="summary-note" v-if="esVenta"><icon name="info" :size="13" /> <span>La venta descuenta el stock de <b>{{ store.usuario.sucursal_nombre }}</b> y permite imprimir el ticket de 80 mm al guardar.</span></p>
          <p class="summary-note" v-if="esPreventa"><icon name="info" :size="13" /> <span>{{ credito ? 'Preventa a crédito: descuenta y reserva el stock; el saldo total se cobra luego desde el historial.' : 'La preventa descuenta y reserva el stock. El saldo se cobra luego desde el historial.' }}</span></p>
          <p class="summary-note" v-if="!conPagos"><icon name="info" :size="13" /> <span>La cotización no descuenta stock ni registra pagos. Podrá cobrarla desde el historial de cotizaciones.</span></p>
        </div>
      </aside>
    </div>

    <!-- Modal: seleccionar / crear cliente -->
    <Modal v-if="clientesModal" titulo="Seleccionar cliente" subtitulo="Busque un cliente registrado o cree uno nuevo sin salir de la venta." tamano="modal-lg" :bloqueado="guardandoCliente" @cerrar="clientesModal = false">
      <div class="alert alert-error form-error" v-if="errorCliente" style="margin-bottom: 12px">
        <icon name="alert" :size="16" /><span>{{ errorCliente }}</span>
      </div>

      <template v-if="!mostrarNuevoCliente">
        <div class="toolbar">
          <div class="search-wrap" style="max-width: none">
            <icon name="search" :size="16" />
            <input class="input" type="search" v-model="clienteQ" placeholder="Buscar por nombre, documento o tienda…" />
          </div>
          <button class="btn btn-primary" type="button" @click="nuevoClienteRapido"><icon name="user-plus" :size="16" /> Nuevo cliente</button>
        </div>

        <div class="client-list" v-if="clientesFiltrados.length">
          <button class="client-option" type="button" v-for="c in clientesFiltrados" :key="c.id" @click="elegirCliente(c)">
            <span style="min-width: 0">
              <strong>{{ c.nombre }} <span class="badge badge-neutral" style="margin-left: 6px; vertical-align: 1px">{{ c.tipo_cliente }}</span></strong>
              <small>{{ c.tipo_documento }} {{ c.nro_documento }}<template v-if="c.nombre_tienda"> · {{ c.nombre_tienda }}</template><template v-if="c.telefono"> · Tel. {{ c.telefono }}</template> · Crédito {{ money(c.limite_credito) }}</small>
            </span>
            <icon name="chevron-right" :size="16" style="color: var(--text-3)" />
          </button>
        </div>
        <div v-else class="empty" style="padding: 24px 10px">
          <icon name="users" :size="28" />
          <p>{{ cargandoClientes ? 'Cargando clientes…' : 'No se encontraron clientes con ese criterio.' }}</p>
        </div>

        <div class="card-foot" style="margin: 16px -22px -20px; border-radius: 0 0 15px 15px">
          <button class="btn btn-outline" type="button" @click="cerrarClientesYFinal">Usar Consumidor Final</button>
        </div>
      </template>

      <form v-else @submit.prevent="guardarNuevoCliente" autocomplete="off">
        <div class="form-grid cols-2">
          <div class="field">
            <label>Tipo de cliente <span class="req">*</span></label>
            <select class="select" v-model="nuevoCliente.tipo_cliente">
              <option value="TIENDA">Tienda</option>
              <option value="CLIENTE">Cliente</option>
              <option value="TALLER">Taller</option>
            </select>
          </div>
          <div class="field">
            <label>Tipo de documento <span class="req">*</span></label>
            <select class="select" v-model="nuevoCliente.tipo_documento">
              <option value="NIT">NIT</option>
              <option value="CI">CI</option>
            </select>
          </div>
          <div class="field">
            <label>N° de documento <span class="req">*</span></label>
            <input class="input" type="text" maxlength="30" v-model="nuevoCliente.nro_documento" placeholder="Ej. 1020304050" />
          </div>
          <div class="field">
            <label>Nombre del cliente <span class="req">*</span></label>
            <input class="input" type="text" maxlength="150" v-model="nuevoCliente.nombre" placeholder="Ej. Juan Pérez" />
          </div>
          <div class="field">
            <label>Nombre de tienda o taller</label>
            <input class="input" type="text" maxlength="150" v-model="nuevoCliente.nombre_tienda" placeholder="Opcional" />
          </div>
          <div class="field">
            <label>N° de teléfono</label>
            <input class="input" type="tel" maxlength="30" v-model="nuevoCliente.telefono" placeholder="Ej. 71234567" />
          </div>
          <div class="field">
            <label>Límite de crédito (Bs)</label>
            <input class="input" type="number" min="0" step="0.01" v-model.number="nuevoCliente.limite_credito" placeholder="0.00" />
          </div>
        </div>
        <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 18px">
          <button class="btn btn-outline" type="button" :disabled="guardandoCliente" @click="mostrarNuevoCliente = false">Volver al listado</button>
          <button class="btn btn-primary" type="submit" :disabled="guardandoCliente">
            <icon name="check" :size="16" /> {{ guardandoCliente ? 'Guardando…' : 'Guardar y seleccionar' }}
          </button>
        </div>
      </form>
    </Modal>

    <!-- Modal: documento registrado -->
    <Modal v-if="modalExito && docGuardado" tamano="modal-sm" titulo="" :bloqueado="false" @cerrar="cerrarExito">
      <div class="modal-center">
        <div class="modal-icon ok"><icon name="check" :size="26" /></div>
        <h3 style="font-size: 18px; font-weight: 750">{{ cfg.exito }}</h3>
        <p class="muted" style="margin-top: 6px; font-size: 13px">
          Documento <b class="mono">{{ docGuardado.numero }}</b> · Total <b>{{ money(docGuardado.total) }}</b>
          <template v-if="docGuardado.tipo !== 'COTIZACION' && docGuardado.saldo > 0"><br /><span v-if="docGuardado.credito">Preventa a crédito · </span>Saldo pendiente: <b>{{ money(docGuardado.saldo) }}</b></template>
        </p>
        <div class="detail-head" style="justify-content: center; margin-top: 16px; margin-bottom: 0; font-size: 12.5px">
          <span><icon name="pin" :size="14" style="vertical-align: -2px" /> {{ docGuardado.sucursal }}</span>
          <span>·</span>
          <span>{{ docGuardado.items.length }} ítem(s)</span>
        </div>
      </div>
      <template #footer>
        <button class="btn btn-outline" type="button" @click="irHistorial">Ver historial</button>
        <button class="btn btn-primary" type="button" @click="imprimirDoc"><icon name="printer" :size="16" /> Imprimir ticket 80 mm</button>
        <button class="btn btn-ghost" type="button" @click="cerrarExito">Cerrar</button>
      </template>
    </Modal>
  </div>
  `,
  methods: {
    cerrarClientesYFinal() {
      this.cliente = null;
      this.clientesModal = false;
    },
  },
};
