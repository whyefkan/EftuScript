/* EftuScript website — English (source) dictionary.
   Values may contain simple inline HTML (<b>, <code>, <br>). Keep tags intact when translating. */
window.EFTU_I18N = window.EFTU_I18N || {};
EFTU_I18N.en = {
  /* ---------- common / nav ---------- */
  lang_name: "English",
  announce_pill: "NEW",
  announce_txt: "EftuScript 1.1.1 is here — EftuIDE, native Setup Wizard & meet Eftu, our new mascot!",
  announce_cta: "See what's new",
  nav_home: "Home", nav_features: "Features", nav_playground: "Playground", nav_bench: "Benchmarks", nav_ide: "EftuIDE",
  bench_eyebrow: "Benchmarks & Tests",
  bench_h: "Our own evolution. <span class=\"accent\">Measured & verified.</span>",
  bench_p: "Every release of EftuScript pushes our own compiler faster and leaner — verified across 38 automated test suites.",
  b1_h: "EftuScript Speed Evolution — fib(30)", b1_tag: "68× faster", b1_sub: "Comparing our own engines from v0.8 AST-VM to v1.1.1 Turbo Bytecode VM and AOT Native.",
  b2_h: "EftuScript Output Size by Target", b2_tag: "From 407 B", b2_sub: "Our own distribution formats for a Hello-World program — pick what fits your project.",
  bt_h: "Automated Verification Suites", bt_sum: "38 / 38 Suites Passed",
  t1_d: "Overflow guards, string UAF safety, AOT bool & fs.exists",
  t2_d: "Pure x86_64 ELF64 machine code (0% C / 0% GCC / 0% libc)",
  t3_d: "Structs, impl, closures, match & Mark-and-Sweep GC",
  t4_d: "Threaded Turbo Bytecode VM opcodes & runtime speed",
  t5_d: "23 security fuzzing & runtime hardening checks",
  t6_d: "All 44 stdlib modules, RFC 8259 JSON & SHA-256",
  t7_d: "Native Win32/X11 frameless GUI & TrueType UI widgets",
  t8_d: "Stage-1 → Stage-2 self-hosted compiler SHA-256 match",
  nav_stdlib: "Stdlib", nav_download: "Download", nav_wiki: "Wiki", nav_mascot: "Mascot",
  search_ph: "Search docs…", search_btn: "Search",
  theme_toggle: "Toggle theme",
  copied: "Copied to clipboard!",
  dl_soon: "Download button is ready — attach your release URL here!",
  back_top: "Back to top",

  /* ---------- hero ---------- */
  hero_tag: "v1.1.1",
  hero_badge: "EftuScript 1.1.1 • Next-Generation Scripting",
  hero_title_1: "The next-generation",
  hero_title_2: "scripting language.",
  hero_sub: "EftuScript is a fast, clean and independent programming language built from the ground up. Write readable code, build native desktop apps, web servers and one-click installers — with <b>zero external dependencies</b>.",
  story_eyebrow: "Our Story & Creator",
  story_h: "Born from longing, built through <span class=\"accent\">persistence.</span>",
  story_p1: "EftuScript carries a deeply personal story in its very name. It was born from the initials of its creator, <b>Efkan Tunç</b>, and someone he met in his final year of high school — two unforgettable months that remained the brightest memory of his life, followed by a loss and longing he turned into creation.",
  story_p2: "Instead of giving up, that longing became fuel. Over two years of relentless experiments, setbacks, and late nights — helped by the rise of modern AI tools — what began as a personal promise evolved into a fast, lightweight, embeddable language tested in real projects.",
  story_cap: "\"Every line of EftuScript carries a memory — built so others can create with ease and speed.\"",
  j1_t: "Attempt #1", j1_h: "Ekansy", j1_p: "The first language experiment. Reached bootstrapping into itself before getting tangled in complex bugs.",
  j2_t: "Attempt #2", j2_h: "BiBies", j2_p: "A year later, a second fresh start with sharper ideas — eventually paused after another hard battle with errors.",
  j3_t: "Today • v1.1.1", j3_h: "EftuScript", j3_p: "Built with experience, perseverance, and modern AI tooling — a lightweight, fast, embeddable language powering real apps.",
  cr_role: "Creator & Founder", cr_born: "Born 2007",
  cr_bio: "Since childhood, Efkan Tunç dreamed of building his own operating system, game engine, games, and programming language. He achieved most of those dreams — building his own games, game engine, and even experimenting with a custom Linux distribution — before pouring everything he learned into creating EftuScript.",
  lic_eyebrow: "Open Source & Brand Rights",
  lic_h: "Open to build with. <span class=\"accent\">Protected in identity.</span>",
  lic_p: "EftuScript is proudly open-source so developers everywhere can learn, inspect, and build freely — while its brand, name, and official identity remain exclusively with its creator.",
  lic1_h: "Open Source Code (Apache-2.0)", lic1_p: "The language and runtime source code are open for everyone to read, learn from, and use in personal or commercial software.",
  lic1_1: "Free to use, study, and build applications with",
  lic1_2: "Transparent compiler, VM, and standard library",
  lic1_3: "Community bug reports and contributions welcome",
  lic2_h: "Brand, Name & Commercial Rights", lic2_p: "All trademark, official distribution, sponsorship, and advertising rights belong exclusively to Efkan Tunç.",
  lic2_1: "Creator & Sole Owner: Efkan Tunç",
  lic2_2: "The names \"EftuScript\", \"EftuIDE\", logo & Eftu mascot are reserved",
  lic2_3: "Official releases, partnerships & advertising require permission",
  footer_copy: "© 2026 EftuScript by Efkan Tunç. Code Open Source • Brand & Name Rights Reserved.",
  phil1_h: "Simplicity First", phil1_p: "Code should read like clear thought. No boilerplate, no cryptic symbols — just clean syntax anyone can learn in minutes.",
  phil2_h: "Zero Bloat, Full Control", phil2_p: "Every kilobyte matters. Our entire desktop IDE runs in 17 MB of RAM, and native binaries start at just 407 bytes.",
  phil3_h: "Everything Under One Roof", phil3_p: "Compiler, virtual machine, 44 standard modules, desktop GUI engine, EftuIDE and app installer builder — all crafted as one.",
  phil4_h: "Carve Your Own Path", phil4_p: "Built independently from the ground up, EftuScript stands on its own feet and empowers you to ship your own creations anywhere.",
  hero_dl_detect: "Download for",
  hero_dl_sub: "v1.1.1 • 64-bit",
  hero_dl_other: "Other platforms",
  hero_docs: "Read the docs",
  hero_cmd_hint: "Start a project in seconds",
  hero_meta_1: "1.3 MB single binary",
  hero_meta_2: "Built-in EftuIDE",
  hero_meta_3: "0% external dependencies",
  chip1_t: "Self-hosted", chip1_s: "compiler in EftuScript",
  chip2_t: "17 MB RAM", chip2_s: "full desktop IDE",
  chip3_t: "~407 bytes", chip3_s: "pure ELF64 binary",
  chip4_t: "44 modules", chip4_s: "batteries included",
  platforms_title: "Runs natively on & embeds into",

  /* ---------- stats ---------- */
  st_1_l: "EftuIDE memory footprint", st_2_l: "Built-in stdlib modules",
  st_3_l: "Third-party dependencies", st_4_l: "Self-hosted toolchain",

  /* ---------- playground ---------- */
  pg_eyebrow: "Playground",
  pg_h: "Clean syntax. <span class=\"accent\">Native speed.</span>",
  pg_p: "Readable, expressive and built for modern software. Pick an example and hit Run.",
  pg_run: "Run", pg_copy: "Copy", pg_output: "Output", pg_ready: "Press Run to execute the example…",
  pg_d_hello: "Functions with optional types, string interpolation and clean block loops.",
  pg_d_gui: "A frameless native desktop window in 12 lines — rendered directly on the OS.",
  pg_d_server: "A JSON API server with the built-in <code>http</code> and <code>router</code> modules.",
  pg_d_match: "Pattern matching, structs with <code>impl</code> methods and closures.",
  pg_d_native: "Compiled straight to x86_64 machine code — zero external compilers required.",

  /* ---------- pipeline ---------- */
  pipe_eyebrow: "One toolchain",
  pipe_h: "One source file. <span class=\"gradient-text\">Five targets.</span>",
  pipe_p: "The whole compiler is written in EftuScript. From the same <code>.eftu</code> file you can run instantly, bundle, compile to C-speed AOT, emit raw ELF64 machine code or produce an embeddable library.",
  pipe_src: "Source", pipe_front: "Front-end", pipe_front_s: "lexer → parser → AST",
  t_vm: "Turbo Bytecode VM", t_vm_s: "instant run, zero GCC",
  t_bundle: "Standalone Bundle", t_bundle_s: "single file, ~5 ms start",
  t_aot: "AOT Native", t_aot_s: "C -O3 speed, real pthreads",
  t_elf: "Pure ELF64", t_elf_s: "0% C / GCC / libc",
  t_lib: "Shared Library", t_lib_s: ".so / .dll + C header",
  t_inst: "GUI Installer", t_inst_s: "branded setup wizard",

  /* ---------- features (bento) ---------- */
  feat_eyebrow: "Why EftuScript",
  feat_h: "Everything built in. <span class=\"gradient-text\">Nothing bloated.</span>",
  feat_p: "From web servers to frameless desktop apps and single-file installers — EftuScript ships batteries included.",
  f1_h: "100% self-hosted compiler", f1_p: "Lexer, parser, VMs, AOT backend and the ELF64 emitter are all written in EftuScript itself — and rebuild themselves byte-for-byte.",
  f2_h: "Desktop apps without the bloat", f2_p: "Native Win32 GDI & X11/FreeType rendering with crisp TrueType text. Compare memory usage of a typical editor:",
  ram_eftu: "EftuIDE", ram_vsc: "Electron editor", ram_qt: "Qt-based editor",
  f3_h: "44 standard modules", f3_p: "HTTP, JSON, crypto, regex, DB, CSV, TOML, GUI, threads and more — no package manager needed.",
  f4_h: "One-command installers", f4_p: "<code>eftu build --installer app.eftu MyApp</code> generates a modern multi-step, 7-language setup wizard for your own apps.",
  f5_h: "Safe by default", f5_p: "Overflow guards, bounds checks, catchable errors and clear diagnostics with exact line numbers and hints.",
  f6_h: "Embed anywhere", f6_p: "Compile to <code>.so</code> / <code>.dll</code> with an auto-generated native header to integrate into your own engines and tools.",
  f7_h: "Real mark-and-sweep GC", f7_p: "Thread-safe garbage collector plus <code>task.spawn</code> with real OS threads in AOT mode.",
  f8_h: "Tiny & fast", f8_p: "Hello-world ELF64 binaries weigh ~407 bytes. Bundles start in ~5 ms.",

  /* ---------- IDE ---------- */
  ide_eyebrow: "EftuIDE",
  ide_h: "A full code editor in <span class=\"accent\">17 MB of RAM.</span>",
  ide_p: "EftuIDE ships with every installation. Built purely in EftuScript, it opens instantly and runs your code with a single key.",
  ide_l1: "Custom frameless EftuScript interface with crisp Light and Dark themes",
  ide_l2: "Syntax highlighting, tabs, find bar, undo & OS clipboard",
  ide_l3: "F5 to run — non-blocking output panel with Stop button",
  ide_l4: "Native Open / Save dialogs and 7 interface languages",
  ide_light: "Light", ide_dark: "Dark",
  ide_cta: "Get EftuIDE",

  /* ---------- compare / modes ---------- */
  cmp_eyebrow: "Execution modes",
  cmp_h: "Pick the trade-off. <span class=\"gradient-text\">Keep the code.</span>",
  cmp_p: "Every mode runs the same source file. Transparent about what each one needs.",
  size_h: "Binary size of a Hello-World", size_p: "Smaller is better. Logarithmic scale feeling, honest numbers.",
  size_elf: "Pure ELF64", size_aot: "AOT Native", size_bundle: "Bundle", size_electron: "Typical Electron app",
  th_mode: "Mode", th_cmd: "Command", th_size: "Size", th_deps: "Requires", th_threads: "task.spawn",
  m_vm: "Zero-GCC VM", m_bundle: "Bundle", m_elf: "Pure ELF64", m_aot: "AOT Native",
  d_libc: "system libc / libm", d_none: "nothing — fully static", d_cc: "libc + cc at build time",
  th_seq: "deterministic sequential", th_seq2: "deterministic sequential", th_x64: "Linux x86_64 machine code", th_par: "real parallel pthreads",

  /* ---------- stdlib explorer ---------- */
  std_eyebrow: "Standard library",
  std_h: "44 modules. <span class=\"gradient-text\">Zero downloads.</span>",
  std_p: "Every EftuScript binary ships with a complete standard library. Filter by category to explore.",
  cat_all: "All", cat_sys: "System", cat_data: "Data", cat_net: "Network", cat_sec: "Security",
  cat_conc: "Concurrency", cat_text: "Text", cat_ui: "GUI & UI", cat_tools: "Tools",
  pure_badge: "PURE",

  /* ---------- mascot ---------- */
  meet_eyebrow: "Meet the mascot",
  meet_h: "Say hi to <span class=\"gradient-text\">Eftu!</span>",
  meet_p: "Eftu is a curious little code-fox who loves curly braces, tiny binaries and climbing ladders one step at a time. You'll find Eftu all over the docs — reading, coding, searching and celebrating with you.",
  meet_bubble: "Hello, EftuScript!",
  tr1_h: "Curious", tr1_p: "Always exploring a new module.",
  tr2_h: "Lightweight", tr2_p: "Travels with 17 MB of luggage.",
  tr3_h: "Brace lover", tr3_p: "Never goes anywhere without { }.",
  tr4_h: "Self-made", tr4_p: "Just like the compiler — built by itself.",
  pose_hello: "Hello", pose_laptop: "Coding", pose_reading: "Reading", pose_ladder: "Climbing", pose_search: "Searching", pose_party: "Celebrating",

  /* ---------- roadmap ---------- */
  rm_eyebrow: "Roadmap",
  rm_h: "Climbing one rung <span class=\"gradient-text\">at a time.</span>",
  rm_p: "Where EftuScript has been and where it's heading next.",
  rm_done: "Shipped", rm_now: "Current", rm_next: "Planned",
  rm1_h: "Self-hosting", rm1_1: "Compiler rewritten in EftuScript", rm1_2: "Turbo Bytecode VM", rm1_3: "Pure x86_64 ELF64 backend",
  rm2_h: "Maturity", rm2_1: "Structs, impl, match & closures", rm2_2: "Mark-and-sweep GC", rm2_3: "42 standard modules",
  rm3_h: "Desktop era", rm3_1: "EftuIDE & native GUI engine", rm3_2: "Windows Setup Wizard", rm3_3: "Installer generator for apps",
  rm4_h: "Ecosystem", rm4_1: "Package registry", rm4_2: "Language server (LSP)", rm4_3: "macOS support",

  /* ---------- FAQ ---------- */
  faq_eyebrow: "FAQ",
  faq_h: "Questions? <span class=\"gradient-text\">Answers.</span>",
  q1: "Is EftuScript really self-hosted?", a1: "Yes. The lexer, parser, both virtual machines, the AOT compiler and the ELF64 backend are written in EftuScript. The toolchain recompiles itself and verifies the output is identical.",
  q2: "Do I need GCC or any other compiler?", a2: "No. Running scripts, bundles and pure ELF64 output need no C compiler. Only the optional maximum-speed <code>--aot</code> and <code>--lib</code> modes use the system's <code>cc</code> — and <code>eftu build</code> automatically falls back to a bundle when it's missing.",
  q3: "Which platforms are supported?", a3: "Windows 10/11 (x64) with a graphical Setup Wizard and Linux x86_64 (Ubuntu, Debian, Arch, Fedora…) with a portable package. Pure ELF64 output targets Linux x86_64.",
  q4: "Can I build desktop apps with it?", a4: "Absolutely. The <code>gui</code> and <code>ui</code> modules render native frameless windows with TrueType text, buttons, inputs, dialogs and clipboard — EftuIDE itself is built that way.",
  q5: "Is EftuScript free to use?", a5: "EftuScript is free to download and use for building your apps. The compiler source itself is closed (All Rights Reserved — Efkan).",
  q6: "How do I ship my app to users?", a6: "Run <code>eftu build --installer app.eftu MyApp</code>. You get a branded, multi-language setup wizard with shortcuts, file icons and an uninstaller — just like professional software.",

  /* ---------- download ---------- */
  dl_eyebrow: "Download",
  dl_h: "Get EftuScript <span class=\"gradient-text\">1.1.1</span>",
  dl_p: "Install in seconds with the modern setup wizard or the portable archive.",
  dl_win_h: "EftuScript for Windows", dl_win_p: "Single-file graphical Setup Wizard in 7 languages. Installs the compiler, EftuIDE, PATH entry, shortcuts and <code>.eftu</code> file icons.",
  dl_win_btn: "Download EftuScript-Setup.exe",
  dl_lin_h: "EftuScript for Linux", dl_lin_p: "Portable package with the CLI compiler, double-clickable EftuIDE and a one-command installer.",
  dl_lin_btn: "Download .tar.gz",
  dl_version: "Version", dl_size: "Size", dl_arch: "Architecture",
  dl_req_h: "System requirements",
  dl_req_w1: "Windows 10 or 11, 64-bit", dl_req_w2: "~20 MB free disk space", dl_req_w3: "No admin tools or runtimes required",
  dl_req_l1: "Any modern x86_64 distribution", dl_req_l2: "X11 session for the GUI / IDE", dl_req_l3: "libc & libm (already on every system)",
  dl_after_h: "After installing",
  dl_inst_h: "Install from the terminal",

  /* ---------- CTA / footer ---------- */
  cta_h: "Ready to write your first <span class=\"gradient-text\">.eftu</span> file?",
  cta_p: "Download EftuScript, open EftuIDE and press F5. Eftu will be cheering for you.",
  cta_btn: "Download now", cta_btn2: "Start with the Wiki",
  foot_tag: "A fast, friendly, fully self-hosted programming language with its own IDE, GUI engine and installer toolkit.",
  foot_product: "Product", foot_docs: "Documentation", foot_resources: "Resources", foot_project: "Project",
  foot_quick: "Quick start", foot_cli: "CLI reference", foot_syntax: "Syntax", foot_gui: "GUI guide",
  foot_examples: "Examples", foot_faq: "FAQ", foot_roadmap: "Roadmap", foot_brand: "Mascot & brand",
  foot_license: "License", foot_changelog: "Changelog", foot_status: "All systems normal",
  footer_copy: "© 2026 EftuScript by Efkan. All rights reserved.",
  foot_made: "Made with",
  foot_made2: "and lots of { }",

  /* ---------- command palette ---------- */
  k_pages: "Pages", k_docs: "Documentation", k_actions: "Actions",
  k_empty: "No results. Eftu looked everywhere!",
  k_nav: "navigate", k_open: "open", k_close: "close",
  k_theme: "Toggle dark / light mode",

  /* =======================================================
     WIKI
     ======================================================= */
  w_title: "EftuScript Documentation",
  w_sub: "Everything you need to learn, build and ship with EftuScript — from your first <code>print</code> to native binaries and installers.",
  w_bc_docs: "Docs",
  w_qc1: "Quick start", w_qc1_s: "Up and running in 2 minutes",
  w_qc2: "Language tour", w_qc2_s: "Syntax, types & control flow",
  w_qc3: "Standard library", w_qc3_s: "44 built-in modules",
  w_qc4: "Ship your app", w_qc4_s: "Builds & installers",
  w_search_ph: "Search the wiki…",
  w_g_start: "Getting started", w_g_lang: "Language", w_g_std: "Standard library", w_g_platform: "Platform & tools", w_g_help: "Help",
  w_toc: "On this page",
  w_toc_card_h: "Stuck somewhere?",
  w_toc_card_p: "Open the command palette and jump anywhere in the docs.",
  w_no_results: "No sections match your search. Try another keyword!",
  w_prev: "Previous", w_next: "Next",
  w_helpful: "Was this page helpful?", w_yes: "Yes", w_no: "No", w_thanks: "Thanks for the feedback!",
  w_menu: "Menu",
  tip: "Tip", note: "Note", warn: "Heads up",

  /* intro */
  s_intro: "Introduction",
  s_intro_p1: "EftuScript is a general-purpose programming language designed to be <b>as friendly as Python, as expressive as Ruby and as sturdy as Rust</b>. Its entire toolchain — lexer, parser, virtual machines, AOT compiler and ELF64 backend — is written in EftuScript itself.",
  s_intro_p2: "A single ~1.3 MB binary gives you an interpreter, a REPL, a compiler with five output targets, a test runner, a formatter, a desktop IDE and 44 standard modules.",
  s_intro_li1: "<b>Zero dependencies</b> — no package manager, no runtime installs.",
  s_intro_li2: "<b>Native everywhere</b> — VM, bundle, AOT, pure ELF64 or shared library.",
  s_intro_li3: "<b>Desktop-ready</b> — frameless GUI engine, EftuIDE and installer generator.",

  /* install */
  s_install: "Installation",
  s_install_p: "Choose your platform below. Both packages include the <code>eftu</code> CLI and EftuIDE.",
  s_install_w_h: "Windows", s_install_w1: "Download <code>EftuScript-Setup.exe</code>", s_install_w1p: "One self-contained file, no extra runtimes.",
  s_install_w2: "Follow the wizard", s_install_w2p: "Pick your language, accept the license, choose the folder and options (PATH, shortcuts, file icons).",
  s_install_w3: "Open a new terminal", s_install_w3p: "Run <code>eftu --version</code> or launch EftuIDE from the Start menu.",
  s_install_l_h: "Linux",
  s_install_tip: "Run <code>eftu doctor</code> at any time to check your installation and environment.",

  /* quickstart */
  s_quick: "Quick start",
  s_quick_p: "Create a project, run it instantly and compile it to a native binary.",
  s_quick_c1: "Your first program",
  s_quick_note: "The VM starts in milliseconds and needs no C compiler, so <code>eftu file.eftu</code> works everywhere.",

  /* CLI */
  s_cli: "CLI reference",
  s_cli_p: "All commands are provided by the single <code>eftu</code> binary.",
  c_run: "Run a script in the Zero-GCC VM", c_repl: "Interactive REPL", c_init: "Create a project (eftu.toml + main.eftu)",
  c_build: "Smart build (AOT if cc exists, otherwise bundle)", c_native: "Pure x86_64 ELF64 machine code", c_bundle: "Standalone Zero-GCC bundle",
  c_aot: "Maximum-speed AOT binary", c_lib: "Shared library + C header", c_inst: "Branded GUI installer for your app",
  c_test: "Run a test file", c_check: "Type & syntax check without running", c_fmt: "Format source code",
  c_ide: "Open EftuIDE (optionally with a file)", c_doctor: "Diagnose your environment", c_pkg: "Package a native OS installer",
  th_command: "Command", th_desc: "Description",

  /* IDE */
  s_ide: "EftuIDE",
  s_ide_p: "EftuIDE is a frameless, anti-aliased desktop editor written 100% in EftuScript (~17 MB RAM). Launch it from the Start menu, by double-clicking a <code>.eftu</code> file or with <code>eftu ide</code>.",
  s_ide_keys: "Keyboard shortcuts",
  k_run: "Run current file", k_save: "Save", k_find: "Find in file", k_undo: "Undo", k_all: "Select all", k_copy: "Copy / Paste", k_new: "New file", k_open: "Open file",
  s_ide_tip: "Change theme and interface language from <b>Settings</b> — your choice is remembered.",

  /* syntax */
  s_syntax: "Variables & types",
  s_syntax_p: "Variables are created by assignment. Type annotations are optional and <code>const</code> makes a binding immutable.",
  s_types_h: "Built-in types",
  ty_int: "64-bit integers, hex <code>0xFF</code> & binary <code>0b1010</code>", ty_float: "Double precision floats", ty_str: "UTF-8 strings with <code>{interpolation}</code>",
  ty_bool: "<code>true</code> / <code>false</code>", ty_list: "Dynamic arrays <code>[1, 2, 3]</code>", ty_map: "Hash maps <code>{\"k\": v}</code>", ty_nil: "Absence of value", ty_fn: "First-class functions & closures",
  th_type: "Type", th_meaning: "Description",

  /* strings & ops */
  s_ops: "Strings & operators",
  s_ops_p: "Strings support interpolation with curly braces and a rich set of methods. Logical operators are words: <code>and</code>, <code>or</code>, <code>not</code>.",
  s_ops_h: "Operators",
  op_arith: "Arithmetic", op_floor: "Floor division", op_cmp: "Comparison", op_logic: "Logical", op_bit: "Bitwise", op_tern: "Ternary",

  /* control flow */
  s_flow: "Control flow",
  s_flow_p: "Braces are always required, parentheses never are. Ranges come in inclusive <code>..</code> and exclusive <code>..&lt;</code> flavours.",
  s_flow_tip: "Destructuring works in assignments and <code>for</code> loops: <code>a, b = [1, 2]</code> and <code>for k, v in map</code>.",

  /* collections */
  s_coll: "Lists & maps",
  s_coll_p: "Lists and maps come with chainable, Ruby-style methods that accept blocks <code>{ |x| ... }</code>.",

  /* functions */
  s_fn: "Functions & closures",
  s_fn_p: "Functions support optional types, default parameters, single-expression bodies and capture their environment as closures.",

  /* structs */
  s_struct: "Structs & methods",
  s_struct_p: "Group data with <code>struct</code> and attach behaviour with <code>impl</code>. Methods receive <code>self</code> explicitly.",

  /* match */
  s_match: "Pattern matching",
  s_match_p: "<code>match</code> works both as a statement and as an expression, supports multiple patterns per arm and the <code>_</code> wildcard.",

  /* errors */
  s_err: "Error handling",
  s_err_p: "Throw any value with <code>throw</code> and recover with <code>try / catch</code>. Runtime errors (overflow, bounds, missing files…) are catchable too.",
  s_err_note: "Uncaught errors print Rust-style diagnostics with the exact line, a code excerpt and a helpful hint.",

  /* stdlib */
  s_std: "Module overview",
  s_std_p: "All 44 modules are available without any import. Modules marked <b>PURE</b> are written 100% in EftuScript.",
  s_files: "Files & system",
  s_files_p: "Read and write files, inspect paths, environment variables and run processes.",
  s_net: "Networking & HTTP",
  s_net_p: "Build HTTP servers and clients, raw TCP sockets and route URLs with parameters. HTTPS uses the system <code>libssl</code> at runtime.",
  s_data: "Data formats",
  s_data_p: "Parse and generate JSON, CSV, TOML, INI and query strings. Store data with the built-in <code>db</code> and <code>kv</code> stores.",
  s_sec: "Crypto & security",
  s_sec_p: "SHA-256 and HMAC-SHA256 are implemented natively (FIPS 180-4, no OpenSSL). Random numbers come from the OS CSPRNG.",
  s_conc: "Concurrency",
  s_conc_p: "Spawn tasks, share data through thread-safe queues and caches, and protect critical sections with locks.",
  s_conc_warn: "In AOT mode <code>task.spawn</code> uses real OS threads. In the VM and bundles tasks run deterministically in order.",

  /* GUI */
  s_gui: "Desktop GUI",
  s_gui_p: "The <code>gui</code> module opens native, frameless, centered windows (Win32 GDI on Windows, X11 + FreeType on Linux). The <code>ui</code> module adds themes, title bars, buttons, inputs and more.",
  s_gui_h: "Useful GUI functions",
  g_canvas: "Create a pixel canvas", g_window: "Open a frameless window", g_poll: "Read mouse / keyboard events", g_text: "Draw TrueType text",
  g_dialog: "Native open / save dialogs", g_clip: "OS clipboard", g_win: "Minimize, maximize, drag window", g_title: "Themed title bar with buttons",

  /* build */
  s_build: "Building & targets",
  s_build_p: "Compile the same file into the format that fits your needs.",

  /* installer */
  s_inst: "App installers",
  s_inst_p: "Turn any EftuScript app into a professional Windows setup wizard with one command.",
  s_inst_li1: "Welcome screen, license, folder picker, options and progress",
  s_inst_li2: "7 languages, your app name and icon",
  s_inst_li3: "Desktop & Start menu shortcuts, file associations and an uninstaller",

  /* embed */
  s_embed: "C/C++ embedding",
  s_embed_p: "Compile EftuScript logic into a shared library with an auto-generated header, then call it from C, C++, Godot or Unity.",

  /* faq/troubleshooting */
  s_trouble: "Troubleshooting",
  s_trouble_p: "Common questions and their quick fixes.",
  tq1: "<code>eftu</code> is not recognized as a command", ta1: "Open a <b>new</b> terminal after installing so the updated PATH is loaded. On Linux make sure <code>~/.local/bin</code> is in your PATH.",
  tq2: "The GUI does not open on Linux", ta2: "The GUI engine needs an X11 (or XWayland) session and <code>libX11</code>. Run <code>eftu doctor</code> to verify.",
  tq3: "<code>eftu build</code> created a bundle instead of an AOT binary", ta3: "No C compiler was found, so EftuScript fell back to a Zero-GCC bundle. Install <code>gcc</code> or <code>clang</code>, or use <code>--native</code>.",
  tq4: "Where are my settings stored?", ta4: "EftuIDE keeps its settings in your user profile, so they survive updates."
};
