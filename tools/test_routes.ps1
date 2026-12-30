param([string]$root = "src", [switch]$spa)
# Serve the site locally and screenshot a set of pages; prints each page's title (or "ERR: ..." on a JS error).
$env:Path = [Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [Environment]::GetEnvironmentVariable("Path","User")
$here = Split-Path -Parent $PSScriptRoot
$argsList = @("tools/serve.js", $root); if ($spa) { $argsList += "--spa" }
$env:PORT = "8091"; $srv = Start-Process node -ArgumentList $argsList -WorkingDirectory $here -PassThru -WindowStyle Hidden
Start-Sleep -Milliseconds 800
$pages = @("/", "/products/phones/roks/", "/products/data-cables/", "/products/data-cables/hx-32/", "/products/speakers/hs35/", "/#phone-raix", "/#cables/hx-45",
           "/products/phones/", "/products/earbuds/hw-36/", "/privacy-policy/", "/warranty/", "/no-such-page/")
$i = 0
try {
  foreach ($p in $pages) {
    $u = if ($p.Contains("#")) { $p.Replace("#", "?debug#") } else { "$p`?debug" }
    $t = & "$PSScriptRoot\shot.ps1" -url "http://localhost:8091$u" -out "$env:TEMP\t_$i.png"
    "{0,-34} {1}" -f $p, $t
    $i++
  }
} finally { Stop-Process -Id $srv.Id -Force }
