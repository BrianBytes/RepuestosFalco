import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const raizProyecto = path.dirname(fileURLToPath(import.meta.url));
const raizFrontend = path.join(raizProyecto, 'public');

// El codigo Vue actual usa plantillas dentro de objetos JS (sin archivos .vue),
// por eso se empaqueta con la version completa de Vue que incluye el compilador
// de plantillas en tiempo de ejecucion.
const vueCompleto = path.join(raizProyecto, 'node_modules', 'vue', 'dist', 'vue.esm-bundler.js');

export default defineConfig({
  root: raizFrontend,
  publicDir: false,
  base: '/',
  define: {
    __VUE_OPTIONS_API__: 'true',
    __VUE_PROD_DEVTOOLS__: 'false',
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false',
  },
  resolve: {
    alias: {
      vue: vueCompleto,
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: false,
      },
    },
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
  },
  build: {
    outDir: path.join(raizProyecto, 'dist'),
    emptyOutDir: true,
    sourcemap: false,
    target: 'es2020',
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/[name]-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
  },
});
