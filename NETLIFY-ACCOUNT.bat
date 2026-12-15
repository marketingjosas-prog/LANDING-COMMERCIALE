@echo off
cd /d "%~dp0"
echo Account Netlify collegato a questo PC:
call npx netlify-cli status
echo.
pause
