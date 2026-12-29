# Opens every built page in headless Edge (via the local server, with ?debug) and reports pages whose
# title turned into "ERR: ..." (a JavaScript error) or that did not load.
$env:Path = [Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [Environment]::GetEnvironmentVariable("Path","User")
$root = Split-Path -Parent $PSScriptRoot
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
Get-CimInstance Win32_Process -Filter "Name='node.exe'" | Where-Object { $_.CommandLine -match 'serve\.js' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }
$srv = Start-Process node -ArgumentList "tools/serve.js", "dist" -WorkingDirectory $root -PassThru -WindowStyle Hidden
Start-Sleep -Milliseconds 800
$pages = Get-ChildItem "$root\dist" -Recurse -Filter index.html | ForEach-Object { "/" + ($_.DirectoryName.Substring("$root\dist".Length).TrimStart("\") -replace "\\", "/") + "/" } | ForEach-Object { $_ -replace "^//$", "/" }
$bad = 0
try {
  foreach ($p in $pages) {
    Start-Process -FilePath $edge -ArgumentList "--headless=new", "--disable-gpu", "--force-prefers-reduced-motion", "--user-data-dir=$env:TEMP\riotel_qa_profile", "--window-size=1440,1200", "--virtual-time-budget=4000", "--dump-dom", "http://localhost:8080$p`?debug" -RedirectStandardOutput "$env:TEMP\_qa.txt" -RedirectStandardError "$env:TEMP\_qae.txt" -Wait -NoNewWindow
    $t = [regex]::Match((Get-Content "$env:TEMP\_qa.txt" -Raw -Encoding UTF8), '<title>([^<]*)</title>').Groups[1].Value
    if (-not $t -or $t.StartsWith("ERR")) { "PROBLEM  $p  -> $t"; $bad++ }
  }
} finally { Stop-Process -Id $srv.Id -Force -ErrorAction SilentlyContinue }
"Checked $($pages.Count) pages, $bad with problems."
