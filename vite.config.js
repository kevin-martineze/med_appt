import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    minify: true, // Minify JS and CSS (Vite 8 uses Oxc)
    cssCodeSplit: true, // Extract CSS into separate files
    sourcemap: false, // No source maps in production
  },
})
