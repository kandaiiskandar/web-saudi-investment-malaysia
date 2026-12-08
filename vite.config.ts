import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works from any folder on Hostinger (public_html or a subfolder).
export default defineConfig({
  base: './',
  plugins: [react()],
})
