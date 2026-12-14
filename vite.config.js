import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  base: './',
  plugins: [react()],
  resolve: {
    alias: {
      '@': `${root}src`,
      '@components': `${root}src/components`
    }
  },
  build: {
    rollupOptions: {
      input: ['index.html', 'schedule.html', 'tickets.html', 'about.html']
    }
  }
});
