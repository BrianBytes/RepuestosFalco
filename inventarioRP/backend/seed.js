import bcrypt from 'bcryptjs';
import { withTransaction } from './db.js';
import { moverStock } from './stock.js';
import { crearDocumento } from './services/documentos.js';

const SUCURSALES = [
  { nombre: 'LA PAZ', direccion: 'Av. Uruguay N° 245, Zona Central', telefono: '2-2456789' },
  { nombre: 'SANTA CRUZ', direccion: 'Av. Cañoto N° 1120, 2do Anillo', telefono: '3-3456789' },
  { nombre: 'EL ALTO', direccion: 'Av. 6 de Marzo N° 1850, Ceja', telefono: '2-2856789' },
];

const FAMILIAS = [
  'PRODUCTOS',
  'DISCO',
  'PRENSA',
  'RODAMIENTO DESPLAZADOR',
  'AMORTIGUADORES',
  'RODAMIENTO PILOTO',
];

const USUARIOS = [
  { nombre: 'Administrador General', usuario: 'admin', rol: 'ADMIN', sucursal: 'LA PAZ' },
  { nombre: 'Luis Mamani', usuario: 'vendedor.lp', rol: 'VENDEDOR', sucursal: 'LA PAZ' },
  { nombre: 'Carla Rojas', usuario: 'vendedor.sc', rol: 'VENDEDOR', sucursal: 'SANTA CRUZ' },
  { nombre: 'Marco Quispe', usuario: 'vendedor.ea', rol: 'VENDEDOR', sucursal: 'EL ALTO' },
];

const CLIENTES = [
  { tipo_cliente: 'TALLER', tipo_documento: 'NIT', nro_documento: '1020304050', nombre: 'Taller El Rápido', nombre_tienda: 'Taller El Rápido', telefono: '71234567', limite_credito: 5000 },
  { tipo_cliente: 'TIENDA', tipo_documento: 'NIT', nro_documento: '2030405060', nombre: 'Tienda Central', nombre_tienda: 'Repuestos Central', telefono: '72011223', limite_credito: 8000 },
  { tipo_cliente: 'CLIENTE', tipo_documento: 'CI', nro_documento: '4567890', nombre: 'María Gonzales', nombre_tienda: null, telefono: '70555667', limite_credito: 1500 },
  { tipo_cliente: 'TIENDA', tipo_documento: 'NIT', nro_documento: '3040506070', nombre: 'AutoRepuestos Andinos', nombre_tienda: 'AutoRepuestos Andinos', telefono: '33445566', limite_credito: 12000 },
  { tipo_cliente: 'TALLER', tipo_documento: 'NIT', nro_documento: '4050607080', nombre: 'Taller Los Amigos', nombre_tienda: 'Taller Los Amigos', telefono: '78899001', limite_credito: 4000 },
  { tipo_cliente: 'CLIENTE', tipo_documento: 'CI', nro_documento: '6789012', nombre: 'Carlos Fernández', nombre_tienda: null, telefono: '79900112', limite_credito: 0 },
];

const PROVEEDORES = [
  { tipo_proveedor: 'TIENDA', tipo_documento: 'NIT', nro_documento: '5060708090', nombre_proveedor: 'Importadora Diesel S.R.L.', nombre_tienda: 'Importadora Diesel', telefono: '22445566', limite_credito: 20000 },
  { tipo_proveedor: 'TIENDA', tipo_documento: 'NIT', nro_documento: '6070809010', nombre_proveedor: 'Distribuidora Japonesa S.A.', nombre_tienda: 'Distribuidora Japonesa', telefono: '33556677', limite_credito: 15000 },
  { tipo_proveedor: 'TALLER', tipo_documento: 'NIT', nro_documento: '7080901020', nombre_proveedor: 'Repuestos del Oriente', nombre_tienda: 'Repuestos del Oriente', telefono: '34667788', limite_credito: 10000 },
  { tipo_proveedor: 'CLIENTE', tipo_documento: 'CI', nro_documento: '3456789', nombre_proveedor: 'Jorge Villarroel', nombre_tienda: 'Mega Parts Bolivia', telefono: '71122334', limite_credito: 5000 },
];

// stockInicial: [LA PAZ, SANTA CRUZ, EL ALTO]
const PRODUCTOS = [
  { codigo: 'PRO-001', descripcion: 'Aceite de motor 20W-50 mineral 4L', familia: 'PRODUCTOS', grupo: 'Lubricantes', precio: 95, stockInicial: [24, 15, 18] },
  { codigo: 'PRO-002', descripcion: 'Filtro de aceite Fram PH8A', familia: 'PRODUCTOS', grupo: 'Filtros', precio: 35, stockInicial: [40, 22, 30] },
  { codigo: 'PRO-003', descripcion: 'Filtro de aire deportivo universal', familia: 'PRODUCTOS', grupo: 'Filtros', precio: 120, stockInicial: [10, 6, 8] },
  { codigo: 'PRO-004', descripcion: 'Bujía NGK Iridium', familia: 'PRODUCTOS', grupo: 'Encendido', precio: 65, stockInicial: [30, 18, 20] },
  { codigo: 'PRO-005', descripcion: 'Líquido de frenos DOT4 500 ml', familia: 'PRODUCTOS', grupo: 'Química', precio: 28, stockInicial: [18, 9, 12] },

  { codigo: 'DIS-001', descripcion: 'Disco de freno delantero ventilado 280 mm', familia: 'DISCO', grupo: 'Frenos', precio: 380, stockInicial: [12, 6, 9] },
  { codigo: 'DIS-002', descripcion: 'Disco de freno trasero sólido 260 mm', familia: 'DISCO', grupo: 'Frenos', precio: 320, stockInicial: [8, 4, 5] },
  { codigo: 'DIS-003', descripcion: 'Disco de embrague 215 mm', familia: 'DISCO', grupo: 'Embrague', precio: 450, stockInicial: [6, 3, 4] },
  { codigo: 'DIS-004', descripcion: 'Disco de freno perforado deportivo 300 mm', familia: 'DISCO', grupo: 'Frenos', precio: 520, stockInicial: [4, 2, 3] },

  { codigo: 'PRE-001', descripcion: 'Prensa de embrague 200 mm', familia: 'PRENSA', grupo: 'Embrague', precio: 480, stockInicial: [7, 4, 5] },
  { codigo: 'PRE-002', descripcion: 'Prensa hidráulica de embrague 215 mm', familia: 'PRENSA', grupo: 'Embrague', precio: 540, stockInicial: [5, 2, 3] },
  { codigo: 'PRE-003', descripcion: 'Prensa de freno delantero (mordaza)', familia: 'PRENSA', grupo: 'Frenos', precio: 620, stockInicial: [4, 3, 2] },
  { codigo: 'PRE-004', descripcion: 'Prensa de embrague reforzada 240 mm', familia: 'PRENSA', grupo: 'Embrague', precio: 590, stockInicial: [0, 2, 3] },

  { codigo: 'RDE-001', descripcion: 'Rodamiento desplazador de embrague 200 mm', familia: 'RODAMIENTO DESPLAZADOR', grupo: 'Embrague', precio: 150, stockInicial: [14, 8, 10] },
  { codigo: 'RDE-002', descripcion: 'Rodamiento desplazador hidráulico', familia: 'RODAMIENTO DESPLAZADOR', grupo: 'Embrague', precio: 280, stockInicial: [6, 3, 4] },
  { codigo: 'RDE-003', descripcion: 'Rodamiento desplazador reforzado 215 mm', familia: 'RODAMIENTO DESPLAZADOR', grupo: 'Embrague', precio: 175, stockInicial: [9, 5, 6] },
  { codigo: 'RDE-004', descripcion: 'Rodamiento desplazador con collarín', familia: 'RODAMIENTO DESPLAZADOR', grupo: 'Embrague', precio: 195, stockInicial: [7, 4, 4] },

  { codigo: 'AMO-001', descripcion: 'Amortiguador delantero gas 2WD', familia: 'AMORTIGUADORES', grupo: 'Suspensión', precio: 340, stockInicial: [8, 6, 6] },
  { codigo: 'AMO-002', descripcion: 'Amortiguador trasero gas 4WD', familia: 'AMORTIGUADORES', grupo: 'Suspensión', precio: 360, stockInicial: [6, 4, 4] },
  { codigo: 'AMO-003', descripcion: 'Amortiguador delantero Monroe OESpectrum', familia: 'AMORTIGUADORES', grupo: 'Suspensión', precio: 420, stockInicial: [4, 2, 2] },
  { codigo: 'AMO-004', descripcion: 'Amortiguador trasero KYB Excel-G', familia: 'AMORTIGUADORES', grupo: 'Suspensión', precio: 390, stockInicial: [5, 3, 3] },

  { codigo: 'RPI-001', descripcion: 'Rodamiento piloto de cigüeñal 12x32x15', familia: 'RODAMIENTO PILOTO', grupo: 'Motor', precio: 60, stockInicial: [22, 12, 14] },
  { codigo: 'RPI-002', descripcion: 'Rodamiento piloto 15x35x18', familia: 'RODAMIENTO PILOTO', grupo: 'Motor', precio: 75, stockInicial: [16, 10, 10] },
  { codigo: 'RPI-003', descripcion: 'Rodamiento piloto reforzado 6202', familia: 'RODAMIENTO PILOTO', grupo: 'Motor', precio: 85, stockInicial: [2, 6, 7] },
];

const DIAS = 24 * 60 * 60 * 1000;

export async function seed() {
  const ids = {};

  await withTransaction(async (client) => {
    // Sucursales
    ids.sucursales = {};
    for (const s of SUCURSALES) {
      const r = await client.query(
        `INSERT INTO sucursales (nombre, direccion, telefono) VALUES ($1, $2, $3) RETURNING id`,
        [s.nombre, s.direccion, s.telefono]
      );
      ids.sucursales[s.nombre] = r.rows[0].id;
    }

    // Familias
    ids.familias = {};
    for (const nombre of FAMILIAS) {
      const r = await client.query(`INSERT INTO familias (nombre) VALUES ($1) RETURNING id`, [nombre]);
      ids.familias[nombre] = r.rows[0].id;
    }

    // Usuarios (contraseña demo: falco123)
    const hash = bcrypt.hashSync('falco123', 10);
    ids.usuarios = {};
    for (const u of USUARIOS) {
      const r = await client.query(
        `INSERT INTO usuarios (nombre, usuario, password_hash, rol, sucursal_id) VALUES ($1, $2, $3, $4, $5) RETURNING id, nombre, usuario, rol, sucursal_id`,
        [u.nombre, u.usuario, hash, u.rol, ids.sucursales[u.sucursal]]
      );
      ids.usuarios[u.usuario] = r.rows[0];
    }
    const admin = ids.usuarios.admin;

    // Clientes y proveedores
    ids.clientes = {};
    for (const c of CLIENTES) {
      const r = await client.query(
        `INSERT INTO clientes (tipo_cliente, tipo_documento, nro_documento, nombre, nombre_tienda, telefono, limite_credito)
         VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
        [c.tipo_cliente, c.tipo_documento, c.nro_documento, c.nombre, c.nombre_tienda, c.telefono, c.limite_credito]
      );
      ids.clientes[c.nombre] = r.rows[0].id;
    }
    for (const p of PROVEEDORES) {
      await client.query(
        `INSERT INTO proveedores (tipo_proveedor, tipo_documento, nro_documento, nombre_proveedor, nombre_tienda, telefono, limite_credito)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [p.tipo_proveedor, p.tipo_documento, p.nro_documento, p.nombre_proveedor, p.nombre_tienda, p.telefono, p.limite_credito]
      );
    }

    // Productos + stock inicial en cada sucursal
    ids.productos = {};
    const fechaInicial = new Date(Date.now() - 8 * DIAS);
    for (const p of PRODUCTOS) {
      const r = await client.query(
        `INSERT INTO productos (codigo, descripcion, familia_id, grupo, precio) VALUES ($1, $2, $3, $4, $5) RETURNING id`,
        [p.codigo, p.descripcion, ids.familias[p.familia], p.grupo, p.precio]
      );
      const productoId = r.rows[0].id;
      ids.productos[p.codigo] = productoId;

      for (let i = 0; i < SUCURSALES.length; i++) {
        const cantidad = p.stockInicial[i];
        if (cantidad > 0) {
          await moverStock(client, {
            productoId,
            sucursalId: ids.sucursales[SUCURSALES[i].nombre],
            delta: cantidad,
            tipo: 'STOCK_INICIAL',
            referencia: 'Carga inicial de inventario',
            usuarioId: admin.id,
            fecha: fechaInicial,
          });
        }
      }
    }
  });

  const lp = ids.usuarios['vendedor.lp'];
  const sc = ids.usuarios['vendedor.sc'];
  const P = ids.productos;
  const C = ids.clientes;

  // Venta de hoy
  await crearDocumento({
    tipo: 'VENTA',
    cliente_id: C['Taller El Rápido'],
    usuario: lp,
    items: [
      { producto_id: P['DIS-001'], cantidad: 2, precio_unitario: 380, precio_final: 380 },
      { producto_id: P['PRO-001'], cantidad: 4, precio_unitario: 95, precio_final: 90.25 },
    ],
    pagos: [
      { metodo: 'EFECTIVO', monto: 500 },
      { metodo: 'QR', monto: 621 },
    ],
    observaciones: 'Entrega inmediata en mostrador.',
    fecha: new Date(),
  });

  // Venta de ayer
  await crearDocumento({
    tipo: 'VENTA',
    cliente_id: C['María Gonzales'],
    usuario: lp,
    items: [
      { producto_id: P['AMO-001'], cantidad: 1, precio_unitario: 340, precio_final: 340 },
      { producto_id: P['RPI-001'], cantidad: 1, precio_unitario: 60, precio_final: 60 },
    ],
    pagos: [{ metodo: 'EFECTIVO', monto: 400 }],
    fecha: new Date(Date.now() - 1 * DIAS),
  });

  // Preventa de hoy con adelanto
  await crearDocumento({
    tipo: 'PREVENTA',
    cliente_id: C['Tienda Central'],
    usuario: lp,
    items: [{ producto_id: P['PRE-001'], cantidad: 1, precio_unitario: 480, precio_final: 456 }],
    pagos: [{ metodo: 'EFECTIVO', monto: 200 }],
    observaciones: 'Reserva con adelanto; saldo a la entrega.',
    fecha: new Date(Date.now() - 60 * 60 * 1000),
  });

  // Cotización de ayer (sucursal Santa Cruz, no descuenta stock)
  await crearDocumento({
    tipo: 'COTIZACION',
    cliente_id: C['AutoRepuestos Andinos'],
    usuario: sc,
    items: [
      { producto_id: P['RDE-001'], cantidad: 3, precio_unitario: 150, precio_final: 150 },
      { producto_id: P['RDE-003'], cantidad: 1, precio_unitario: 175, precio_final: 175 },
    ],
    observaciones: 'Cotización válida por 7 días.',
    fecha: new Date(Date.now() - 1 * DIAS),
  });

  // Traspaso de ejemplo en tránsito: La Paz -> Santa Cruz
  await withTransaction(async (client) => {
    const r = await client.query(
      `INSERT INTO traspasos (producto_id, cantidad, sucursal_origen_id, sucursal_destino_id, enviado_por, recibido_por, estado, usuario_id)
       VALUES ($1, $2, $3, $4, $5, $6, 'EN_TRANSITO', $7) RETURNING id`,
      [P['DIS-002'], 2, ids.sucursales['LA PAZ'], ids.sucursales['SANTA CRUZ'], 'Luis Mamani', 'Carla Rojas', lp.id]
    );
    await moverStock(client, {
      productoId: P['DIS-002'],
      sucursalId: ids.sucursales['LA PAZ'],
      delta: -2,
      tipo: 'TRASPASO_SALIDA',
      referencia: `Traspaso T-${String(r.rows[0].id).padStart(4, '0')}`,
      usuarioId: lp.id,
    });
  });

  console.log('[seed] RepuestosFAlco: datos demo listos');
}
