@echo off
setlocal enabledelayedexpansion
title KANNIMAR - Development Server

echo ==============================================================================
echo KANNIMAR AGRO PROCESSING - LAUNCHING LOCAL DEVELOPMENT
echo ==============================================================================
echo.

cd /d "%~dp0"

if not exist ".env" (
    echo [ERROR] .env file is missing.
    echo Please run SETUP.bat first to initialize your environment.
    pause
    exit /b 1
)

echo Checking Neon PostgreSQL configuration in .env...
call node src\backend\database\scripts\check-connection.mjs

echo.
echo ------------------------------------------------------------------------------
echo LOCAL ACCESS ENDPOINTS:
echo   - Web Platform:  http://localhost:5173
echo   - Backend API:   http://localhost:5173/api/v1/enquiries
echo   - Health Check:  http://localhost:5173/api/v1/health
echo ------------------------------------------------------------------------------
echo Starting Vite server with integrated backend API...
echo (Press Ctrl+C to terminate)
echo.

call npm run dev
if %ERRORLEVEL% neq 0 (
    echo.
    echo [ERROR] Development server terminated with code %ERRORLEVEL%.
    pause
    exit /b %ERRORLEVEL%
)

