import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Use environment variable for backend URL, fallback to localhost
const backendUrl = process.env.VITE_BACKEND_URL || 'http://localhost:5000';

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: '0.0.0.0', // Allow external access
    port: 5173, // Specify port
    proxy: {
      '/api': {
        target: backendUrl,
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  },
  plugins: [react()],
})
