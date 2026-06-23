import { defineConfig } from 'vite';

// Single-page vanilla app. No framework — keeps the bundle tiny and fast.
export default defineConfig({
  base: '/',
  build: {
    target: 'es2018',
    outDir: 'dist',
    sourcemap: false,
  },
});
