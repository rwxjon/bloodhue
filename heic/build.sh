#!/bin/sh
# Builds the HEIC decoder and leaves it where the site takes it from. It needs Rust, which picks the
# version in rust-toolchain.toml. The result is in the repository, so this only has to run after changing
# something in this folder.
set -eu
cd "$(dirname "$0")"
# Paths of this machine would end up inside the file, and it would differ from one computer to another.
export RUSTFLAGS="--remap-path-prefix=${CARGO_HOME:-$HOME/.cargo}=cargo --remap-path-prefix=$PWD=heic"
cargo build --release --locked --target wasm32-unknown-unknown --target-dir ../target/heic
cp ../target/heic/wasm32-unknown-unknown/release/bloodhue_heic.wasm ../site/assets/vendor/heic.wasm
