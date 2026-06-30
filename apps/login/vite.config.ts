import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Monorepo dedupe:此 app 用 React 19,而 @qijenchen/design-system 的 React peer
  // 在 workspace root 解析到 18 → 兩份 React 副本 = "Invalid hook call"。強制所有
  // react / react-dom import 收斂到本 app 的單一副本(標準 monorepo consumer 修法)。
  resolve: {
    dedupe: ['react', 'react-dom'],
  },
})
