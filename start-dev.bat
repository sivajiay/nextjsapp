@echo off
echo Setting up Node.js PATH and starting Next.js development server...

REM Add Node.js to PATH for this session
set PATH=%PATH%;C:\Program Files\nodejs

REM Verify Node.js is working
echo Checking Node.js version...
node --version
echo Checking npm version...
npm --version

REM Install dependencies if node_modules doesn't exist
if not exist "node_modules" (
    echo Installing dependencies...
    npm install
) else (
    echo Dependencies already installed
)

REM Start the development server
echo Starting Next.js development server...
echo Open your browser to: http://localhost:3000
npm run dev