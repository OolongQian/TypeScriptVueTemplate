import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

const step = process.env.STEP ?? '1'

export default defineConfig({
  root: fileURLToPath(new URL(`./step-${step}`, import.meta.url)),
  plugins: [vue()],
})
