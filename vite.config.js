import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

function vcardMimePlugin() {
  const applyHeader = (req, res, next) => {
    if (req.url && req.url.split('?')[0].endsWith('.vcf')) {
      res.setHeader('Content-Type', 'text/vcard; charset=utf-8')
    }
    next()
  }

  return {
    name: 'vcard-mime-header',
    configureServer(server) {
      server.middlewares.use(applyHeader)
    },
    configurePreviewServer(server) {
      server.middlewares.use(applyHeader)
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/V_CLICKZ/' : '/',
  plugins: [react(), vcardMimePlugin()],
}))
