<table width="100%">
  <tr>
    <td align="left" width="120">
      <img src="https://assets.opencut.app/branding/symbol.svg" alt="OpenCut 標誌" width="100" />
    </td>
    <td align="right">
      <h1>OpenCut</h1>
      <h3 style="margin-top: -10px;">免費、開源的影片編輯器，支援網頁、桌面與行動裝置。</h3>
    </td>
  </tr>
</table>

[![Discord](https://img.shields.io/discord/1386309140057690133?label=Discord&logo=discord&logoColor=fff&color=5865F2&style=flat)](https://discord.gg/zmR9N35cjK)
[![X](https://img.shields.io/badge/follow-%40opencutapp-000?logo=x&logoColor=fff&style=flat)](https://x.com/opencutapp)
[![License: MIT](https://img.shields.io/badge/license-MIT-green?style=flat)](LICENSE)

## 目前狀態

**OpenCut 正在從頭重寫。** 即將推出的內容：

- 編輯器 API
- 一流的第三方外掛支援（得益於以外掛為優先的架構）
- 以同一套程式碼（Rust 核心）支援桌面、行動裝置與瀏覽器
- MCP 伺服器（供 AI 代理使用）
- 無頭模式（自動化、批次算圖）
- 編輯器內建的腳本分頁

舊版仍可在 [opencut-app/opencut-classic](https://github.com/opencut-app/opencut-classic) 取得，現階段建議使用該版本。[opencut.app](https://opencut.app) 目前仍執行經典版；重寫版在正式接手之前，會放在 [new.opencut.app](https://new.opencut.app)。

## 開發

如果還沒安裝 [proto](https://moonrepo.dev/proto)，請先安裝：

**Linux、macOS、WSL：**

```sh
bash <(curl -fsSL https://moonrepo.dev/install/proto.sh)
```

**Windows（PowerShell）：**

```powershell
irm https://moonrepo.dev/install/proto.ps1 | iex
```

如果 shim 無法執行，請允許目前使用者執行本機腳本：

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

在儲存庫根目錄執行：

```sh
proto use    # 安裝 .prototools 中鎖定版本的工具
```

```sh
moon run editor:dev    # localhost:3000（線上影片編輯器）
moon run web:dev       # localhost:5173
moon run api:dev       # localhost:8787
moon run desktop:dev   # 請參閱 apps/desktop/README.md
```

### 線上影片編輯器（apps/editor）

`apps/editor` 是從 [opencut-classic](https://github.com/opencut-app/opencut-classic) 移植的完整影片編輯器，已翻成繁體中文，並改成不需要伺服器的靜態網站。專案與媒體都存放在瀏覽器裡，不必登入，打開網頁就能剪輯。建議使用 Chrome。

推送到 `main` 且 `apps/editor` 有變更時，「網頁部署（GitHub Pages）」workflow 會自動建置並發布到 <https://han0717-game.github.io/hanOpenCut/>。在本機產生相同的靜態網站：

```sh
cd apps/editor
bun install
NEXT_PUBLIC_BASE_PATH=/hanOpenCut bun run build   # 輸出到 apps/editor/out
```

與經典版相比，移除了需要後端的功能：帳號登入、資料庫、部落格、音效搜尋與意見回饋。

## 參與貢獻

架構仍在設計中，目前暫不接受外部貢獻。如果想追蹤進度、發問或單純來聊聊，歡迎[加入 Discord](https://discord.gg/zmR9N35cjK) 或[建立 issue](https://github.com/opencut-app/opencut/issues)。

## 贊助商

OpenCut 獲得相信開源創作工具的企業支持。

- [**fal.ai**](https://fal.ai?utm_source=github-opencut&utm_campaign=oss)：集圖像、影片與音訊生成模型於一處。

想讓你的標誌出現在這裡？請來信 [sponsor@opencut.app](mailto:sponsor@opencut.app)。

## 授權條款

[MIT](LICENSE)
