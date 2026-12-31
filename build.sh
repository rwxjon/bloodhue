#!/bin/sh
# Compila Bloodhue y deja la web en dist/Bloodhue.html. Necesita Blood 0.0.28, clang 16+ y wasm-ld.
set -eu
cd "$(dirname "$0")"
mkdir -p target dist
# Las dos compilaciones no dependen entre sí, así que van a la vez.
blood build bloodhue.wasm.bw_call -o target/bloodhue.wasm --emit cdylib --target wasm32-unknown-unknown --opt "${OPT:-3}" --lto full &
wasm=$!
blood build bloodhue.site.main -o target/bloodhue-site
wait "$wasm"
./target/bloodhue-site target/bloodhue.wasm site/assets dist/Bloodhue.html
