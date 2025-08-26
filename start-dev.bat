@echo off
echo Starting Legal Information Retrieval Frontend...
echo.
echo Prerequisites:
echo - Make sure the LK-Legal-IR backend is running on http://localhost:8000
echo - Ensure you have Node.js and npm/bun installed
echo.
echo Starting development server...
echo.

REM Check if .env file exists, if not create one
if not exist .env (
    echo Creating .env file with default backend URL...
    echo VITE_API_BASE_URL=http://localhost:8000 > .env
    echo .env file created successfully!
    echo.
)

REM Install dependencies if node_modules doesn't exist
if not exist node_modules (
    echo Installing dependencies...
    npm install
    if errorlevel 1 (
        echo Failed to install dependencies with npm, trying bun...
        bun install
        if errorlevel 1 (
            echo Failed to install dependencies. Please check your Node.js installation.
            pause
            exit /b 1
        )
    )
    echo Dependencies installed successfully!
    echo.
)

REM Start the development server
echo Starting development server...
echo Frontend will be available at: http://localhost:5173
echo Backend should be running at: http://localhost:8000
echo.
echo Press Ctrl+C to stop the server
echo.

npm run dev
if errorlevel 1 (
    echo Failed to start with npm, trying bun...
    bun dev
    if errorlevel 1 (
        echo Failed to start development server. Please check your setup.
        pause
        exit /b 1
    )
)

pause
