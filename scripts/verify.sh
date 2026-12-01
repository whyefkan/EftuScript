#!/usr/bin/env bash
# EftuScript Lightweight Verification Suite (< 1s, zero CPU stress)
# Tests BOTH Zero-GCC VM and Native Build + Pure x86_64 ELF64 to prevent any divergence!
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(dirname "$SCRIPT_DIR")"
EFTU="$ROOT/bin/eftu"

echo "=== Verifying $($EFTU --version) ==="

for t in tests/native_v03_test.eftu tests/v05_full_test.eftu tests/v06_full_test.eftu tests/v07_full_test.eftu tests/v071_safety_stdlib_test.eftu tests/v072_server_bg_test.eftu tests/v073_primitives_test.eftu tests/v074_stdlib_dx_test.eftu tests/v075_pure_stdlib_test.eftu tests/v076_toml_tmpl_test.eftu tests/v077_valid_args_test.eftu tests/v078_stats_diff_test.eftu tests/v079_table_router_test.eftu tests/v080_crypto_bundle_test.eftu tests/v081_audit_fixes_test.eftu tests/v083_all42_modules_test.eftu tests/v084_hardening_fuzz_test.eftu tests/v085_rfc8259_json_test.eftu tests/v090_bytecode_vm_test.eftu tests/v100_language_test.eftu tests/v104_hardening_test.eftu tests/v105_methods_perf_test.eftu tests/v106_typeof_gui_canvas_test.eftu tests/v107_gui_window_mem_test.eftu tests/v108_ui_widgets_test.eftu tests/v109_ui_app_input_test.eftu tests/v110_milestone_test.eftu tests/v110_deep_audit_stress_test.eftu tests/v111_quality_perf_test.eftu tests/v112_game_engine_stress_test.eftu tests/v113_mobile_android_test.eftu tests/suite.eftu; do
  echo "[VM]     $t"
  PATH=/nonexistent "$EFTU" test "$ROOT/$t" >/dev/null
  echo "[AOT]    $t"
  "$EFTU" build --aot "$ROOT/$t" /tmp/eftu_vbin >/dev/null
  /tmp/eftu_vbin >/dev/null
  rm -f /tmp/eftu_vbin
done

echo "[ELF64]  examples/native_x64_fib.eftu (0% GCC)"
PATH=/nonexistent "$EFTU" build --native "$ROOT/examples/native_x64_fib.eftu" /tmp/eftu_x64 >/dev/null
OUT=$(/tmp/eftu_x64)
rm -f /tmp/eftu_x64
echo "$OUT" | grep -q "55" && echo "$OUT" | grep -q "45"

echo "[ELF64]  tests/v073_elf64_test.eftu (0% GCC)"
PATH=/nonexistent "$EFTU" build --native "$ROOT/tests/v073_elf64_test.eftu" /tmp/eftu_x64_2 >/dev/null
OUT2=$(/tmp/eftu_x64_2)
rm -f /tmp/eftu_x64_2
echo "$OUT2" | grep -q "100" && echo "$OUT2" | grep -q "1" && echo "$OUT2" | grep -q "ELF64_OK"

echo "[ELF64]  tests/v074_elf64_loops_test.eftu (0% GCC)"
PATH=/nonexistent "$EFTU" build --native "$ROOT/tests/v074_elf64_loops_test.eftu" /tmp/eftu_x64_3 >/dev/null
OUT3=$(/tmp/eftu_x64_3)
rm -f /tmp/eftu_x64_3
echo "$OUT3" | grep -q "ELF64_V074" && echo "$OUT3" | grep -q "12" && echo "$OUT3" | grep -q "10"

echo "[ELF64]  tests/v075_elf64_syscalls_test.eftu (0% GCC)"
rm -f /tmp/eftu_elf64_v075.txt
PATH=/nonexistent "$EFTU" build --native "$ROOT/tests/v075_elf64_syscalls_test.eftu" /tmp/eftu_x64_4 >/dev/null
OUT4=$(/tmp/eftu_x64_4)
rm -f /tmp/eftu_x64_4
echo "$OUT4" | grep -q "ELF64_SYSCALL_OK" && grep -q "PURE_ELF64_WRITE_OK" /tmp/eftu_elf64_v075.txt
rm -f /tmp/eftu_elf64_v075.txt

echo "[ELF64]  tests/v076_elf64_fs_test.eftu (0% GCC)"
rm -rf /tmp/eftu_elf64_dir_076 /tmp/eftu_elf64_v076.txt
PATH=/nonexistent "$EFTU" build --native "$ROOT/tests/v076_elf64_fs_test.eftu" /tmp/eftu_x64_5 >/dev/null
OUT5=$(/tmp/eftu_x64_5)
rm -rf /tmp/eftu_x64_5 /tmp/eftu_elf64_dir_076 /tmp/eftu_elf64_v076.txt
echo "$OUT5" | grep -q "ELF64_FS_076_OK"

echo "[ELF64]  tests/v077_elf64_arrays_test.eftu (0% GCC)"
PATH=/nonexistent "$EFTU" build --native "$ROOT/tests/v077_elf64_arrays_test.eftu" /tmp/eftu_x64_6 >/dev/null
OUT6=$(/tmp/eftu_x64_6)
rm -f /tmp/eftu_x64_6
echo "$OUT6" | grep -q "ELF64_ARRAYS_077_OK" && echo "$OUT6" | grep -q "105"

echo "[ELF64]  tests/v078_elf64_forin_test.eftu (0% GCC)"
PATH=/nonexistent "$EFTU" build --native "$ROOT/tests/v078_elf64_forin_test.eftu" /tmp/eftu_x64_7 >/dev/null
OUT7=$(/tmp/eftu_x64_7)
rm -f /tmp/eftu_x64_7
echo "$OUT7" | grep -q "ELF64_FORIN_078_OK" && echo "$OUT7" | grep -q "55"

echo "[ELF64]  tests/v082_elf64_timems_test.eftu (0% GCC)"
PATH=/nonexistent "$EFTU" build --native "$ROOT/tests/v082_elf64_timems_test.eftu" /tmp/eftu_x64_8 >/dev/null
OUT8=$(/tmp/eftu_x64_8)
rm -f /tmp/eftu_x64_8
echo "$OUT8" | grep -q "ELF64_TIMEMS_082_OK"

echo "[ELF64]  tests/v100_elf64_native_v2_test.eftu (0% C / 0% GCC / 0% libc + sys_mmap)"
PATH=/nonexistent "$EFTU" build --native "$ROOT/tests/v100_elf64_native_v2_test.eftu" /tmp/eftu_x64_9 >/dev/null
OUT9=$(/tmp/eftu_x64_9)
rm -f /tmp/eftu_x64_9
echo "$OUT9" | grep -q "ELF64_V100_NATIVE_OK" && echo "$OUT9" | grep -q "77"

echo "[BUNDLE] eftu build --bundle (Turbo Bytecode VM) & zero-CC smart fallback (0% GCC!)"
PATH=/nonexistent "$EFTU" build --bundle "$ROOT/tests/v090_bytecode_vm_test.eftu" /tmp/eftu_bundle_090 >/dev/null
PATH=/nonexistent /tmp/eftu_bundle_090 | grep -q "v0.9.0 TURBO BYTECODE VM"
rm -f /tmp/eftu_bundle_090
PATH=/nonexistent "$EFTU" build --bundle "$ROOT/tests/v085_rfc8259_json_test.eftu" /tmp/eftu_bundle_085 >/dev/null
PATH=/nonexistent /tmp/eftu_bundle_085 | grep -q "v0.8.5 RFC 8259"
rm -f /tmp/eftu_bundle_085
PATH=/nonexistent "$EFTU" build "$ROOT/tests/v080_crypto_bundle_test.eftu" /tmp/eftu_smart_085 >/dev/null
PATH=/nonexistent /tmp/eftu_smart_085 | grep -q "v0.8.0 ZERO-DEP SHA-256"
rm -f /tmp/eftu_smart_085

echo "[PKG]    eftu package examples/hello.eftu demoapp (0% GCC, platform-honest!)"
rm -rf /tmp/eftu_pkg_test
PATH=/nonexistent "$EFTU" package "$ROOT/examples/hello.eftu" demoapp /tmp/eftu_pkg_test >/dev/null
test -x /tmp/eftu_pkg_test/demoapp && test -x /tmp/eftu_pkg_test/install.sh && test -x /tmp/eftu_pkg_test/uninstall.sh && test ! -f /tmp/eftu_pkg_test/install.ps1
PATH=/nonexistent /tmp/eftu_pkg_test/demoapp >/dev/null
rm -rf /tmp/eftu_pkg_test

echo "[DOCTOR] eftu doctor"
"$EFTU" doctor | grep -q "EftuScript 1.3.0"

echo "[REPL]   multi-line block & clean EOF exit"
printf 'fn sq(x) {\n  return x * x\n}\nsq(7)\n' | timeout 3 "$EFTU" | grep -q "=> 49"

echo "[CHECK]  static type & const checker (eftu check)"
"$EFTU" check "$ROOT/tests/v100_language_test.eftu" >/dev/null
printf 'x: int = "wrong"\n' > /tmp/eftu_type_err.eftu
! "$EFTU" check /tmp/eftu_type_err.eftu >/dev/null 2>&1
rm -f /tmp/eftu_type_err.eftu

echo "[FMT]    source code formatter (eftu fmt)"
printf 'if true {\nprint(1)\n}\n' > /tmp/eftu_fmt_in.eftu
"$EFTU" fmt /tmp/eftu_fmt_in.eftu | grep -q "    print(1)"
rm -f /tmp/eftu_fmt_in.eftu

echo "[ALIAS]  import ... as mod namespace isolation (VM + AOT)"
mkdir -p /tmp/eftu_alias_t
printf 'fn calc(x: int) -> int { return x + 10 }\n' > /tmp/eftu_alias_t/m1.eftu
printf 'fn calc(x: int) -> int { return x * 10 }\n' > /tmp/eftu_alias_t/m2.eftu
printf 'import "m1.eftu" as a\nimport "m2.eftu" as b\nassert(a.calc(3) == 13 and b.calc(3) == 30)\nprint("ALIAS_OK")\n' > /tmp/eftu_alias_t/main.eftu
PATH=/nonexistent "$EFTU" /tmp/eftu_alias_t/main.eftu | grep -q "ALIAS_OK"
"$EFTU" build --aot /tmp/eftu_alias_t/main.eftu /tmp/eftu_alias_t/bin >/dev/null
/tmp/eftu_alias_t/bin | grep -q "ALIAS_OK"
rm -rf /tmp/eftu_alias_t

echo "[EMBED]  Lua-style C/C++ embedding API (libeftu.so + host callbacks)"
mkdir -p /tmp/eftu_emb_t
cat > /tmp/eftu_emb_t/script.eftu << 'EOF'
fn greet(name: str) -> str {
    return "Hello, " + name + "!"
}
fn run_with_host(val: int) -> int {
    r = host.call("double_cb", val)
    return r + 1
}
EOF
"$EFTU" build --lib /tmp/eftu_emb_t/script.eftu /tmp/eftu_emb_t/libscript.so >/dev/null
cat > /tmp/eftu_emb_t/host.c << 'EOF'
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "libscript.so.h"
static const char* my_double(const char* arg_json) {
    static char buf[32];
    int v = atoi(arg_json);
    snprintf(buf, sizeof(buf), "%d", v * 2);
    return buf;
}
int main(void) {
    EftuVM* vm = eftu_vm_new();
    eftu_vm_register_fn(vm, "double_cb", my_double);
    const char* g = eftu_greet("Engine");
    const char* j = eftu_vm_call_json(vm, "run_with_host", "[20]");
    if (strcmp(g, "Hello, Engine!") != 0 || strcmp(j, "41") != 0) return 1;
    printf("EMBED_OK %s %s\n", g, j);
    eftu_vm_free(vm);
    return 0;
}
EOF
cc -I/tmp/eftu_emb_t /tmp/eftu_emb_t/host.c /tmp/eftu_emb_t/libscript.so -Wl,-rpath,/tmp/eftu_emb_t -o /tmp/eftu_emb_t/host
/tmp/eftu_emb_t/host | grep -q "EMBED_OK Hello, Engine! 41"
rm -rf /tmp/eftu_emb_t

echo "[CONST]  compile-time const reassignment guard (AOT + VM)"
printf 'const C = 1\nC = 2\n' > /tmp/eftu_const_chk.eftu
! "$EFTU" /tmp/eftu_const_chk.eftu >/dev/null 2>&1
! "$EFTU" build --aot /tmp/eftu_const_chk.eftu /tmp/eftu_const_bin >/dev/null 2>&1
rm -f /tmp/eftu_const_chk.eftu /tmp/eftu_const_bin

echo "[IMPORT] multi-file single-quote import + imported pure-stdlib AOT + spaced path"
rm -rf "/tmp/eftu space dir"
mkdir -p "/tmp/eftu space dir"
printf 'fn load_cfg() { return toml.parse("v = 83").v }\n' > "/tmp/eftu space dir/cfg.eftu"
printf "import 'cfg.eftu'\nprint('CFG_' + str(load_cfg()))\n" > "/tmp/eftu space dir/my app.eftu"
PATH=/nonexistent "$EFTU" "/tmp/eftu space dir/my app.eftu" | grep -q "CFG_83"
"$EFTU" build --aot "/tmp/eftu space dir/my app.eftu" "/tmp/eftu space dir/my app bin" >/dev/null
"/tmp/eftu space dir/my app bin" | grep -q "CFG_83"
PATH=/nonexistent "$EFTU" build --bundle "/tmp/eftu space dir/my app.eftu" "/tmp/eftu space dir/my bundle" >/dev/null
PATH=/nonexistent "/tmp/eftu space dir/my bundle" | grep -q "CFG_83"
rm -rf "/tmp/eftu space dir"

echo "[STRESS] AOT For-loop GC + task.spawn x8 alloc + 8-thread --lib .so + double range"
mkdir -p /tmp/eftu_stress_t
cat > /tmp/eftu_stress_t/gc_mt.eftu << 'EOF'
for i in 1..100000 {
    tmp = {"k": "v" + str(i), "a": [i, i + 1]}
}
st = gc.stats()
assert(st.freed > 50000, "AOT For-loop GC must free dead objects")

fn worker() {
    arr = []
    for i in 1..2000 {
        arr.push("t_" + str(i))
    }
    assert(len(arr) == 2000)
}
for t in 1..8 { task.spawn(worker) }
task.wait_all()
print("STRESS_AOT_MT_OK freed=" + str(st.freed))
EOF
"$EFTU" build --aot /tmp/eftu_stress_t/gc_mt.eftu /tmp/eftu_stress_t/gc_mt_bin >/dev/null
/tmp/eftu_stress_t/gc_mt_bin | grep -q "STRESS_AOT_MT_OK"

cat > /tmp/eftu_stress_t/mtlib.eftu << 'EOF'
fn alloc_work(n) {
    s = 0
    for i in 1..n {
        m = {"a": "x" + str(i), "b": [i, i + 1]}
        s += i
    }
    return s
}
EOF
"$EFTU" build --lib /tmp/eftu_stress_t/mtlib.eftu /tmp/eftu_stress_t/libmt.so >/dev/null
cat > /tmp/eftu_stress_t/mt_host.c << 'EOF'
#include <stdio.h>
#include <pthread.h>
#include "libmt.so.h"
static void* run_t(void* arg) {
    (void)arg;
    for (int k = 0; k < 20; k++) {
        double r = eftu_alloc_work(100.0);
        if ((int)r != 5050) return (void*)1;
    }
    return NULL;
}
int main(void) {
    pthread_t th[8];
    for (int i = 0; i < 8; i++) pthread_create(&th[i], NULL, run_t, NULL);
    for (int i = 0; i < 8; i++) { void* rv = NULL; pthread_join(th[i], &rv); if (rv) return 1; }
    printf("STRESS_LIB_8TH_OK\n");
    return 0;
}
EOF
cc -I/tmp/eftu_stress_t /tmp/eftu_stress_t/mt_host.c /tmp/eftu_stress_t/libmt.so -lpthread -Wl,-rpath,/tmp/eftu_stress_t -o /tmp/eftu_stress_t/mt_host
/tmp/eftu_stress_t/mt_host | grep -q "STRESS_LIB_8TH_OK"
rm -rf /tmp/eftu_stress_t

echo "✓ ALL VERIFICATION CHECKS PASSED (VM + Native + Pure x86_64 ELF64)!"
