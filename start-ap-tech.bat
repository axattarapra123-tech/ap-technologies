@echo off
title AP Technologies Launcher
color 0B
echo ==============================================
echo  AP Technologies - Full-Stack Server Launcher
echo ==============================================
echo.

echo [1/3] Booting Express API Backend (Port 5000)...
start "AP Tech Backend API" cmd /k "cd /d d:\ap-technologies\backend && npm run dev"

echo [2/3] Booting Next.js Frontend Client (Port 3000)...
start "AP Tech Next.js Client" cmd /k "cd /d d:\ap-technologies\frontend && npm run dev"

echo [3/3] Waiting 5 seconds for developer servers to initialize...
timeout /t 5 /nobreak >nul

echo.
echo Launching default web browser to http://localhost:3000...
start http://localhost:3000
echo.
echo ==========================================================
echo  DONE! Both servers are running in the background CMD windows.
echo  To shut down, simply close the API and Frontend terminal windows.
echo  Press any key to exit this launcher window.
echo ==========================================================
pause >nul
