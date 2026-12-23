import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-motion': ['framer-motion', 'gsap', 'lenis'],
          'vendor-charts': ['recharts'],
          'vendor-three': ['three'],
        },
      },
    },
  },
});
