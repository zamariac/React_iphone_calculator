import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: "https://zamariac.github.io/React_iphone_calculator/React_iphone_calculator/",
  plugins: [react()],
})
