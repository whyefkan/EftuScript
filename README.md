# EftuScript 1.1.0

> Hafif, hızlı, güvenli, **%100 kendi diliyle yazılmış (self-hosted)**, **Gerçek Thread-Safe Mark-and-Sweep GC**, **Threaded Turbo Bytecode VM**, **Saf x86_64 ELF64 (%0 C / %0 GCC / %0 libc)**, **Lua-tarzı C/C++ Gömme API'si**, **%0 3. Parti Çapraz Platform GUI/UI Motoru (Linux X11 + Windows Win32)** ve **44 yerleşik standart kütüphaneli** kararlı sürüm.

## Çalıştırma Modları ve Sistem Gereksinimleri (Şeffaf Özet)
- **VM (`eftu dosya.eftu`) & Bundle (`--bundle`)**: Harici derleyici (**%0 GCC**) ve 3. parti paket gerektirmez; yalnızca standart işletim sistemi `libc`/`libm` kullanır.
- **Saf Native (`--native`)**: **%0 C, %0 GCC, %0 libc** — doğrudan Linux x86_64 ELF64 makine kodu üretir.
- **Maksimum Hız AOT (`--aot`) & C/C++ Kütüphane (`--lib`)**: Sistemdeki `cc`/`gcc`/`clang` ile derler (`cc` yoksa `eftu build` otomatik `--bundle`'a düşer).
- **HTTPS**: Sistemdeki `libssl` kütüphanesini çalışma anında `dlopen` ile yükler ve TLS sertifikasını doğrular; SHA-256 / HMAC-SHA256 ise %100 yerleşiktir (`%0 OpenSSL`).

## Hızlı Başlangıç

```bash
# Anında çalıştır (Sıfır GCC, dahili VM)
eftu examples/hello.eftu

# Etkileşimli REPL
eftu

# Akıllı derleme (C derleyici varsa ~17 KB #1 hızlı AOT, yoksa %0 GCC bundle)
eftu build examples/full_power.eftu ./app
./app

# Her zaman %0 GCC tek parça bundle (~615 KB, 42 modül, ~5 ms)
eftu build --bundle examples/full_power.eftu ./app_bundle

# %0 C / %0 GCC / %0 Linker / %0 libc saf x86_64 ELF64 binary (~407–650 byte!)
eftu build --native examples/native_x64_fib.eftu ./fib_x64
./fib_x64

# Maksimum hızda AOT native binary (gerçek paralel pthread + HTTP sunucu)
eftu build --aot examples/server.eftu ./server

# C/C++/Oyun Motoru paylaşımlı kütüphanesi (.so + .h) üret
eftu build --lib examples/game_math.eftu ./libgame.so

# Proje oluştur, test çalıştır, sistem kontrolü & yerel OS installer paketle
eftu init myapp
eftu test tests/v081_audit_fixes_test.eftu
eftu package examples/hello.eftu mytool
eftu doctor
```

## Çalıştırma Modları & Teknik Şeffaflık

| Mod | Komut | Boyut | Bağımlılık | `task.spawn` Davranışı |
|---|---|---|---|---|
| **Zero-GCC VM** | `eftu file.eftu` | ~615 KB (`eftu`) | Sistem `libc`/`libm` (+ hedef sistemin varsayılan C çalışma zamanı) | Deterministik sıralı çalıştırma |
| **Zero-GCC Bundle** | `eftu build --bundle` | ~615 KB | Sistem `libc`/`libm` (+ hedef sistemin varsayılan C çalışma zamanı) | Deterministik sıralı çalıştırma |
| **Pure ELF64** | `eftu build --native` | **~407–650 B** | **%0 dinamik bağımlılık (tamamen statik)** | Linux x86_64 saf makine kodu |
| **AOT Native** | `eftu build --aot` | **~17 KB** | Sistem `libc`/`libm` + derlemede `cc` | **Gerçek paralel OS thread (`pthread`)** |

## Kendi Kendini Yeniden Derleme & Doğrulama

```bash
./scripts/rebuild.sh
./scripts/verify.sh
./scripts/package-release.sh
```

## Proje Yapısı

- `src/` — %100 EftuScript ile yazılmış Lexer, Parser, VM, Bytecode VM, ELF64 Backend, Diagnostics, Pure Stdlib ve Derleyici
- `bin/` — Bağımsız `eftu` derleyici ve çalışma zamanı (~615 KB; strip edilmiş dağıtım ~595 KB)
- `assets/` — Minimalist vektörel EftuScript logosu (`eftuscript.svg`)
- `editors/vscode-eftuscript/` — VS Code `.eftu` renklendirme eklentisi
- `examples/` — CLI, HTTP sunucu, pure x86_64 ELF64 ve C++ entegrasyon örnekleri
- `tests/` — Otomatik doğrulama test paketi
- `docs/` — Güncel söz dizimi ve 42 modül rehberi (`SYNTAX.md`)

## Lisans

Kapalı kaynak — Tüm hakları saklıdır. Detaylar için [LICENSE](LICENSE) dosyasına bakın.
