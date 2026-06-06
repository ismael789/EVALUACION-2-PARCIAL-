import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
tailwindcss()
export default defineConfig({
  base: '/ismael_salazar/',
  plugins: [
    react(),
    tailwindcss(),
  ],
})