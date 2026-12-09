import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from https://<user>.github.io/feel-vs-beat/
export default defineConfig({
  base: '/feel-vs-beat/',
  plugins: [react()],
});
