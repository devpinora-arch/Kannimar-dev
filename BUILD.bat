@echo off
setlocal enabledelayedexpansion
title KANNIMAR - Production Build

echo ==============================================================================
echo KANNIMAR AGRO PROCESSING - PRODUCTION BUILD PIPELINE
echo Zero Prisma Dependencies - Direct Neon PostgreSQL
echo ==============================================================================
echo.

cd /d "%~dp0"

echo [1/3] Running static code quality analysis (oxlint)...
call npm run lint
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Lint check failed. Please resolve lint issues before building.
    pause
    exit /b %ERRORLEVEL%
)
echo [OK] Lint checks passed with 0 errors.

echo.
echo [2/3] Compiling React application and production bundle (vite build)...
call npm run build
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Build failed.
    pause
    exit /b %ERRORLEVEL%
)
echo [OK] Production assets compiled.

echo.
echo [3/3] Verifying distribution artifacts...
if not exist "dist\index.html" (
    echo [ERROR] Build output verification failed: dist\index.html not found.
    pause
    exit /b 1
)

echo [OK] Production output verified: dist\index.html exists.
echo.
echo ==============================================================================
echo BUILD COMPLETED SUCCESSFULLY!
echo Artifacts ready in dist\ folder for production deployment.
echo To preview the production bundle locally:
echo   npm run preview   (or START-PRODUCTION.bat)
echo ==============================================================================
echo.
pause

