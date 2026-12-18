import Icon from './Icon.js';

// Ventana modal reutilizable (se teletransporta a <body>).
export default {
  name: 'Modal',
  components: { Icon },
  props: {
    titulo: { type: String, default: '' },
    subtitulo: { type: String, default: '' },
    tamano: { type: String, default: '' }, // '', 'modal-sm', 'modal-lg', 'modal-xl'
    bloqueado: { type: Boolean, default: false },
  },
  emits: ['cerrar'],
  mounted() {
    this._onKey = (e) => {
      if (e.key === 'Escape' && !this.bloqueado) this.$emit('cerrar');
    };
    window.addEventListener('keydown', this._onKey);
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this._onKey);
  },
  template: `
    <teleport to="body">
      <div class="modal-backdrop" @mousedown.self="!bloqueado && $emit('cerrar')">
        <div class="modal" :class="tamano" role="dialog" aria-modal="true">
          <div class="modal-head">
            <div>
              <h3>{{ titulo }}</h3>
              <p v-if="subtitulo">{{ subtitulo }}</p>
            </div>
            <button type="button" class="icon-btn" aria-label="Cerrar" :disabled="bloqueado" @click="$emit('cerrar')">
              <icon name="x" :size="19" />
            </button>
          </div>
          <div class="modal-body"><slot /></div>
          <div class="modal-foot" v-if="$slots.footer"><slot name="footer" /></div>
        </div>
      </div>
    </teleport>
  `,
};
