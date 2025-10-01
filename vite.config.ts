import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  
  // Base path configuration
  // เปลี่ยนเป็นชื่อ repository ของคุณบน GitHub
  // ตัวอย่าง: ถ้า repository ชื่อ 'family-care-app' ให้ใช้ '/family-care-app/'
  // ถ้าใช้ custom domain หรือ root domain ให้ใช้ '/'
  base: process.env.VITE_BASE_PATH || '/family-care-app/',
  
  // Build configuration
  build: {
    outDir: 'dist',
    sourcemap: true,
    // Optimize chunks
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'ui-components': [
            './components/ui/button',
            './components/ui/card',
            './components/ui/input',
          ],
        },
      },
    },
  },
  
  // Development server configuration
  server: {
    port: 3000,
    open: true,
    host: true,
  },
  
  // Preview server configuration
  preview: {
    port: 4173,
    host: true,
  },
  
  // Resolve configuration
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  
  // Environment variables prefix
  envPrefix: 'VITE_',
});
