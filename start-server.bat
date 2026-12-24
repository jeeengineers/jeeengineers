@echo off
cd /d "%~dp0"
set "PORT=8000"

where python >nul 2>nul
if %errorlevel% equ 0 (
  echo Starting local server on http://localhost:%PORT%/ (Python)
  start "" "http://localhost:%PORT%/"
  python -m http.server %PORT%
  goto :end
)

where npx >nul 2>nul
if %errorlevel% equ 0 (
  echo Starting local server on http://localhost:%PORT%/ (Node serve)
  start "" "http://localhost:%PORT%/"
  npx --yes serve -l %PORT%
  goto :end
)

echo No Python or Node.js found in PATH.
echo Install Python or Node.js, or use VS Code's Live Server extension.
pause

:end