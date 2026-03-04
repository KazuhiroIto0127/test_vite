import { defineConfig } from 'vite'
import RubyPlugin from 'vite-plugin-ruby'
import vue from '@vitejs/plugin-vue'
import vue2 from '@vitejs/plugin-vue2'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const vue2Compiler = require('./app/frontend/main/node_modules/vue/compiler-sfc')
const vue3Compiler = require('./app/frontend/admin/node_modules/vue/compiler-sfc')
const rootDir = path.dirname(fileURLToPath(import.meta.url))
const vue2Runtime = path.resolve(rootDir, 'app/frontend/main/node_modules/vue/dist/vue.runtime.esm.js')
const vue3Runtime = path.resolve(rootDir, 'app/frontend/admin/node_modules/vue/dist/vue.runtime.esm-bundler.js')

export default defineConfig({
  plugins: [
    {
      name: 'scoped-vue-resolver',
      enforce: 'pre',
      resolveId(id, importer) {
        if (id !== 'vue' || !importer) return null
        if (importer.includes('/app/frontend/main/')) return vue2Runtime
        if (importer.includes('/app/frontend/admin/')) return vue3Runtime
        return null
      },
    },
    RubyPlugin(),
    vue2({
      include: [/app\/frontend\/main\/.*\.vue$/],
      compiler: vue2Compiler,
    }),
    vue({
      include: [/app\/frontend\/admin\/.*\.vue$/],
      compiler: vue3Compiler,
    }),
  ],
})
