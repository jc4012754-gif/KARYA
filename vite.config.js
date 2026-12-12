import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The frontend calls the API on the same origin ("/api"). Vite forwards
// those calls to the Express server, so the app works from any host name.
const apiProxy = {
  '/api': {
    target: 'http://127.0.0.1:8001',
    changeOrigin: true,
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 3000,
    strictPort: true,
    proxy: apiProxy,
  },
  preview: {
    host: true,
    port: 3000,
    proxy: apiProxy,
  },
})
