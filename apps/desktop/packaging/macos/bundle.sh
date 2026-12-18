#!/usr/bin/env bash
# 建置並打包 macOS 版 OpenCut.app，輸出到 target/bundle/：
#   OpenCut.app、OpenCut-<版本>-macos.dmg、OpenCut-<版本>-macos.zip
#
#   bash apps/desktop/packaging/macos/bundle.sh              # 只建置本機架構
#   bash apps/desktop/packaging/macos/bundle.sh --universal  # Apple 晶片 + Intel 通用版
#
# 可用的環境變數：
#   OPENCUT_BUNDLE_ID       App 識別碼（預設 app.opencut.desktop）
#   OPENCUT_SIGN_IDENTITY   程式碼簽署身分（預設 "-"，即本機臨時簽署）
#   MACOSX_DEPLOYMENT_TARGET 最低支援的 macOS 版本（預設 11.0）
set -euo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
root="$(cd "$here/../../../.." && pwd)"
cd "$root"

export MACOSX_DEPLOYMENT_TARGET="${MACOSX_DEPLOYMENT_TARGET:-11.0}"
bundle_id="${OPENCUT_BUNDLE_ID:-app.opencut.desktop}"
sign_identity="${OPENCUT_SIGN_IDENTITY:--}"
version="$(sed -n 's/^version *= *"\(.*\)"/\1/p' Cargo.toml | head -n 1)"
[[ -n "$version" ]] || { echo "無法從 Cargo.toml 讀取版本號" >&2; exit 1; }

host="$(rustc -vV | sed -n 's/^host: //p')"
case "${1:-}" in
  --universal) targets=(aarch64-apple-darwin x86_64-apple-darwin) ;;
  "") targets=("$host") ;;
  *) echo "未知的參數：$1（只支援 --universal）" >&2; exit 2 ;;
esac

binaries=()
for target in "${targets[@]}"; do
  if [[ "$target" != "$host" ]] && command -v rustup >/dev/null; then
    rustup target add "$target"
  fi
  echo "==> 建置 $target"
  cargo build --release -p opencut-desktop --target "$target"
  binaries+=("target/$target/release/opencut-desktop")
done

out="target/bundle"
app="$out/OpenCut.app"
echo "==> 組裝 $app"
rm -rf "$app"
mkdir -p "$app/Contents/MacOS" "$app/Contents/Resources"
lipo -create "${binaries[@]}" -output "$app/Contents/MacOS/OpenCut"
cp "$here/AppIcon.icns" "$app/Contents/Resources/AppIcon.icns"
sed -e "s|@VERSION@|$version|g" \
    -e "s|@BUNDLE_ID@|$bundle_id|g" \
    -e "s|@MIN_MACOS@|$MACOSX_DEPLOYMENT_TARGET|g" \
    "$here/Info.plist" > "$app/Contents/Info.plist"
plutil -lint "$app/Contents/Info.plist" >/dev/null

echo "==> 簽署（身分：${sign_identity}）"
if [[ "$sign_identity" == "-" ]]; then
  codesign --force --sign - "$app"
else
  codesign --force --options runtime --timestamp --sign "$sign_identity" "$app"
fi
codesign --verify --strict "$app"

echo "==> 產生 zip 與 dmg"
zip_path="$out/OpenCut-$version-macos.zip"
dmg_path="$out/OpenCut-$version-macos.dmg"
rm -f "$zip_path" "$dmg_path"
ditto -c -k --keepParent "$app" "$zip_path"

staging="$(mktemp -d)"
trap 'rm -rf "$staging"' EXIT
cp -R "$app" "$staging/"
ln -s /Applications "$staging/應用程式"
hdiutil create -quiet -volname "OpenCut" -srcfolder "$staging" -fs HFS+ -format UDZO "$dmg_path"

echo
echo "完成："
echo "  ${app}（$(lipo -archs "$app/Contents/MacOS/OpenCut")）"
echo "  $zip_path"
echo "  $dmg_path"
