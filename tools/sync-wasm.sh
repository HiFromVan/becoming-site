#!/bin/bash
# 从本机的 becoming 研究仓库编译实验代码成 WebAssembly，复制进网站。
# 用法：tools/sync-wasm.sh   （becoming 仓库默认在 ../becoming，可用 BECOMING=路径 覆盖）
set -euo pipefail
cd "$(dirname "$0")/.."
B="${BECOMING:-../becoming}"
commit=$(git -C "$B" rev-parse --short HEAD)
dirty=$(git -C "$B" status --porcelain crates/selfworld | head -1)
[ -n "$dirty" ] && echo "提示：becoming 的 crates/selfworld 有未提交的改动，网页上显示的版本号会对不上" >&2
(cd "$B" && cargo build -q -p selfworld --lib --release --target wasm32-unknown-unknown)
cp "$B/target/wasm32-unknown-unknown/release/selfworld.wasm" public/lab/vehicle/selfworld.wasm
printf '{ "crate": "selfworld", "commit": "%s" }\n' "$commit" > public/lab/vehicle/version.json
echo "已更新 public/lab/vehicle/selfworld.wasm（becoming@${commit}，$(wc -c < public/lab/vehicle/selfworld.wasm | tr -d ' ') 字节）"
