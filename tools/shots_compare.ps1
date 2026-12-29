param([string]$tag = "before")
# Screenshots of the main colour areas of the built site (dist/), for before/after comparisons.
$env:Path = [Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [Environment]::GetEnvironmentVariable("Path","User")
$root = Split-Path -Parent $PSScriptRoot
Get-CimInstance Win32_Process -Filter "Name='node.exe'" | Where-Object { $_.CommandLine -match 'serve\.js' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }
$srv = Start-Process node -ArgumentList "tools/serve.js", "dist" -WorkingDirectory $root -PassThru -WindowStyle Hidden
Start-Sleep -Milliseconds 800
$shots = [ordered]@{ hero = "/?debug"; why = "/?debug=only:showcase"; acc = "/?debug=only:accessories"; faq = "/?debug=only:faq"; contact = "/?debug=only:partner"; charger = "/products/chargers/hc-68/?debug"; warranty = "/warranty/?debug" }
try { foreach ($k in $shots.Keys) { & "$PSScriptRoot\shot.ps1" -url "http://localhost:8080$($shots[$k])" -out "$env:TEMP\cmp_${tag}_$k.png" -h 1100 | Out-Null } }
finally { Stop-Process -Id $srv.Id -Force -ErrorAction SilentlyContinue }
"done $tag"
