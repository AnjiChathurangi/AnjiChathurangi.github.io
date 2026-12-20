import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
    // Hide embedded floating dock by default while preserving auth and DevTools features
    embeddedVisibility: 'hidden',
  },
  plugins: [react(), tailwindcss()],
})
