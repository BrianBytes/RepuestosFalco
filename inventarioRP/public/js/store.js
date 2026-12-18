import { reactive } from 'vue';
import { api } from './api.js';

export function rutaActual() {
  const h = (location.hash || '').replace(/^#/, '');
  return h || '/inicio';
}

const tokenGuardado = localStorage.getItem('falco_token');
let usuarioGuardado = null;
try {
  usuarioGuardado = JSON.parse(localStorage.getItem('falco_usuario') || 'null');
} catch {
  usuarioGuardado = null;
}

export const store = reactive({
  token: tokenGuardado || null,
  usuario: tokenGuardado && usuarioGuardado ? usuarioGuardado : null,
  ruta: rutaActual(),
  sucursales: [],
  familias: [],
  toasts: [],
  sidebarAbierto: false,

  setSesion(token, usuario) {
    this.token = token;
    this.usuario = usuario;
    localStorage.setItem('falco_token', token);
    localStorage.setItem('falco_usuario', JSON.stringify(usuario));
  },

  cerrarSesion() {
    this.token = null;
    this.usuario = null;
    this.sucursales = [];
    this.familias = [];
    this.ruta = '/inicio';
    localStorage.removeItem('falco_token');
    localStorage.removeItem('falco_usuario');
    if (location.hash && location.hash !== '#/inicio') location.hash = '#/inicio';
  },

  async cargarCatalogos() {
    const [sucursales, familias] = await Promise.all([api('/sucursales'), api('/familias')]);
    this.sucursales = sucursales;
    this.familias = familias;
  },

  toast(mensaje, tipo = 'ok') {
    const id = Date.now() + Math.random();
    this.toasts.push({ id, mensaje, tipo });
    setTimeout(() => {
      const i = this.toasts.findIndex((t) => t.id === id);
      if (i >= 0) this.toasts.splice(i, 1);
    }, 3800);
  },
});

export function navegar(path) {
  store.sidebarAbierto = false;
  store.ruta = path;
  if (location.hash !== '#' + path) location.hash = '#' + path;
}
