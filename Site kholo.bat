@echo off
rem Double-click: builds the site and opens it in the browser (http://localhost:8080).
rem Opening index.html directly does not show the photos, because the pages use site addresses (/assets/...).
rem Close this window to stop the local site.
cd /d "%~dp0"
set "PATH=%PATH%;C:\Users\RIOTEL\AppData\Local\Programs\node-v22.24.0-win-x64"
node build.js
start "" http://localhost:8080/
node tools\serve.js dist
