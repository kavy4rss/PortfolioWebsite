import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  assetsInclude: ['**/*.JPG', '**/*.JPEG', '**/*.PNG', '**/*.WEBP'],
  build: {
    sourcemap: 'hidden',
    chunkSizeWarningLimit: 800,
    modulePreload: {
      resolveDependencies: (_filename, deps) =>
        deps.filter((dep) => !dep.includes('three-vendor')),
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          if (
            id.includes('/node_modules/three/') ||
            id.includes('\\node_modules\\three\\') ||
            id.includes('@react-three')
          ) {
            return 'three-vendor';
          }
          if (
            id.includes('/node_modules/framer-motion/') ||
            id.includes('\\node_modules\\framer-motion\\') ||
            id.includes('/node_modules/gsap/') ||
            id.includes('\\node_modules\\gsap\\')
          ) {
            return 'motion-vendor';
          }
          if (
            id.includes('/node_modules/react/') ||
            id.includes('\\node_modules\\react\\') ||
            id.includes('/node_modules/react-dom/') ||
            id.includes('\\node_modules\\react-dom\\') ||
            id.includes('/node_modules/react-router') ||
            id.includes('\\node_modules\\react-router') ||
            id.includes('react-helmet-async') ||
            id.includes('/node_modules/scheduler/') ||
            id.includes('\\node_modules\\scheduler\\')
          ) {
            return 'react-vendor';
          }
        },
      },
    },
  },
})
