#!/bin/bash

echo "Starting Legal Information Retrieval Frontend..."
echo ""
echo "Prerequisites:"
echo "- Make sure the LK-Legal-IR backend is running on http://localhost:8000"
echo "- Ensure you have Node.js and npm/bun installed"
echo ""
echo "Starting development server..."
echo ""

# Check if .env file exists, if not create one
if [ ! -f .env ]; then
    echo "Creating .env file with default backend URL..."
    echo "VITE_API_BASE_URL=http://localhost:8000" > .env
    echo ".env file created successfully!"
    echo ""
fi

# Install dependencies if node_modules doesn't exist
if [ ! -d node_modules ]; then
    echo "Installing dependencies..."
    if command -v npm &> /dev/null; then
        npm install
        if [ $? -ne 0 ]; then
            echo "Failed to install dependencies with npm, trying bun..."
            if command -v bun &> /dev/null; then
                bun install
                if [ $? -ne 0 ]; then
                    echo "Failed to install dependencies. Please check your Node.js installation."
                    exit 1
                fi
            else
                echo "Bun not found. Please install bun or check your npm installation."
                exit 1
            fi
        fi
    elif command -v bun &> /dev/null; then
        bun install
        if [ $? -ne 0 ]; then
            echo "Failed to install dependencies with bun. Please check your installation."
            exit 1
        fi
    else
        echo "Neither npm nor bun found. Please install Node.js or bun."
        exit 1
    fi
    echo "Dependencies installed successfully!"
    echo ""
fi

# Start the development server
echo "Starting development server..."
echo "Frontend will be available at: http://localhost:5173"
echo "Backend should be running at: http://localhost:8000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

if command -v npm &> /dev/null; then
    npm run dev
    if [ $? -ne 0 ]; then
        echo "Failed to start with npm, trying bun..."
        if command -v bun &> /dev/null; then
            bun dev
            if [ $? -ne 0 ]; then
                echo "Failed to start development server. Please check your setup."
                exit 1
            fi
        else
            echo "Bun not found. Please install bun or check your npm installation."
            exit 1
        fi
    fi
elif command -v bun &> /dev/null; then
    bun dev
    if [ $? -ne 0 ]; then
        echo "Failed to start development server. Please check your setup."
        exit 1
    fi
else
    echo "Neither npm nor bun found. Please install Node.js or bun."
    exit 1
fi



