import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base relativo: o build abre em qualquer pasta ou subcaminho; jogar.html é o jogo demonstração
export default defineConfig({
  plugins: [react()],
  base: './',
  build: { rollupOptions: { input: { main: 'index.html', jogar: 'jogar.html' } } },
})
