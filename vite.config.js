import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from https://<user>.github.io/snowshoe-site/ on GitHub Pages.
// Change base to '/' if the site moves to a custom domain.
export default defineConfig({
  base: '/snowshoe-site/',
  plugins: [react()],
})
