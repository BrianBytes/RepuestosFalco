import { nextTick, onMounted, reactive, ref } from 'vue';
import { api } from '../api.js';
import Icon from './Icon.js';

const MENSAJE_INICIAL = '¡MUY BUENAS EN QUE PUEDO AYUDARTE!';
const CHIPS = [
  '¿Puedo crear usuarios siendo admin?',
  '¿Cómo registro una preventa a crédito?',
  '¿Qué productos tienen stock bajo?',
  '¿Cómo registro un traspaso?',
];

// Burbuja flotante + panel de chat con la IA local (Ollama a traves del backend)
export default {
  name: 'AsistenteIA',
  components: { Icon },
  setup() {
    const abierto = ref(false);
    const mensajes = ref([{ rol: 'assistant', contenido: MENSAJE_INICIAL, meta: null }]);
    const texto = ref('');
    const enviando = ref(false);
    const estado = reactive({ revisado: false, disponible: false, modelo: 'qwen-coder-BrahianCastro:latest' });
    const bodyRef = ref(null);
    const inputRef = ref(null);

    async function consultarEstado() {
      try {
        const data = await api('/ia/estado');
        estado.disponible = !!data.disponible;
        estado.modelo = data.modelo || estado.modelo;
      } catch {
        estado.disponible = false;
      } finally {
        estado.revisado = true;
      }
    }

    function bajar() {
      nextTick(() => {
        const el = bodyRef.value;
        if (el) el.scrollTop = el.scrollHeight;
      });
    }

    function alternar() {
      abierto.value = !abierto.value;
      if (abierto.value) {
        consultarEstado();
        bajar();
        nextTick(() => {
          if (inputRef.value) inputRef.value.focus();
        });
      }
    }

    function cerrar() {
      abierto.value = false;
    }

    async function enviar(textoForzado) {
      const contenido = String(textoForzado ?? texto.value).trim();
      if (!contenido || enviando.value) return;

      mensajes.value.push({ rol: 'user', contenido, meta: null });
      texto.value = '';
      enviando.value = true;
      bajar();

      try {
        const historial = mensajes.value
          .map((m) => ({ role: m.rol, content: m.contenido }))
          .slice(-10);
        const data = await api('/ia/chat', { method: 'POST', body: { mensajes: historial } });
        mensajes.value.push({
          rol: 'assistant',
          contenido: data.respuesta,
          meta: { fuente: data.fuente, modelo: data.modelo },
        });
        estado.modelo = data.modelo || estado.modelo;
        if (data.fuente === 'ollama') estado.disponible = true;
        else if (data.fuente === 'local') estado.disponible = false;
      } catch (e) {
        estado.disponible = false;
        mensajes.value.push({
          rol: 'assistant',
          contenido: 'No pude procesar tu consulta en este momento: ' + e.message,
          meta: { fuente: 'error' },
        });
      } finally {
        enviando.value = false;
        bajar();
        nextTick(() => {
          if (inputRef.value) inputRef.value.focus();
        });
      }
    }

    function etiquetaMeta(m) {
      if (!m.meta) return '';
      if (m.meta.fuente === 'ollama') return 'Falco IA · ' + (m.meta.modelo || 'modelo local');
      if (m.meta.fuente === 'sistema') return 'Respuesta del sistema · datos actualizados';
      if (m.meta.fuente === 'local') return 'Respuesta local · sin conexión con Ollama';
      return 'Error de conexión';
    }

    onMounted(consultarEstado);

    return {
      abierto, mensajes, texto, enviando, estado, bodyRef, inputRef, chips: CHIPS,
      alternar, cerrar, enviar, etiquetaMeta,
    };
  },
  template: `
  <div>
    <button class="ia-fab" type="button" :aria-label="abierto ? 'Cerrar asistente Falco IA' : 'Abrir asistente Falco IA'" :aria-expanded="abierto" @click="alternar">
      <icon :name="abierto ? 'x' : 'bot'" :size="27" />
      <span class="ia-dot" :class="{ online: estado.disponible }"></span>
      <span class="ia-tip">Asistente Falco IA</span>
    </button>

    <section class="ia-panel" v-if="abierto" role="dialog" aria-label="Asistente Falco IA">
      <header class="ia-head">
        <div class="ia-avatar"><icon name="bot" :size="21" /></div>
        <div class="ia-head-text">
          <strong>FALCO IA</strong>
          <small>
            <span class="ia-status-dot" :class="{ online: estado.disponible }"></span>
            {{ !estado.revisado ? 'Verificando IA local…' : estado.disponible ? 'IA local conectada · ' + estado.modelo : 'Modo local sin conexión' }}
          </small>
        </div>
        <button class="icon-btn" type="button" aria-label="Cerrar asistente" @click="cerrar"><icon name="minimize" :size="18" /></button>
      </header>

      <div class="ia-body" ref="bodyRef">
        <div v-for="(m, i) in mensajes" :key="i" class="ia-row" :class="m.rol === 'user' ? 'user' : 'bot'">
          <div class="ia-msg">{{ m.contenido }}</div>
          <div class="ia-meta" v-if="m.rol === 'assistant' && m.meta">{{ etiquetaMeta(m) }}</div>
        </div>
        <div class="ia-typing" v-if="enviando" aria-label="Falco IA está escribiendo">
          <i></i><i></i><i></i>
          <span class="ia-typing-text">La IA local está pensando…</span>
        </div>
      </div>

      <div class="ia-chips">
        <button class="ia-chip" type="button" v-for="c in chips" :key="c" :disabled="enviando" @click="enviar(c)">{{ c }}</button>
      </div>

      <form class="ia-form" @submit.prevent="enviar()" autocomplete="off">
        <input ref="inputRef" class="input" type="text" v-model="texto" maxlength="800" placeholder="Escribe tu consulta…" aria-label="Mensaje para Falco IA" :disabled="enviando" />
        <button class="ia-send" type="submit" :disabled="enviando || !texto.trim()" aria-label="Enviar mensaje">
          <icon name="send" :size="17" />
        </button>
      </form>
    </section>
  </div>
  `,
};
