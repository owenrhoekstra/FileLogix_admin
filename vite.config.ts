import { defineConfig } from 'vite'
import RubyPlugin from 'vite-plugin-ruby'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  resolve: {
    dedupe: ['vue', 'vue-router'],
    conditions: ['browser'],
  },
  plugins: [
    RubyPlugin(),
    vue(),
    tailwindcss()
  ],
  server: {
    host: "0.0.0.0",
    port: 3036,
    strictPort: true,
    hmr: {
      host: "orh-home-server.tailac3f56.ts.net",
      protocol: "wss",
      clientPort: 443
    }
  }
})