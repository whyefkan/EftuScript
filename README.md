<div align="center">

<img src="website/assets/eftu-mascot.png" alt="Eftu — Official EftuScript Mascot" width="200" />

# EftuScript `v1.1.1`

**The next-generation scripting language.**
*Fast, clean, 100% self-hosted — with 44 built-in modules, a 17 MB RAM desktop IDE (`EftuIDE`), pure ~407-byte x86_64 ELF64 output, and one-command GUI app installers.*

[![Release](https://img.shields.io/badge/release-v1.1.1-4f46e5?style=flat-square)](https://github.com/whyefkan/EftuScript/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/whyefkan/EftuScript/total?label=downloads&color=4f46e5&style=flat-square)](https://github.com/whyefkan/EftuScript/releases)
[![License](https://img.shields.io/badge/code-Apache--2.0-059669?style=flat-square)](LICENSE)
[![Brand](https://img.shields.io/badge/brand-Efkan%20Tun%C3%A7-0f172a?style=flat-square)](TRADEMARK.md)
[![Modules](https://img.shields.io/badge/stdlib-44%20modules-4f46e5?style=flat-square)](#44-built-in-standard-modules)
[![Tests](https://img.shields.io/badge/tests-38%2F38%20passing-059669?style=flat-square)](#benchmarks--verified-tests)

<br />

### Direct Downloads

[![Download for Windows](https://img.shields.io/badge/Download%20for%20Windows%20(x64)-EftuScript--Setup.exe-4f46e5?style=for-the-badge&logo=windows)](https://github.com/whyefkan/EftuScript/releases/latest/download/EftuScript-Setup.exe)
&nbsp;
[![Download for Linux](https://img.shields.io/badge/Download%20for%20Linux%20(x64)-577%20KB%20.tar.gz-0f172a?style=for-the-badge&logo=linux)](https://github.com/whyefkan/EftuScript/releases/latest/download/EftuScript-1.1.1-linux-x86_64.tar.gz)

</div>

---

## Why EftuScript?

- **Zero External Dependencies** — A single ~1.3 MB binary ships the compiler, Turbo Bytecode VM, 44 standard modules, and native GUI engine.
- **100% Self-Hosted** — Lexer, parser, VMs, AOT compiler, and pure x86_64 ELF64 backend are all written in EftuScript itself.
- **Built-in `EftuIDE` (17 MB RAM)** — Ships with its own frameless TrueType code editor featuring Light & Dark themes, 7 interface languages, and instant `F5` run.
- **One-Command App Installers** — Run `eftu build --installer app.eftu MyApp` to generate a modern 5-step, 7-language Windows Setup Wizard for your own apps.
- **Embeddable Anywhere** — Compile any `.eftu` file to `.so` / `.dll` with an auto-generated native header.

<div align="center">
  <img src="website/assets/ide-dark.png" alt="EftuIDE Dark Theme" width="840" />
</div>

---

## Quick Start

```eftu
# hello.eftu — Clean, readable EftuScript
fn greet(name: str) -> str = "Hello, {name}!"

nums = [10, 20, 30, 40]
doubled = nums.map { |x| x * 2 }

print(greet("Eftu"))
print("Sum: {nums.sum()} | Doubled: {doubled}")
3.times { |i| print("Step {i + 1}") }
```

```bash
# Create a new project
eftu init my_app && cd my_app

# Run instantly (Zero-GCC Turbo Bytecode VM)
eftu main.eftu

# Open the built-in EftuIDE
eftu ide

# Compile targets
eftu build app.eftu ./my_app                 # Smart native build
eftu build --native app.eftu ./my_app_x64    # Pure x86_64 ELF64 (~407 B, 0% libc)
eftu build --bundle app.eftu ./my_app_bin    # Standalone Zero-GCC bundle
eftu build --installer app.eftu MyApp        # Branded 5-step GUI Setup Wizard
eftu build --lib logic.eftu ./liblogic.so    # Shared library + C header
```

---

## Benchmarks & Verified Tests

| EftuScript Engine | `fib(30)` Time | Speedup vs v0.8 |
|---|---:|---:|
| **EftuScript 1.1.1 — AOT Native** | **6.1 ms** | **68× faster** |
| **EftuScript 1.1.1 — Turbo Bytecode VM** | **89.4 ms** | **4.7× faster** |
| EftuScript v1.0 — Bytecode VM v1 | 165.0 ms | 2.5× faster |
| EftuScript v0.8 — Early AST-VM | 420.0 ms | 1× baseline |

| Target Format | Hello-World Size | Requirements |
|---|---:|---|
| **Pure ELF64 (`--native`)** | **~407 B** | Nothing — 100% static x86_64 |
| **AOT Native (`--aot`)** | **~17 KB** | System `libc`/`libm` + `cc` at build time |
| **Standalone Bundle (`--bundle`)** | **~615 KB** | System `libc`/`libm` (Zero-GCC) |
| **Full Toolchain + EftuIDE** | **1.3 MB** | Ready out of the box |

All **38 automated verification test suites** in [`tests/`](tests/) pass 100% via `./scripts/verify.sh`, including self-hosting Stage-1 → Stage-2 compiler bootstrap verification.

---

## 44 Built-in Standard Modules

`fs` · `path` · `os` · `sys` · `env` · `proc` · `time` · `gc` · `gui` · `ui` · `term` · `cli` · `http` · `tcp` · `net` · `router` · `url` · `query` · `json` · `csv` · `toml` · `ini` · `db` · `kv` · `crypto` · `rand` · `uuid` · `base64` · `hex` · `task` · `sync` · `cache` · `queue` · `re` · `text` · `fmt` · `tmpl` · `diff` · `table` · `math` · `stats` · `valid` · `args` · `log`

---

## Story & Creator

Created by **Efkan Tunç** (born 2007). After two earlier language experiments (*Ekansy* and *BiBies*), **EftuScript** was born from a personal memory and built through persistence into a fast, lightweight, independent programming language.

## License & Brand Rights

- **Source Code:** Open-source under the [Apache License 2.0](LICENSE).
- **Name, Brand & Commercial Rights:** The names **EftuScript** and **EftuIDE**, the official logo, the **Eftu** mascot, official distribution, advertising, and sponsorship rights belong exclusively to **Efkan Tunç**. See [TRADEMARK.md](TRADEMARK.md).
