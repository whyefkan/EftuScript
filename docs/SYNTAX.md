# EftuScript 1.0.8 — Söz Dizimi & 44 Modüllü Standart Kütüphane Özeti

Ruby kadar yazılımcı dostu, Python & Lua kadar kolay, Rust kadar sağlam!

```eftu
# Değişkenler, sabitler ve opsiyonel tipler
name = "Eftu"
const PI = 3.14159
port: int = 8080

# String interpolation ve ternary
status = port == 8080 ? "default" : "custom"
print("Server {name} on port {port} ({status})")

# Ruby tarzı tek satır döngü & liste metotları
5.times { |i| print(i) }
nums = [4, 1, 3, 2]
print(nums.sort(), nums.sum(), nums.min(), nums.max())
doubled = nums.map { |x| x * 2 }.filter { |x| x > 4 }

# Aralıklar (dahil .. ve hariç ..<)
for i in 0..<5 { print(i) }   # 0, 1, 2, 3, 4
for i in 1..5  { print(i) }   # 1, 2, 3, 4, 5

# Operatörler: +, -, *, /, // (floor div), %, &, |, ^, <<, >>
print(7 // 2, 6 | 1, 1 << 8)

# Struct, fonksiyonlar ve try/catch
struct User { name: str, age: int }
fn add(a: int, b: int) -> int = a + b

try {
    u = User("Efkan", 21)
    log.info("Loaded " + u.name)
} catch err {
    log.error(err)
}
```

### 42 Yerleşik Standart Kütüphane
- `fs`: `read`, `write`, `append`, `read_bytes`, `write_bytes`, `exists`, `remove`, `mkdir`, `size`, `list`, `read_env`
- `path`: `join`, `base`, `dir`, `ext`
- `sys`: `args`, `os`, `arch`, `env`, `input`, `exec`, `exit`
- `os`: `pid()`, `cwd()`, `chdir(dir)`, `cpus()`
- `env`: `get(key, default?)`, `set(key, val)`, `has(key)`
- `args`: `parse(argv?)` → `{"flags", "pos"}` (**%100 saf EftuScript**)
- `proc`: `run(cmd)` → `{"ok", "code", "out"}`
- `term`: `clear()`, `move(row, col)`, `hr(width?)`, `box(title, body)`, `size()`, `read_key()`
- `table`: `render(headers, rows)` (**%100 saf EftuScript**)
- `cli`: `color`, `progress`
- `time`: `ms`, `now`, `sleep`, `format`
- `log`: `info`, `warn`, `error`
- `math`: `abs`, `min`, `max`, `clamp`, `sqrt`, `pow`, `randint`
- `stats`: `mean`, `median`, `min`, `max`, `sum` (**%100 saf EftuScript**)
- `rand`: `int(min, max)`, `float()`, `bytes(n)`, `hex(n)`, `choice(list)` (`/dev/urandom` CSPRNG)
- `fmt`: `num(val, dec)`, `bytes(n)`, `pad_left(s, w, ch?)`, `pad_right(s, w, ch?)`
- `diff`: `lines(old, new)`, `changed(old, new)` (**%100 saf EftuScript**)
- `valid`: `email`, `url`, `int_str`, `uuid`, `ip` (**%100 saf EftuScript**)
- `router`: `match(pattern, path)` → `{"ok", "params"}` (**%100 saf EftuScript**)
- `ini`: `parse(src)`, `stringify(map)` (**%100 saf EftuScript**)
- `query`: `parse(q)`, `encode(map)` (**%100 saf EftuScript**)
- `toml`: `parse(src)` (**%100 saf EftuScript**)
- `tmpl`: `render(template, map)` (**%100 saf EftuScript**)
- `text`: `lines`, `words`, `pad`
- `re`: `match(pattern, text)`, `find(pattern, text)`
- `url`: `encode`, `decode`
- `hex`: `encode`, `decode`
- `uuid`: `v4()`
- `crypto`: `hash`, `sha256(s)`, `hmac_sha256(key, msg)` (FIPS 180-4, %0 OpenSSL!)
- `base64`: `encode`, `decode`
- `json`: `encode`, `decode` (int + float + escape tam destekli)
- `csv`: `parse`
- `db`: `open`, `insert`, `select`, `delete`, `count`
- `kv`: `open(path)`, `set(s, k, v)`, `get(s, k, def?)`, `del(s, k)`, `keys(s)`
- `cache`: `set(k, v, ttl_sec?)`, `get(k)`, `has(k)`, `del(k)`, `clear()` (thread-safe TTL)
- `queue`: `push(name, item)`, `pop(name)`, `len(name)`, `clear(name)` (thread-safe FIFO)
- `net`: `hostname()`, `resolve(host)`, `port_open(host, port)`
- `tcp`: `listen(port)`, `accept(sfd)`, `connect(host, port)`, `send(fd, str)`, `recv(fd, max?)`, `close(fd)`
- `http`: `get`, `post(url, body, headers?)`, `download`, `serve` (query, body, custom status & content-type)
- `sync`: `lock(name?)`, `unlock(name?)` (thread-safe mutex)
- `task`: `spawn`, `wait_all` (AOT `--aot`: gerçek paralel `pthread`; VM/Bundle: deterministik sıralı çalıştırma)
- `gc`: `collect`, `stats`
