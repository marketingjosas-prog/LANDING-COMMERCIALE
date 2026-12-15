@echo off
cd /d "%~dp0"
(
echo ---- STATUS
call npx netlify-cli status
echo ---- SITES
call npx netlify-cli sites:list
echo ---- STATE
if exist .netlify\state.json (type .netlify\state.json) else (echo nessun .netlify\state.json)
) > netlify-log.txt 2>&1
type netlify-log.txt
echo.
echo Finito. Puoi chiudere questa finestra.
pause
