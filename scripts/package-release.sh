#!/usr/bin/env bash
# EftuScript Closed-Source Release Packager (ZERO src/ compiler source files included!)
# Platform-honest: packages ONLY the native binary & verified installer for the host OS/arch.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(dirname "$SCRIPT_DIR")"
VER=$("$ROOT/bin/eftu" --version | awk '{print $2}')
OS_NAME=$(uname -s | tr '[:upper:]' '[:lower:]')
ARCH_NAME=$(uname -m)
OUT="$ROOT/dist/eftuscript-$VER-$OS_NAME-$ARCH_NAME"

rm -rf "$ROOT/dist"/eftuscript-*
mkdir -p "$OUT"

cp "$ROOT/bin/eftu" "$OUT/eftu"
strip --strip-all "$OUT/eftu" 2>/dev/null || true
cp "$ROOT/LICENSE" "$OUT/LICENSE"
cp "$ROOT/docs/SYNTAX.md" "$OUT/SYNTAX.md"
cp "$ROOT/assets/eftuscript.svg" "$OUT/eftuscript.svg"

cat > "$OUT/install.sh" << 'EOF'
#!/usr/bin/env sh
set -e
DEST="$HOME/.local/bin"
mkdir -p "$DEST"
cp "$(dirname "$0")/eftu" "$DEST/eftu"
chmod +x "$DEST/eftu"
case ":$PATH:" in
  *":$DEST:"*) ;;
  *) echo 'export PATH="$HOME/.local/bin:$PATH"' >> "$HOME/.bashrc" 2>/dev/null || true ;;
esac
echo "✓ EftuScript installed to $DEST/eftu"
"$DEST/eftu" --version
EOF
chmod +x "$OUT/install.sh"

cat > "$OUT/uninstall.sh" << 'EOF'
#!/usr/bin/env sh
set -e
rm -f "$HOME/.local/bin/eftu"
echo "✓ EftuScript uninstalled."
EOF
chmod +x "$OUT/uninstall.sh"

echo "✓ Closed-source release ready: $OUT ($OS_NAME/$ARCH_NAME, 0% compiler source files!)"
ls -lh "$OUT"
