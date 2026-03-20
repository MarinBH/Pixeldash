import { defineConfig } from 'vite';

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    port: 3000,
    open: false,
  },
  build: {
    target: 'es2022',
  },
});
