import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2022',
    sourcemap: false,
    cssCodeSplit: true,
    rollupOptions: {
      output: { manualChunks: { react: ['react', 'react-dom'] } },
    },
  },
  server: {
    port: 5173,
    // In dev the contact form posts to the Worker started with `npm run dev:worker` (port 8787).
    proxy: { '/api': 'http://127.0.0.1:8787' },
  },
});
