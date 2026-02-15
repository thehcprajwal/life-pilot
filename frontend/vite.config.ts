import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig({
  base: '/', // Explicitly set base path to root
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 8080,
    host: '0.0.0.0'
  },
  build: {
    // Optimize for production and S3 deployment
    target: 'es2020',
    minify: 'terser',
    sourcemap: false, // Disable sourcemaps to reduce bundle size
    rollupOptions: {
      output: {
        // Optimize chunk splitting for better caching
        manualChunks: {
          vendor: ['vue', 'vue-router', 'pinia'],
          ui: ['vuetify'],
          supabase: ['@supabase/supabase-js'],
          utils: ['axios']
        },
        // Add hash to filenames for cache busting
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]'
      }
    },
    // Optimize bundle size
    chunkSizeWarningLimit: 1000,
    assetsInlineLimit: 4096, // Inline small assets as base64
  },
  // Enable gzip compression
  esbuild: {
    drop: ['console', 'debugger'], // Remove console.log in production
  }
})
