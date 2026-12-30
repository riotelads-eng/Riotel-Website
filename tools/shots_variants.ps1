# Screenshots of the colour styles in tools/variants/ (plus the current look) and one comparison sheet per area.
$env:Path = [Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [Environment]::GetEnvironmentVariable("Path","User")
$root = Split-Path -Parent $PSScriptRoot
Get-CimInstance Win32_Process -Filter "Name='node.exe'" | Where-Object { $_.CommandLine -match 'serve\.js' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }
$srv = Start-Process node -ArgumentList "tools/serve.js", "dist" -WorkingDirectory $root -PassThru -WindowStyle Hidden
Start-Sleep -Milliseconds 800
$styles = @("now") + (Get-ChildItem "$PSScriptRoot\variants" -Filter *.css | ForEach-Object { $_.BaseName })
$areas = [ordered]@{ hero = "/?debug"; why = "/?debug=only:showcase"; contact = "/?debug=only:partner"; charger = "/products/chargers/hc-68/?debug" }
try {
  foreach ($s in $styles) { foreach ($a in $areas.Keys) {
    $u = "http://localhost:8080$($areas[$a])" + $(if ($s -ne "now") { "&css=$s" } else { "" })
    & "$PSScriptRoot\shot.ps1" -url $u -out "$env:TEMP\var_${s}_$a.png" -h 1000 | Out-Null
  } }
} finally { Stop-Process -Id $srv.Id -Force -ErrorAction SilentlyContinue }
$styles -join ","
