import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // INGRID_LAUNCH=1 -> production build for https://ingridtransport.ca/ (base '/', Cloudflare Pages); default = preview
  base: process.env.INGRID_LAUNCH === '1' ? '/' : '/ingrid-transport-preview/',
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsDir: 'a',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/gsap')) return 'gsap'
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react'
        },
      },
    },
  },
})
