@echo off
setlocal
set "TAKEMI_NODE=%LOCALAPPDATA%\CodexDreamSkin\engine\runtime\node\node.exe"
if not exist "%TAKEMI_NODE%" (echo Install original Codex Dream Skin 1.5.26 first.& pause& exit /b 1)
"%TAKEMI_NODE%" "%~dp0..\tools\install-compatible-theme.mjs" --restore
if errorlevel 1 (echo Operation stopped. Read the error above.) else (echo Done. Choose the theme in Dream Skin and click Apply.)
pause
