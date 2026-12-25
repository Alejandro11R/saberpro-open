import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('lucide-react')) return 'vendor-icons';
            if (id.includes('react')) return 'vendor-react';
            return 'vendor';
          }
          if (
            id.includes('/src/data/questions/lecturaCritica') ||
            id.includes('/src/data/questions/razonamientoCuantitativo') ||
            id.includes('/src/data/questions/competenciasCiudadanas') ||
            id.includes('/src/data/questions/ingles')
          ) {
            return 'bank-genericas';
          }
          if (id.includes('/src/data/questions/')) {
            return 'bank-especificas';
          }
          if (id.includes('/src/data/guides/')) {
            return 'study-guides';
          }
        },
      },
    },
  },
});
