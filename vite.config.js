import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''))

  const localApi = {
    name: 'local-api-functions',
    configureServer(server) {
      server.middlewares.use('/api', async (req, res, next) => {
        const route = req.url?.split('?')[0]
        const modules = {
          '/enquiries': '/netlify/functions/enquiries.ts',
          '/whatsapp-link': '/netlify/functions/whatsapp-link.ts',
        }
        const modulePath = modules[route]
        if (!modulePath) return next()

        try {
          let body = ''
          for await (const chunk of req) {
            body += chunk
            if (Buffer.byteLength(body) > 12_000) break
          }
          const headers = Object.fromEntries(Object.entries(req.headers).map(([key, value]) => [key, Array.isArray(value) ? value.join(',') : value || '']))
          const { handler } = await server.ssrLoadModule(modulePath)
          const response = await handler({
            httpMethod: req.method || 'GET',
            headers,
            body: body || null,
            isBase64Encoded: false,
            path: `/api${route}`,
            rawUrl: `http://${req.headers.host}/api${route}`,
          }, {})
          res.statusCode = response?.statusCode || 500
          for (const [key, value] of Object.entries(response?.headers || {})) res.setHeader(key, String(value))
          res.end(response?.body || '')
        } catch {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ success: false, message: 'Local API error.' }))
        }
      })
    },
  }

  return {
  plugins: [react(), tailwindcss(), localApi],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/')) {
            return 'react-vendor';
          }
          if (id.includes('node_modules/framer-motion/')) {
            return 'motion-vendor';
          }
          if (id.includes('node_modules/gsap/')) {
            return 'gsap-vendor';
          }
          if (id.includes('node_modules/hls.js/')) {
            return 'hls-vendor';
          }
        },
      },
    },
  },
  server: {
    watch: {
      ignored: [
        '**/.chrome*/**',
        '**/.chrome-render/**',
        '**/.chrome-check/**',
        '**/*.tmp',
        '**/runtime-check.png',
      ],
    },
  },
  }
})
