@echo off
echo ================================
echo FABNEST 3D Backend Server
echo ================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo After installation, restart this script.
    echo.
    pause
    exit /b
)

echo Node.js found: 
node --version
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo [INFO] Installing dependencies...
    echo This may take a few minutes...
    echo.
    call npm install
    echo.
)

echo [INFO] Starting server...
echo.
echo Server will run at: http://localhost:3000
echo.
echo Default Admin Account:
echo   Email: admin@fabnest3d.com
echo   Password: admin123
echo.
echo Press Ctrl+C to stop the server
echo.
echo ================================
echo.

node server.js
