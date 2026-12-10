import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Rutas relativas para que el sitio funcione tanto en Vercel
// como abriendo la carpeta dist en cualquier servidor estático.
export default defineConfig({
  plugins: [react()],
  base: './',
})
