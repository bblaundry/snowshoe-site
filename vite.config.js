import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative asset paths so the same build works on GitHub Pages
// (served from /snowshoe-site/) and on Cloudflare at snowshoepartners.com
// (served from the root).
export default defineConfig({
  base: './',
  plugins: [react()],
})
