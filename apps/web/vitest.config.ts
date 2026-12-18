import { defineConfig } from 'vitest/config'
import viteReact from '@vitejs/plugin-react'

// 測試使用獨立設定，不載入 vite.config.ts 中的 TanStack Start 與 Cloudflare 外掛：
// 這些外掛只在建置網站時需要，在 vitest 中載入會導致啟動失敗。
export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [viteReact()],
  test: {
    environment: 'jsdom',
    // 目前專案還沒有測試檔，沒有測試時視為通過。
    passWithNoTests: true,
  },
})
