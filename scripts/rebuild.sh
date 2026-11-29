#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(dirname "$SCRIPT_DIR")"

echo "[EftuScript] Self-compiling compiler from selfhost/eftuc.eftu (0% Go)..."
"$ROOT/bin/eftu" build --aot "$ROOT/selfhost/eftuc.eftu" "$ROOT/bin/eftu_next"
"$ROOT/bin/eftu_next" build --aot "$ROOT/selfhost/eftuc.eftu" "$ROOT/bin/eftu"
rm -f "$ROOT/bin/eftu_next"
chmod +x "$ROOT/bin/eftu"

echo "[EftuScript] Verifying self-hosted binary..."
"$ROOT/bin/eftu" --version
"$ROOT/bin/eftu" "$ROOT/examples/bootstrap_test.eftu" >/dev/null
echo "[EftuScript] Rebuild & verification complete!"
