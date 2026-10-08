# Gera a pasta dist/ pronta para publicar (CSS/JS minificados). Uso: powershell -File build.ps1
$ErrorActionPreference = "Stop"
$root = $PSScriptRoot
$dist = Join-Path $root "dist"

if (Test-Path $dist) { Remove-Item -Recurse -Force $dist }
New-Item -ItemType Directory -Force "$dist\assets" | Out-Null

Copy-Item "$root\index.html" "$dist\index.html"
Copy-Item "$root\assets\logo.png" "$dist\assets\logo.png"
Copy-Item -Recurse "$root\assets\fonts" "$dist\assets\fonts"
Copy-Item -Recurse "$root\assets\vendor" "$dist\assets\vendor"

npx.cmd -y esbuild "$root\styles.css" --minify --outfile="$dist\styles.css" --log-level=warning
npx.cmd -y esbuild "$root\script.js" --minify --target=es2020 --outfile="$dist\script.js" --log-level=warning
npx.cmd -y esbuild "$root\assets\icons.js" --minify --outfile="$dist\assets\icons.js" --log-level=warning

Get-ChildItem $dist -Recurse -File | ForEach-Object { "{0,8} KB  {1}" -f [math]::Round($_.Length / 1KB, 1), $_.FullName.Substring($dist.Length + 1) }
