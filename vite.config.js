import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // The 3D vendor code is large but only downloads with the lazy-loaded hero.
  build: { chunkSizeWarningLimit: 1000 },
})
