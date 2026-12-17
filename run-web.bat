@echo off
title MindX Can Tho - Khoi dong Website
set "PATH=C:\Program Files\nodejs;C:\Program Files\MongoDB\Server\9.0\bin;C:\Program Files\MongoDB\Server\8.0\bin;%PATH%"

echo ==================================================
echo   KHOI DONG WEBSITE MINDX CAN THO (MERN + VITE)
echo ==================================================

if not exist "%~dp0server\node_modules" (
  echo [1/3] Dang cai dat thu vien Backend...
  call npm.cmd install --prefix "%~dp0server"
)

if not exist "%~dp0client\node_modules" (
  echo [2/3] Dang cai dat thu vien Frontend...
  call npm.cmd install --prefix "%~dp0client"
)

echo [3/3] Dang khoi dong Backend (port 5000) va Frontend (port 5173)...
start "MindX Backend API" cmd /k "cd /d %~dp0server && npm.cmd run dev"
timeout /t 2 /nobreak >nul
start "MindX Frontend Vite" cmd /k "cd /d %~dp0client && npm.cmd run dev"

echo.
echo Website dang chay tai: http://localhost:5173
echo Trang Quan tri CMS:   http://localhost:5173/admin
echo.
pause
