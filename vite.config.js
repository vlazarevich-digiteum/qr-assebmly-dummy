import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative asset paths so dist/ works from file://, a subfolder, or any host.
  base: './',
  server: {
    port: 5173,
  },
});
