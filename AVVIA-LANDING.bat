@echo off
cd /d "%~dp0"
if not exist node_modules call npm install
start "" cmd /c "timeout /t 8 >nul & start http://localhost:3000/vendi-locale?edit=1"
call npm run dev
pause
