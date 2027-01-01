import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        pipeline: resolve(import.meta.dirname, 'index.html'),
        blueprint: resolve(import.meta.dirname, 'blueprint.html'),
        editorial: resolve(import.meta.dirname, 'editorial.html'),
        terminal: resolve(import.meta.dirname, 'terminal.html'),
        poster: resolve(import.meta.dirname, 'poster.html')
      }
    }
  }
});
