@echo off
setlocal enabledelayedexpansion
title KANNIMAR - Production Preview Server

echo ==============================================================================
echo KANNIMAR AGRO PROCESSING - PRODUCTION PREVIEW SERVER
echo ==============================================================================
echo.

cd /d "%~dp0"

if not exist "dist\index.html" (
    echo [ERROR] Compiled production distribution not found.
    echo Please run BUILD.bat to build the application first.
    pause
    exit /b 1
)

echo Starting production preview server...
echo Serving static assets from dist\
echo.
call npm run preview
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Production server exited with error code %ERRORLEVEL%.
    pause
    exit /b %ERRORLEVEL%
)

