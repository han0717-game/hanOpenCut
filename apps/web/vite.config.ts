import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { cloudflare } from '@cloudflare/vite-plugin'

// 兩種建置方式：
//   bun run build        → Cloudflare Worker（預設）
//   bun run build:pages  → GitHub Pages 靜態網站（OPENCUT_TARGET=pages）：每一頁預先算繪成 HTML，
//                          網址前綴取自 PAGES_BASE（預設 /hanOpenCut/）
// 用環境變數而非 --mode 判斷：預先算繪時啟動的預覽伺服器會重新讀取設定，但不會帶上 --mode。
const config = defineConfig(() => {
  const pages = process.env.OPENCUT_TARGET === 'pages'

  return {
    base: pages ? (process.env.PAGES_BASE ?? '/hanOpenCut/') : '/',
    resolve: { tsconfigPaths: true },
    plugins: [
      devtools(),
      ...(pages ? [] : [cloudflare({ viteEnvironment: { name: 'ssr' } })]),
      tailwindcss(),
      tanstackStart(
        pages
          ? {
              pages: [{ path: '/' }, { path: '/editor' }],
              prerender: {
                enabled: true,
                crawlLinks: true,
                // 輸出 editor.html 而非 editor/index.html，GitHub Pages 會把 /editor 對應到它。
                autoSubfolderIndex: false,
              },
            }
          : {},
      ),
      viteReact(),
    ],
  }
})

export default config
