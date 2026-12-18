# OpenCut 桌面版

以 [GPUI](https://www.gpui.rs) 打造。

> [!WARNING]
> 仍在非常早期的階段，目前只會開啟一個視窗。

## 執行

Rust 版本鎖定在儲存庫根目錄的 `.prototools` 中（執行 `proto use` 即可安裝）。

```sh
moon run desktop:dev     # cargo run
moon run desktop:check   # cargo check
moon run desktop:build   # cargo build --release
```

第一次建置會從原始碼編譯 GPUI，需要一段時間。根目錄的 `Cargo.lock` 已納入版本控制。

## 打包

### macOS（.app）

```sh
moon run desktop:bundle-macos
# 或：bash apps/desktop/packaging/macos/bundle.sh --universal
```

會在 `target/bundle/` 產生通用版（Apple 晶片 + Intel）的 `OpenCut.app`，以及可供分享的 `.dmg` 與 `.zip`。

- 預設使用本機臨時簽署，在自己的電腦上可直接開啟。分享給別人時，對方第一次開啟需在「系統設定 → 隱私權與安全性」中允許；要避免這個步驟，需以 Apple 開發者帳號簽署並公證（設定 `OPENCUT_SIGN_IDENTITY`）。
- App 識別碼預設為 `app.opencut.desktop`，可用 `OPENCUT_BUNDLE_ID` 變更。
- 圖示來源為 `brand/marks/icon.svg`，打包用的 `packaging/macos/AppIcon.icns` 由它產生。

### Windows（.exe）與 macOS 自動建置

由 GitHub Actions 的「桌面版打包」workflow（`.github/workflows/desktop-release.yml`）在 macOS 與 Windows 主機上建置：

- 在 GitHub 的 Actions 分頁手動執行，可下載建置成品。
- 推送 `v` 開頭的標籤（例如 `git tag v0.1.0 && git push origin v0.1.0`），會自動建立 Release 並附上安裝檔。

## 平台需求

- **macOS**：Xcode 命令列工具（Metal 算繪器）。
- **Windows**：不需要額外的相依套件（Win32 + DirectWrite）。
- **Linux**：透過 Vulkan（Blade）算繪，視窗系統使用 Wayland 或 X11（兩者預設皆啟用）。所需系統套件（以 Debian/Ubuntu 套件名稱為例）：`libvulkan1` 與可正常運作的 Vulkan 驅動程式、`libwayland-dev`、`libx11-xcb-dev`、`libxkbcommon-x11-dev`、`libfontconfig-dev`，以及 C 工具鏈和 `cmake`。
- **WSL2/WSLg**：若有 XWayland 會自動使用。GPUI 0.2.2 需要 `xdg_wm_base` v2–5，而 WSLg 只提供 v1。
