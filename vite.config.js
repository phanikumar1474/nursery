import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

function plantsManifestPlugin() {
  const targetDir = path.resolve(__dirname, 'public/img/public/public')
  const generate = () => {
    if (!fs.existsSync(targetDir)) return
    const files = fs
      .readdirSync(targetDir)
      .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))

    const plants = files.map((file, idx) => {
      const base = file.replace(/\.[^/.]+$/, '')
      const spaced = base.replace(/[-_]+/g, ' ').trim()
      const name = spaced
        .split(/\s+/)
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ')

      return {
        id: idx + 1,
        filename: file,
        name,
        src: `/img/public/public/${file}`
      }
    })

    const outputPath = path.resolve(__dirname, 'src/plantsManifest.js')
    const code = `// Auto-generated manifest from public/img/public/public\nexport const PLANTS_FROM_DIR = ${JSON.stringify(plants, null, 2)};\n`
    fs.writeFileSync(outputPath, code, 'utf-8')
  }

  return {
    name: 'plants-manifest-plugin',
    buildStart() {
      generate()
    },
    configureServer(server) {
      generate()
      server.watcher.add(targetDir)
      server.watcher.on('all', (event, filePath) => {
        if (filePath.startsWith(targetDir)) {
          generate()
        }
      })
    }
  }
}

export default defineConfig({
  plugins: [react(), plantsManifestPlugin()],
  base: './',
  server: {
    host: true,
    allowedHosts: true,
  },
  preview: {
    host: true,
    port: 4185,
    allowedHosts: true,
  }
})
