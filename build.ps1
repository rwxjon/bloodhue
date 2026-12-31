# Compila Bloodhue en Windows y deja la web en dist\Bloodhue.html.
# Necesita Blood 0.0.28, LLVM 16+ (clang, lld-link, wasm-ld) y las C++ Build Tools de Visual Studio.
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
New-Item -ItemType Directory -Force target, dist | Out-Null
blood build bloodhue.wasm.bw_call -o target/bloodhue.wasm --emit cdylib --target wasm32-unknown-unknown --opt 3 --lto full
if ($LASTEXITCODE) { exit $LASTEXITCODE }
blood build bloodhue.site.main -o target/bloodhue-site.exe
if ($LASTEXITCODE) { exit $LASTEXITCODE }
& ./target/bloodhue-site.exe target/bloodhue.wasm site/assets dist/Bloodhue.html
exit $LASTEXITCODE
