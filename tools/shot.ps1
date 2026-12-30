param([string]$url = "http://localhost:8091/", [string]$out = "$env:TEMP\riotel_shot.png", [int]$w = 1440, [int]$h = 1600, [string]$js = "")
# Screenshot a page of the locally served site with headless Edge (reduced motion, so the end state shows),
# and print the page title. A JS error replaces the title with "ERR: ...".
# -js runs extra code ~0.5 s after load (e.g. click something).
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$prof = "$env:TEMP\riotel_edge_profile"
Start-Process -FilePath $edge -ArgumentList "--headless=new","--disable-gpu","--force-prefers-reduced-motion","--hide-scrollbars","--user-data-dir=$prof","--window-size=$w,$h","--virtual-time-budget=5000","--screenshot=$out",$url -Wait -NoNewWindow -RedirectStandardError "$env:TEMP\_es.txt"
Start-Process -FilePath $edge -ArgumentList "--headless=new","--disable-gpu","--force-prefers-reduced-motion","--user-data-dir=$prof","--window-size=$w,$h","--virtual-time-budget=5000","--dump-dom",$url -RedirectStandardOutput "$env:TEMP\_sd.txt" -RedirectStandardError "$env:TEMP\_es.txt" -Wait -NoNewWindow
[regex]::Match((Get-Content "$env:TEMP\_sd.txt" -Raw -Encoding UTF8), '<title>[^<]*</title>').Value
