@echo off
title Thiagarajar College Website

echo ==========================================
echo     THIAGARAJAR COLLEGE LANDING PAGE
echo ==========================================
echo.

cd /d "%~dp0"

if not exist "node_modules" (
  echo Installing dependencies...
  call npm.cmd install
  echo.
)

echo Starting development server...
echo Browser will open at http://localhost:5173/
echo.

call npm.cmd run dev -- --open

pause
