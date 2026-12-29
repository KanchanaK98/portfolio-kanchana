import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base, so the same build works on Netlify and in a subfolder.
export default defineConfig(({ mode, isSsrBuild }) => ({
  base: './',
  plugins: [react()],
  // The sandbox preview has no server, so files in public/ (the CV) are left out of it.
  publicDir: mode === 'sandbox' || isSsrBuild ? false : 'public',
}))
