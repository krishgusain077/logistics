@echo off
title Urban Logistics — Dev Server
echo.
echo  =========================================
echo   Urban Logistics India — React / Vite
echo  =========================================
echo.

cd /d "%~dp0INPUT_FILES\STARTER_REACT"

echo  Installing dependencies...
call npm install

echo.
echo  Starting dev server...
echo  Open: http://localhost:5173
echo.
call npm run dev
pause
