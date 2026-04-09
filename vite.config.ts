import { defineConfig, loadEnv } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const booksResource = env.VITE_BOOKS_RESOURCE || 'livros'
  const crudcrudApiUrl =
    env.VITE_CRUDCRUD_API_URL ||
    (env.VITE_CRUDCRUD_API_BASE
      ? `${env.VITE_CRUDCRUD_API_BASE.replace(/\/+$/, '')}/${booksResource}`
      : '')

  return {
    plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
    server: {
      proxy: {
        '/api': {
          target: crudcrudApiUrl,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },
  }
})
