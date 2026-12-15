import process from 'node:process';
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api': {
          target: env.VITE_DEV_GATEWAY_URL || 'http://localhost:8085',
          rewrite: path => path.replace(/^\/api(?=\/|$)/, ''),
          changeOrigin: true,
        },
      },
    },
  };
})
