#!/usr/bin/env bash
# EftuScript Windows x86_64 Closed-Source Installer Packager
# Requires: x86_64-w64-mingw32-gcc (install via: sudo apt install gcc-mingw-w64-x86-64)
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(dirname "$SCRIPT_DIR")"
VER=$("$ROOT/bin/eftu" --version | awk '{print $2}')
OUT="$ROOT/dist/EftuScript-$VER-Windows-x64"
ZIP_OUT="$ROOT/dist/EftuScript-$VER-Windows-x64.zip"

if ! command -v x86_64-w64-mingw32-gcc >/dev/null 2>&1; then
  echo "error: x86_64-w64-mingw32-gcc not found!"
  echo "Install it on Ubuntu/Debian/Mint with:"
  echo "  sudo apt update && sudo apt install -y gcc-mingw-w64-x86-64"
  exit 1
fi

rm -rf "$OUT" "$ZIP_OUT"
mkdir -p "$OUT"

emit_c() {
  local src_f="$1"
  local out_c="$2"
  printf 'import "%s/src/compiler.eftu"\nfs.write("%s", compile_file("%s"))\n' "$ROOT" "$out_c" "$src_f" > /tmp/eftu_emit_helper.eftu
  "$ROOT/bin/eftu" /tmp/eftu_emit_helper.eftu
  rm -f /tmp/eftu_emit_helper.eftu
}

# Compile Windows .ico resources: index 0 (ID 1) = App/IDE logo, index 1 (ID 2) = dedicated .eftu file icon
printf '1 ICON "%s/assets/eftuscript.ico"\n2 ICON "%s/assets/eftu_file.ico"\n' "$ROOT" "$ROOT" > /tmp/eftu_icon.rc
x86_64-w64-mingw32-windres /tmp/eftu_icon.rc -O coff -o /tmp/eftu_icon.res
rm -f /tmp/eftu_icon.rc

echo "[1/4] Cross-compiling eftu.exe (CLI + Compiler)..."
emit_c "$ROOT/src/eftuc.eftu" /tmp/eftu_win_cli.c
x86_64-w64-mingw32-gcc -O2 -w /tmp/eftu_win_cli.c /tmp/eftu_icon.res -lm -lws2_32 -lgdi32 -luser32 -o "$OUT/eftu.exe"
x86_64-w64-mingw32-strip --strip-all "$OUT/eftu.exe" 2>/dev/null || true
rm -f /tmp/eftu_win_cli.c

echo "[2/4] Cross-compiling EftuIDE.exe + Self-Contained Single-File EftuScript-Setup.exe..."
emit_c "$ROOT/examples/eftu_ide.eftu" /tmp/eftu_win_ide.c
x86_64-w64-mingw32-gcc -O2 -w -mwindows /tmp/eftu_win_ide.c /tmp/eftu_icon.res -lm -lws2_32 -lgdi32 -luser32 -o "$OUT/EftuIDE.exe"
x86_64-w64-mingw32-strip --strip-all "$OUT/EftuIDE.exe" 2>/dev/null || true
rm -f /tmp/eftu_win_ide.c

# Embed eftu.exe + EftuIDE.exe directly inside EftuScript-Setup.exe (true single-file Windows Setup!)
python3 - "$OUT/eftu.exe" "$OUT/EftuIDE.exe" /tmp/eftu_setup_payload.h << 'PYEOF'
import sys
cli_b = open(sys.argv[1], "rb").read()
ide_b = open(sys.argv[2], "rb").read()
with open(sys.argv[3], "w") as f:
    def dump(name, data):
        f.write(f"static const unsigned char {name}[{len(data)}] = {{\n")
        for i in range(0, len(data), 32):
            f.write(",".join(str(b) for b in data[i:i+32]) + ",\n")
        f.write("};\n")
    dump("EF_PAY_CLI", cli_b)
    dump("EF_PAY_IDE", ide_b)
print(f"Embedded payload header: cli={len(cli_b)}B, ide={len(ide_b)}B")
PYEOF

emit_c "$ROOT/examples/eftu_installer.eftu" /tmp/eftu_win_setup.c
x86_64-w64-mingw32-gcc -O2 -w -mwindows -DEFTU_SETUP_PAYLOAD -I/tmp /tmp/eftu_win_setup.c /tmp/eftu_icon.res -lm -lws2_32 -lgdi32 -luser32 -o "$OUT/EftuScript-Setup.exe"
x86_64-w64-mingw32-strip --strip-all "$OUT/EftuScript-Setup.exe" 2>/dev/null || true
rm -f /tmp/eftu_win_setup.c /tmp/eftu_setup_payload.h /tmp/eftu_icon.res

echo "[3/4] Writing Windows Double-Click Installer & Uninstaller..."
cp "$ROOT/LICENSE" "$OUT/LICENSE"
cp "$ROOT/docs/SYNTAX.md" "$OUT/SYNTAX.md"

cat > "$OUT/Install-EftuScript.bat" << 'EOF'
@echo off
title EftuScript 1.3.0 Installer
echo ============================================
echo   EftuScript + EftuIDE Windows Installer
echo ============================================
echo.

set "DEST=%LOCALAPPDATA%\EftuScript"
if not exist "%DEST%" mkdir "%DEST%"

copy /Y "%~dp0eftu.exe" "%DEST%\eftu.exe" >nul
copy /Y "%~dp0EftuIDE.exe" "%DEST%\EftuIDE.exe" >nul
copy /Y "%~dp0LICENSE" "%DEST%\LICENSE" >nul
copy /Y "%~dp0SYNTAX.md" "%DEST%\SYNTAX.md" >nul

echo [1/3] Adding EftuScript to User PATH...
powershell -NoProfile -Command "$p = [Environment]::GetEnvironmentVariable('Path', 'User'); if ($p -notlike '*%DEST%*') { [Environment]::SetEnvironmentVariable('Path', ($p.TrimEnd(';') + ';%DEST%'), 'User') }"

echo [2/3] Creating Desktop and Start Menu shortcuts for EftuIDE...
powershell -NoProfile -Command "$ws = New-Object -ComObject WScript.Shell; $d = [Environment]::GetFolderPath('Desktop'); $s = $ws.CreateShortcut($d + '\EftuIDE.lnk'); $s.TargetPath = '%DEST%\EftuIDE.exe'; $s.WorkingDirectory = $d; $s.Description = 'EftuScript Code Editor'; $s.Save(); $sm = [Environment]::GetFolderPath('Programs'); $s2 = $ws.CreateShortcut($sm + '\EftuIDE.lnk'); $s2.TargetPath = '%DEST%\EftuIDE.exe'; $s2.Save()"

echo [3/3] Registering .eftu file association and right-click Open in EftuIDE...
reg add "HKCU\Software\Classes\.eftu" /ve /d "EftuScript.File" /f >nul
reg add "HKCU\Software\Classes\EftuScript.File" /ve /d "EftuScript Source File" /f >nul
reg add "HKCU\Software\Classes\EftuScript.File\shell\open\command" /ve /d "\"%DEST%\EftuIDE.exe\" \"%%1\"" /f >nul
reg add "HKCU\Software\Classes\Directory\Background\shell\EftuIDE" /ve /d "Open with EftuIDE" /f >nul
reg add "HKCU\Software\Classes\Directory\Background\shell\EftuIDE\command" /ve /d "\"%DEST%\EftuIDE.exe\" \"%%V\"" /f >nul

echo.
echo [OK] EftuScript + EftuIDE installed successfully!
echo   - Double-click EftuIDE on your Desktop to start coding!
echo   - Or open a new terminal and run: eftu --version
echo.
pause
EOF

cat > "$OUT/Uninstall-EftuScript.bat" << 'EOF'
@echo off
title Uninstall EftuScript
set "DEST=%LOCALAPPDATA%\EftuScript"
if exist "%DEST%" rmdir /S /Q "%DEST%"
powershell -NoProfile -Command "$d = [Environment]::GetFolderPath('Desktop'); Remove-Item -Force ($d + '\EftuIDE.lnk') -ErrorAction SilentlyContinue; $sm = [Environment]::GetFolderPath('Programs'); Remove-Item -Force ($sm + '\EftuIDE.lnk') -ErrorAction SilentlyContinue"
reg delete "HKCU\Software\Classes\.eftu" /f >nul 2>&1
reg delete "HKCU\Software\Classes\EftuScript.File" /f >nul 2>&1
reg delete "HKCU\Software\Classes\Directory\Background\shell\EftuIDE" /f >nul 2>&1
echo [OK] EftuScript + EftuIDE uninstalled.
pause
EOF

echo "[4/4] Archiving Windows release zip..."
if command -v zip >/dev/null 2>&1; then
  (cd "$ROOT/dist" && zip -qr "$(basename "$ZIP_OUT")" "$(basename "$OUT")")
elif command -v 7z >/dev/null 2>&1; then
  (cd "$ROOT/dist" && 7z a -tzip "$ZIP_OUT" "$(basename "$OUT")" >/dev/null)
else
  python3 -c "import shutil; shutil.make_archive('$OUT', 'zip', '$ROOT/dist', '$(basename "$OUT")')"
fi

echo "✓ Windows x86_64 Installer ready: $ZIP_OUT (0% compiler source files!)"
ls -lh "$OUT"
ls -lh "$ZIP_OUT"
