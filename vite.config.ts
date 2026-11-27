import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  resolve: {
    alias: {
      '@core': resolve(__dirname, './src/core'),
      '@engine': resolve(__dirname, './src/engine'),
      '@gameplay': resolve(__dirname, './src/gameplay'),
      '@world': resolve(__dirname, './src/world'),
      '@ui': resolve(__dirname, './src/ui'),
      '@save': resolve(__dirname, './src/save'),
    },
  },
  server: {
    port: 3000,
    host: true,
    headers: {
      // Required for SharedArrayBuffer / WebAssembly threads in physics / WebGPU workers
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Embedder-Policy': 'require-corp',
    },
  },
  build: {
    target: 'esnext',
    assetsInlineLimit: 4096,
  },
});
