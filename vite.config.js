import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@services': path.resolve(__dirname, 'src/services'),
      "@": path.resolve(__dirname, "src"),
      '@presentation': '/src/presentation',
    },
  },
  server: {
    proxy: {
      '/api': 'http://localhost:8080', 
    },
  },
  // Ajout de la configuration d'optimisation des dépendances
  optimizeDeps: {
    include: [
      'react-helmet-async',
      'react-router-dom',
      'react-hot-toast',
      'i18next',
      'react-i18next',
      'i18next-browser-languagedetector'
    ],
    force: true // Force la réoptimisation
  }
});