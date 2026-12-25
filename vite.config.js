import fs from 'node:fs'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const VIRTUAL_PUBLIC_IMAGES_ID = 'virtual:public-images'
const RESOLVED_VIRTUAL_PUBLIC_IMAGES_ID = `\0${VIRTUAL_PUBLIC_IMAGES_ID}`

function collectPublicImages(rootDir) {
  const publicDir = path.resolve(rootDir, 'public')
  const imagesDir = path.join(publicDir, 'images')
  const files = []

  if (!fs.existsSync(imagesDir)) {
    return files
  }

  const walk = (dir) => {
    const entries = fs.readdirSync(dir, { withFileTypes: true })
    for (const entry of entries) {
      if (entry.name.startsWith('.')) {
        continue
      }
      const fullPath = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        walk(fullPath)
      } else if (entry.isFile()) {
        files.push(path.relative(publicDir, fullPath).split(path.sep).join('/'))
      }
    }
  }

  walk(imagesDir)
  return files.sort()
}

function publicImagesPlugin() {
  let rootDir = process.cwd()

  return {
    name: 'portfolio-public-images',
    configResolved(config) {
      rootDir = config.root
    },
    resolveId(id) {
      if (id === VIRTUAL_PUBLIC_IMAGES_ID) {
        return RESOLVED_VIRTUAL_PUBLIC_IMAGES_ID
      }
      return undefined
    },
    load(id) {
      if (id !== RESOLVED_VIRTUAL_PUBLIC_IMAGES_ID) {
        return undefined
      }
      const images = collectPublicImages(rootDir)
      return `export const availablePublicImages = new Set(${JSON.stringify(images)});\n`
    },
    configureServer(server) {
      const imagesDir = path.resolve(rootDir, 'public', 'images')
      if (fs.existsSync(imagesDir)) {
        server.watcher.add(imagesDir)
      }
      const invalidate = (filePath) => {
        if (!filePath.includes(`${path.sep}public${path.sep}images`)) {
          return
        }
        const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_PUBLIC_IMAGES_ID)
        if (mod) {
          server.moduleGraph.invalidateModule(mod)
          server.ws.send({ type: 'full-reload' })
        }
      }
      server.watcher.on('add', invalidate)
      server.watcher.on('unlink', invalidate)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: './',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
    // Hide embedded floating dock by default while preserving auth and DevTools features
    embeddedVisibility: 'hidden',
  },
  plugins: [react(), tailwindcss(), publicImagesPlugin()],
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/react-router-dom/') ||
            id.includes('node_modules/react-router/')
          ) {
            return 'react-vendor'
          }
          if (
            id.includes('node_modules/motion/') ||
            id.includes('node_modules/framer-motion/')
          ) {
            return 'motion-vendor'
          }
          return undefined
        },
      },
    },
  },
})
