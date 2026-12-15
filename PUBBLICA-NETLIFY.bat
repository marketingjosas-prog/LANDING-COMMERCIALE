@echo off
cd /d "%~dp0"
set NETLIFY_SITE_ID=08691c63-77a1-4351-862d-340a52d16b9a
(
echo ---- BUILD
call npm run build
if errorlevel 1 (echo ERRORE_BUILD) else (
echo ---- DEPLOY
call npx netlify-cli deploy --dir=dist --prod --site 08691c63-77a1-4351-862d-340a52d16b9a
)
) > netlify-deploy-log.txt 2>&1
type netlify-deploy-log.txt
echo.
echo Finito. Puoi chiudere questa finestra.
pause
