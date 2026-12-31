# Compila Bloodhue en Windows y deja la web en dist\Bloodhue.html.
# The website, as it is published, goes in dist\web.
# Necesita Blood 0.0.28, LLVM 16+ (clang, lld-link, wasm-ld) y las C++ Build Tools de Visual Studio.
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
if (Test-Path dist/web) { Remove-Item -Recurse -Force dist/web }
New-Item -ItemType Directory -Force target, dist/web | Out-Null
blood build bloodhue.wasm.bw_call -o target/bloodhue.wasm --emit cdylib --target wasm32-unknown-unknown --opt 3 --lto full
if ($LASTEXITCODE) { exit $LASTEXITCODE }
blood build bloodhue.site.main -o target/bloodhue-site.exe
if ($LASTEXITCODE) { exit $LASTEXITCODE }
& ./target/bloodhue-site.exe target/bloodhue.wasm site/assets dist
if ($LASTEXITCODE) { exit $LASTEXITCODE }
Copy-Item -Recurse site/public/* dist/web
# The app asks for the pictures of the Learn screen one by one.
Copy-Item -Recurse site/assets/learn dist/web
