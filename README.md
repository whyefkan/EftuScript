<div align="center">

<img src="website/assets/eftu-mascot.png" alt="Eftu — Official EftuScript Mascot" width="185" />

# EftuScript `v1.3.0`

**Write like a scripting language. Ship like native machine code. Zero dependencies.**

*A fast, independent, 100% self-hosted programming language created by **Efkan Tunç** — shipping a Turbo Bytecode VM, AOT Native compiler, pure ~407-byte x86_64 ELF64 backend, Zero-Java Android APK/AAB mobile builder, 46 built-in modules, a 5,357 FPS software 3D rasterizer, and a 17 MB RAM desktop IDE (`EftuIDE`) with Live Mobile Preview in a single toolchain.*

[![Release](https://img.shields.io/badge/release-v1.3.0-4f46e5?style=flat-square)](https://github.com/whyefkan/EftuScript/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/whyefkan/EftuScript/total?label=downloads&color=4f46e5&style=flat-square)](https://github.com/whyefkan/EftuScript/releases)
[![License](https://img.shields.io/badge/license-Apache--2.0-059669?style=flat-square)](LICENSE)
[![Author](https://img.shields.io/badge/author-Efkan%20Tun%C3%A7-0f172a?style=flat-square)](TRADEMARK.md)
[![Modules](https://img.shields.io/badge/stdlib-46%20modules-4f46e5?style=flat-square)](#46-built-in-standard-modules)
[![Tests](https://img.shields.io/badge/tests-41%2F41%20passing-059669?style=flat-square)](#benchmarks--verification)

<br />

[![Download for Windows](https://img.shields.io/badge/Download%20for%20Windows%20(x64)-EftuScript--Setup.exe-4f46e5?style=for-the-badge&logo=windows)](https://github.com/whyefkan/EftuScript/releases/latest/download/EftuScript-Setup.exe)
&nbsp;
[![Download for Linux](https://img.shields.io/badge/Download%20for%20Linux%20(x64)-622%20KB%20.tar.gz-0f172a?style=for-the-badge&logo=linux)](https://github.com/whyefkan/EftuScript/releases/latest/download/EftuScript-1.3.0-linux-x86_64.tar.gz)

[Official Website & Wiki](https://whyefkan.github.io/EftuScript/) · [Releases](https://github.com/whyefkan/EftuScript/releases) · [Syntax Guide](docs/SYNTAX.md) · [Contributing](#contributing)

</div>

---

## Why EftuScript?

Most languages force a trade-off: **fast to write** or **fast to run**. EftuScript refuses both compromises — and refuses bloated runtimes.

- **100% Self-Hosted, 0% Third-Party Dependencies** — The lexer, parser, Turbo Bytecode VM, AOT compiler, Mark-and-Sweep GC, and Pure x86_64 ELF64 machine-code backend are all written in EftuScript itself.
- **Run Instantly or Compile to Metal** — Execute immediately in the Zero-GCC Turbo Bytecode VM, compile to `-O3` native binaries, emit ~407-byte static x86_64 ELF64 executables with zero libc, or export `.so`/`.dll` libraries for C/C++ engines.
- **Batteries Actually Included (46 Modules)** — HTTP server & client, TCP sockets, SHA-256/HMAC, JSON/CSV/TOML/INI, embedded DB & KV store, multi-threading, native X11/Win32/Android GUI, `mobile` API, 2D sprites, Z-buffered 3D rasterizer, and audio — no package manager hell.
- **Built-in `EftuIDE` (17 MB RAM) + Live Mobile Preview** — Frameless TrueType desktop editor with Light/Dark themes, 7 languages, instant `F5` run, 6–17 ms live Android phone preview with 1-click APK build, and official auto-updater.

<div align="center">
  <img src="website/assets/ide-dark.png" alt="EftuIDE Dark Theme" width="840" />
</div>

---

## A Taste of EftuScript

### Clean Syntax, Structs & Functional Blocks
```eftu
struct Player { name, hp, speed }

impl Player {
    fn heal(self, amount: int) {
        self.hp = math.clamp(self.hp + amount, 0, 100)
    }
}

p = Player("Efkan", 75, 4.5)
p.heal(15)

scores = [12, 48, 95, 30]
top = scores.filter { |s| s >= 30 }.map { |s| s * 2 }

print("{p.name} HP: {p.hp} | Top: {top} (sum={top.sum()})")
```

### Zero-Dependency Native GUI, 3D Rasterizer & Audio
```eftu
win = gui.window("EftuScript 3D", 640, 360)
c   = gui.canvas(640, 360)

while gui.is_open(win) {
    ev = gui.poll(win)
    if not ev.open or gui.key_down(win, "ESC") { break }

    gui.clear(c, 0x0F172A)
    gui.zclear(c)
    gui.tri3d(c, 320, 60, 2.0, 200, 300, 2.0, 440, 300, 2.0, 0x4F46E5)
    gui.present(win, c)
    time.sleep(16)
}
gui.close(win)
gui.free(c)
```

### Built-in Web Server & Pattern Routing
```eftu
fn handle(req) {
    m = router.match("/api/users/:id", req.path)
    if m.ok {
        return {"status": 200, "body": json.encode({"user_id": m.params["id"]})}
    }
    return {"status": 200, "body": "EftuScript HTTP Server"}
}

http.serve(8080, handle)
```

### Embed EftuScript Inside C / C++ / Game Engines
```bash
eftu build --lib engine_logic.eftu ./libengine_logic.so
# Generates ./libengine_logic.so + ./libengine_logic.so.h (EftuVM C ABI + JSON bridge)
```

---

## Quick Start

```bash
eftu init my_app && cd my_app                # Create a new project
eftu main.eftu                               # Run instantly (Zero-GCC Turbo Bytecode VM)
eftu ide                                     # Launch built-in EftuIDE
eftu check main.eftu                         # Static syntax, const & type checker
eftu fmt --write main.eftu                   # Format source code

# Build Targets
eftu build app.eftu ./my_app                 # Smart native build
eftu build --aot app.eftu ./my_app_aot       # Maximum-speed -O3 AOT binary
eftu build --native app.eftu ./my_app_x64    # Pure x86_64 ELF64 (~407 B, 0% C / 0% libc)
eftu build --bundle app.eftu ./my_app_bin    # Standalone Zero-GCC bundle
eftu build --lib app.eftu ./libapp.so        # Shared library + C/C++ header
eftu build --android app.eftu MyApp          # Zero-Java Android NativeActivity APK project
eftu build --android-aab app.eftu MyApp      # Google Play Android App Bundle (.aab) project
eftu build --installer app.eftu MyApp        # Branded 5-step GUI Setup Wizard
eftu update                                  # Update from official GitHub releases
```

---

## Benchmarks & Verification

| Engine / Workload | Result | Notes |
|---|---:|---|
| **AOT Native (`fib(30)`)** | **6.1 ms** | **68× faster** than early v0.8 AST-VM |
| **Turbo Bytecode VM (`fib(30)`)** | **89.4 ms** | Zero-GCC threaded bytecode dispatch |
| **Software 3D Rasterizer (`gui.tri3d`)** | **5,357 FPS** | 300 frames (3,600 Z-buffered tris @ 320×240, 0% GPU) |
| **Pure ELF64 (`--native` Hello World)** | **~407 B** | Direct x86_64 machine code, zero libc |
| **Automated Test Suites (`scripts/verify.sh`)** | **41 / 41** | 100% passing (VM + AOT + 9 ELF64 + Embed + Android + Stress) |

---

## 46 Built-in Standard Modules

`fs` · `path` · `os` · `sys` · `env` · `proc` · `time` · `gc` · `gui` · `ui` · `mobile` · `audio` · `term` · `cli` · `http` · `tcp` · `net` · `router` · `url` · `query` · `json` · `csv` · `toml` · `ini` · `db` · `kv` · `crypto` · `rand` · `uuid` · `base64` · `hex` · `task` · `sync` · `cache` · `queue` · `re` · `text` · `fmt` · `tmpl` · `diff` · `table` · `math` · `stats` · `valid` · `args` · `log`

---

## Contributing

Contributions are welcome! Whether it's a bug fix, performance improvement, stdlib enhancement, test case, or documentation update:

1. Fork the repository and create a feature branch (`git checkout -b feat/my-improvement`).
2. Make your changes and verify everything passes with `./scripts/rebuild.sh && ./scripts/verify.sh` (**41/41 suites**).
3. Open a Pull Request with a clear summary of what changed and why.

All contributions submitted to this repository are licensed under the project's [Apache License 2.0](LICENSE).

---

## License, Commercial Use & Author

- **Author & Creator:** **Efkan Tunç** ([@whyefkan](https://github.com/whyefkan))
- **Open-Source & Commercial Use:** EftuScript's source code and toolchain are open-source under the **[Apache License 2.0](LICENSE)**. You are **100% free** to use EftuScript for personal, educational, open-source, and **commercial projects** — build, distribute, and sell your own apps, games, engines, and services with **zero royalties**.
- **Brand & Trademarks:** The official **EftuScript** and **EftuIDE** names, official logo, and **Eftu** mascot remain the exclusive trademark rights of **Efkan Tunç**. See [TRADEMARK.md](TRADEMARK.md) for details.
