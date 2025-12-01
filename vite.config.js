import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

export default defineConfig({
  plugins: [svelte()],
  server: {
    port: 3000,
    proxy: {
      // 开发环境代理 API 请求到 KVectors 服务器
      '/collections': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      }
    }
  },
  build: {
    // 构建输出目录
    outDir: 'dist',
    // 生成相对路径的资源引用
    base: './',
    // 清空输出目录
    emptyOutDir: true,
  }
})
