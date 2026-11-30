import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// 相对路径 base：同时兼容 github.io 子路径与自定义域名根路径部署。
export default defineConfig({
  base: './',
  plugins: [vue()],
  server: {
    port: 5173,
    host: true,
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    target: 'es2020',
  },
})