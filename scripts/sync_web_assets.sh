#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
IOS_WEB="$ROOT_DIR/wrappers/ios/SanskritGurukula/WebApp"
IOS_ICON="$ROOT_DIR/wrappers/ios/SanskritGurukula/Assets.xcassets/AppIcon.appiconset"
ANDROID_WEB="$ROOT_DIR/wrappers/android/app/src/main/assets/www"
ANDROID_MIPMAP="$ROOT_DIR/wrappers/android/app/src/main/res/mipmap-xxxhdpi"

sync_web_tree() {
  local dest="$1"
  rm -rf "$dest"
  mkdir -p "$dest"

  cp "$ROOT_DIR/index.html" "$dest/"
  cp "$ROOT_DIR/manifest.webmanifest" "$dest/"
  cp "$ROOT_DIR/sw.js" "$dest/"
  cp -R "$ROOT_DIR/css" "$dest/"
  cp -R "$ROOT_DIR/js" "$dest/"
  cp -R "$ROOT_DIR/assets" "$dest/"
  cp -R "$ROOT_DIR/audio" "$dest/"

  # Strip Python cache or OS junk if present
  find "$dest" -name ".DS_Store" -delete
}

echo "Syncing Sanskrit Gurukula web bundle..."
sync_web_tree "$IOS_WEB"
sync_web_tree "$ANDROID_WEB"

mkdir -p "$IOS_ICON" "$ANDROID_MIPMAP"
cp "$ROOT_DIR/assets/icons/icon-1024.png" "$IOS_ICON/icon-1024.png"
cp "$ROOT_DIR/assets/icons/icon-192.png" "$ANDROID_MIPMAP/ic_launcher.png"
cp "$ROOT_DIR/assets/icons/icon-512-maskable.png" "$ANDROID_MIPMAP/ic_launcher_round.png"

echo "Done:"
echo "  iOS WebApp:     $IOS_WEB"
echo "  Android assets: $ANDROID_WEB"
