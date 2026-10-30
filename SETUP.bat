@echo off
setlocal enabledelayedexpansion
title KANNIMAR - Windows Environment Setup

echo ==============================================================================
echo KANNIMAR AGRO PROCESSING PLATFORM - WINDOWS SETUP
echo Database Engine: Neon PostgreSQL (Direct pg Driver, Zero Prisma Dependency)
echo ==============================================================================
echo.

cd /d "%~dp0"

echo [1/5] Checking Node.js installation...
where node >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo Please install Node.js 20.x or later from https://nodejs.org/
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo [OK] Detected Node.js: %NODE_VERSION%

echo.
echo [2/5] Checking npm package manager...
where npm >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo [ERROR] npm is not found in PATH.
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('npm -v') do set NPM_VERSION=%%i
echo [OK] Detected npm: %NPM_VERSION%

echo.
echo [3/5] Verifying environment configuration files...
if not exist ".env" (
    echo [NOTICE] Root .env not found. Copying template from .env.example...
    copy ".env.example" ".env" >nul
    echo [OK] Created root .env. Please configure your Neon DATABASE_URL credentials.
) else (
    echo [OK] Root .env exists.
)

if not exist "src\backend\.env" (
    if exist "src\backend\.env.example" (
        copy "src\backend\.env.example" "src\backend\.env" >nul
        echo [OK] Created src\backend\.env from template.
    )
)

echo.
echo [4/5] Installing application dependencies via npm...
call npm install
if %ERRORLEVEL% neq 0 (
    echo [ERROR] npm install encountered errors.
    pause
    exit /b 1
)
echo [OK] Dependencies installed successfully.

echo.
echo [5/5] Verifying Neon PostgreSQL connection and schema...
call node src\backend\database\scripts\check-connection.mjs

echo.
echo ==============================================================================
echo SETUP COMPLETED SUCCESSFULLY!
echo.
echo To run migrations against Neon PostgreSQL:
echo   npm run db:migrate   (or node src\backend\database\scripts\migrate.mjs)
echo.
echo To launch development servers:
echo   START-DEV.bat
echo.
echo To compile production bundle:
echo   BUILD.bat
echo ==============================================================================
echo.
pause

