@echo off
title Riotel website - local (is window ko BAND MAT KARNA)
rem Double-click: builds the site, starts the local web server and opens http://localhost:8080 in the browser.
rem Opening index.html directly does not show the photos, because the pages use site addresses (/assets/...).
cd /d "%~dp0"
set "PATH=%PATH%;C:\Users\RIOTEL\AppData\Local\Programs\node-v22.24.0-win-x64"
echo.
echo  Website ban rahi hai...
node build.js
if errorlevel 1 (echo. & echo  Build mein gadbad hui - upar ka message Claude ko bhejo. & pause & exit /b 1)
echo.
echo  ============================================================
echo   Website chal rahi hai:  http://localhost:8080
echo   Jab tak ye kaali window KHULI hai, tab tak site chalegi.
echo   Is window ko band karoge to photos aana band ho jayengi.
echo   Kaam ho jaye to tab is window ko band karna.
echo  ============================================================
echo.
rem open the browser a moment after the server has started
start "" /min cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:8080/"
node tools\serve.js dist
echo.
echo  Server band ho gaya. Dobara chalane ke liye "Site kholo.bat" double-click karo.
pause
