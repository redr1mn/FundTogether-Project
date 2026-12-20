import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, normalizePath } from 'vite'

// Inline public/fundtogether-logo.svg without importing from /public/ (which Vite warns against),
// keeping the single SVG file in public/ so it stays served at /fundtogether-logo.svg.
const logoPath = normalizePath(fileURLToPath(new URL('./public/fundtogether-logo.svg', import.meta.url)))
const logoId = 'virtual:fundtogether-logo'
const resolvedLogoId = '\0' + logoId

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'fundtogether-logo',
      resolveId(id) {
        if (id === logoId) return resolvedLogoId
      },
      load(id) {
        if (id === resolvedLogoId) {
          this.addWatchFile(logoPath)
          return `export default ${JSON.stringify(readFileSync(logoPath, 'utf8'))}`
        }
      },
      handleHotUpdate({ file, server }) {
        if (normalizePath(file) !== logoPath) return
        const mod = server.moduleGraph.getModuleById(resolvedLogoId)
        if (mod) return [mod]
      },
    },
  ],
  server: { port: 5173, strictPort: true },
})
