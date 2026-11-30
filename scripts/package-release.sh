#!/usr/bin/env bash
# EftuScript Closed-Source Release Packager (ZERO src/ compiler source files included!)
# Builds standalone double-clickable EftuIDE + CLI eftu + Desktop launcher + .tar.gz archive.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(dirname "$SCRIPT_DIR")"
VER=$("$ROOT/bin/eftu" --version | awk '{print $2}')
OS_NAME=$(uname -s | tr '[:upper:]' '[:lower:]')
ARCH_NAME=$(uname -m)
OUT="$ROOT/dist/eftuscript-$VER-$OS_NAME-$ARCH_NAME"
ARCHIVE="$ROOT/dist/EftuScript-$VER-$OS_NAME-$ARCH_NAME.tar.gz"

rm -rf "$ROOT/dist"/eftuscript-* "$ARCHIVE"
mkdir -p "$OUT"

# 1. CLI + Compiler binary
cp "$ROOT/bin/eftu" "$OUT/eftu"
strip --strip-all "$OUT/eftu" 2>/dev/null || true
chmod +x "$OUT/eftu"

# 2. Standalone double-clickable Native EftuIDE binary (zero terminal!)
"$ROOT/bin/eftu" build "$ROOT/examples/eftu_ide.eftu" "$OUT/EftuIDE" >/dev/null
strip --strip-all "$OUT/EftuIDE" 2>/dev/null || true
chmod +x "$OUT/EftuIDE"

# 3. Docs & Icon
cp "$ROOT/LICENSE" "$OUT/LICENSE"
cp "$ROOT/docs/SYNTAX.md" "$OUT/SYNTAX.md"
cp "$ROOT/assets/eftuscript.svg" "$OUT/eftuscript.svg"

# 4. Double-clickable .desktop launcher
cat > "$OUT/EftuIDE.desktop" << 'EOF'
[Desktop Entry]
Type=Application
Name=EftuIDE
Comment=EftuScript Code Editor
Exec=EftuIDE %F
Icon=eftuscript
Terminal=false
Categories=Development;IDE;TextEditor;
MimeType=text/plain;
StartupNotify=true
EOF
chmod +x "$OUT/EftuIDE.desktop"

# 5. One-click Linux Installer (CLI + Double-Clickable IDE + App Menu & Desktop Shortcut)
cat > "$OUT/install.sh" << 'EOF'
#!/usr/bin/env sh
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
DEST="$HOME/.local/bin"
APPS="$HOME/.local/share/applications"
ICONS="$HOME/.local/share/icons/hicolor/scalable/apps"
mkdir -p "$DEST" "$APPS" "$ICONS"

install -m 755 "$DIR/eftu" "$DEST/eftu"
install -m 755 "$DIR/EftuIDE" "$DEST/EftuIDE"
cp "$DIR/eftuscript.svg" "$ICONS/eftuscript.svg"

cat > "$APPS/EftuIDE.desktop" << DESK
[Desktop Entry]
Type=Application
Name=EftuIDE
Comment=EftuScript Code Editor
Exec=$DEST/EftuIDE %F
Icon=$ICONS/eftuscript.svg
Terminal=false
Categories=Development;IDE;TextEditor;
MimeType=text/plain;
StartupNotify=true
DESK
chmod +x "$APPS/EftuIDE.desktop"

if [ -d "$HOME/Desktop" ]; then
  cp "$APPS/EftuIDE.desktop" "$HOME/Desktop/EftuIDE.desktop"
  chmod +x "$HOME/Desktop/EftuIDE.desktop"
fi

case ":$PATH:" in
  *":$DEST:"*) ;;
  *) echo 'export PATH="$HOME/.local/bin:$PATH"' >> "$HOME/.bashrc" 2>/dev/null || true ;;
esac
echo "✓ EftuScript + EftuIDE installed!"
echo "  - CLI: $DEST/eftu"
echo "  - GUI: Double-click EftuIDE on Desktop or Application Menu!"
"$DEST/eftu" --version
EOF
chmod +x "$OUT/install.sh"

# 6. Clean Uninstaller
cat > "$OUT/uninstall.sh" << 'EOF'
#!/usr/bin/env sh
set -e
rm -f "$HOME/.local/bin/eftu" "$HOME/.local/bin/EftuIDE"
rm -f "$HOME/.local/share/applications/EftuIDE.desktop" "$HOME/Desktop/EftuIDE.desktop"
rm -f "$HOME/.local/share/icons/hicolor/scalable/apps/eftuscript.svg"
echo "✓ EftuScript + EftuIDE uninstalled."
EOF
chmod +x "$OUT/uninstall.sh"

# 7. Shareable tar.gz archive
tar -C "$ROOT/dist" -czf "$ARCHIVE" "$(basename "$OUT")"

echo "✓ Closed-source release ready: $OUT ($OS_NAME/$ARCH_NAME, 0% compiler source files!)"
ls -lh "$OUT"
ls -lh "$ARCHIVE"
