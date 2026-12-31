#!/bin/sh
# Compila Bloodhue y deja la web en dist/Bloodhue.html. Necesita Blood 0.0.28, clang 16+ y wasm-ld.
# The website, as it is published, goes in dist/web.
set -eu
cd "$(dirname "$0")"
rm -rf dist/web
mkdir -p target dist/web
# Las dos compilaciones no dependen entre sí, así que van a la vez.
blood build bloodhue.wasm.bw_call -o target/bloodhue.wasm --emit cdylib --target wasm32-unknown-unknown --opt "${OPT:-3}" --lto full &
wasm=$!
blood build bloodhue.site.main -o target/bloodhue-site
wait "$wasm"
./target/bloodhue-site target/bloodhue.wasm site/assets dist
cp -R site/public/. dist/web/
# The app asks for the pictures of the Learn screen one by one.
cp -R site/assets/learn dist/web/
# Blood writes files that only their owner can read, and GitHub Pages needs to read them.
chmod -R go+rX dist/web
