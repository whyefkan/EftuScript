#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
ICON_SRC="$PROJECT_DIR/assets/eftuscript.svg"

MIME_DIR="$HOME/.local/share/mime"
ICON_DIR="$HOME/.local/share/icons/hicolor/scalable/mimetypes"

mkdir -p "$MIME_DIR/packages" "$ICON_DIR"

# 1. Register .eftu MIME type
cat <<'EOF' > "$MIME_DIR/packages/eftuscript.xml"
<?xml version="1.0" encoding="UTF-8"?>
<mime-info xmlns="http://www.freedesktop.org/standards/shared-mime-info">
  <mime-type type="text/x-eftuscript">
    <comment>EftuScript Source File</comment>
    <comment xml:lang="tr">EftuScript Kaynak Dosyası</comment>
    <sub-class-of type="text/plain"/>
    <glob pattern="*.eftu"/>
    <icon name="text-x-eftuscript"/>
  </mime-type>
</mime-info>
EOF

# 2. Install SVG icon for text-x-eftuscript
cp "$ICON_SRC" "$ICON_DIR/text-x-eftuscript.svg"

# 3. Update MIME and icon caches
update-mime-database "$MIME_DIR"
if command -v gtk-update-icon-cache >/dev/null 2>&1; then
  gtk-update-icon-cache -f -t "$HOME/.local/share/icons/hicolor" 2>/dev/null || true
fi

echo "EftuScript (.eftu) MIME tipi ve dosya ikonu başarıyla kuruldu!"
