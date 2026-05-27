import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'url'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react({
      // Use automatic JSX runtime for smaller bundles
      jsxRuntime: 'automatic',
    }),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL('./src', import.meta.url)),
      // Force all imports of `three` to resolve to the single package copy
      three: fileURLToPath(new URL('./node_modules/three', import.meta.url)),
    },
    // Ensure the bundler treats `three` as a deduplicated package
    dedupe: ['three'],
  },
  build: {
    target: 'es2020',
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-gsap': ['gsap'],
          'vendor-three': ['three', '@react-three/fiber', '@react-three/drei'],
          'vendor-icons': ['lucide-react'],
        },
      },
    },
    cssCodeSplit: true,
    sourcemap: false,
    chunkSizeWarningLimit: 600,
    // Compress assets
    assetsInlineLimit: 4096,
  },
  esbuild: {
    drop: ['console', 'debugger'],
  },
  // Optimize dependency pre-bundling
  optimizeDeps: {
    include: ['react', 'react-dom', 'gsap', 'clsx', 'lucide-react'],
  },
  // Dev server settings
  server: {
    open: true,
    host: true,
  },
})
