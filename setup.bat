@echo off
REM Quick Start Script for Auth Dashboard Application (Windows)
REM This script sets up the entire development environment

echo ================================
echo Auth Dashboard - Quick Start Setup
echo ================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed. Please install Node.js 18+ first.
    exit /b 1
)

echo [OK] Node.js is installed
node -v
echo.

REM Install root dependencies
echo Installing root dependencies...
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install root dependencies
    exit /b 1
)
echo.

REM Install backend dependencies
echo Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install backend dependencies
    exit /b 1
)
cd ..
echo.

REM Install frontend dependencies
echo Installing frontend dependencies...
cd frontend
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install frontend dependencies
    exit /b 1
)
cd ..
echo.

REM Create environment files
echo Setting up environment variables...

if not exist backend\.env (
    copy backend\.env.example backend\.env
    echo [OK] Created backend\.env
    echo [WARNING] Please update backend\.env with your MongoDB URI and JWT secret
) else (
    echo [WARNING] backend\.env already exists, skipping...
)

if not exist frontend\.env.local (
    copy frontend\.env.example frontend\.env.local
    echo [OK] Created frontend\.env.local
) else (
    echo [WARNING] frontend\.env.local already exists, skipping...
)

REM Create logs directory
if not exist backend\logs mkdir backend\logs
echo [OK] Created backend\logs directory
echo.

echo ================================
echo Setup complete!
echo ================================
echo.
echo Next steps:
echo 1. Update backend\.env with your configuration
echo 2. Start MongoDB (or use Docker: docker run -d -p 27017:27017 mongo:7.0)
echo 3. Seed the database: cd backend ^&^& npm run seed
echo 4. Start the application: npm run dev
echo.
echo Application URLs:
echo    Frontend: http://localhost:3000
echo    Backend:  http://localhost:5000
echo    API Docs: http://localhost:5000/api/v1/health
echo.
echo Demo credentials (after seeding):
echo    Email: john@example.com
echo    Password: Password123
echo.
echo Happy coding!
pause
