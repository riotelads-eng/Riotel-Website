@echo off
rem Double-click: sends the website code to GitHub (github.com/riotelads-eng/riotel-website).
rem First time only: this window shows a CODE and the address github.com/login/device.
rem Open that address, type the code, click Authorize. After that it never asks again.
cd /d "%~dp0"
set GCM_GITHUB_AUTHMODES=device
echo.
echo  GitHub login: neeche jo CODE aayega, use https://github.com/login/device pe daalo, phir Authorize dabao.
echo.
git push -u origin main
echo.
if errorlevel 1 (echo  Kuch gadbad hui - upar ka message Claude ko bhejo.) else (echo  Ho gaya! Code GitHub pe pahunch gaya.)
pause
