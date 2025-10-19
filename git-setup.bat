@echo off
echo Setting up Git repository for Next.js Z API Dashboard...

REM Check if Git is installed
git --version >nul 2>&1
if errorlevel 1 (
    echo Error: Git is not installed or not in PATH
    echo Please install Git from: https://git-scm.com/download/win
    echo Then restart VS Code and run this script again
    pause
    exit /b 1
)

echo Git found! Setting up repository...

REM Initialize Git repository
echo Initializing Git repository...
git init

REM Add remote repository
echo Adding GitHub remote repository...
git remote add origin https://github.com/sivajiay/nextjsapp.git

REM Configure user (you may want to change these)
echo Setting up Git user configuration...
git config user.name "Sivajiay"
git config user.email "your-email@example.com"

REM Add all files to staging (respecting .gitignore)
echo Adding files to Git...
git add .

REM Show what will be committed
echo.
echo Files to be committed:
git status --short

echo.
echo Ready to commit? Press any key to continue or Ctrl+C to cancel...
pause

REM Commit with message
echo Creating initial commit...
git commit -m "Initial commit: Next.js Z API Voice Agent Dashboard

Features:
- Next.js 15 with TypeScript and Tailwind CSS
- Z API integration for voice agents management
- Real-time call analytics and monitoring
- Responsive dashboard UI with dark mode
- Voice agent creation and management
- Call history tracking with costs
- Phone number management
- Multi-provider voice support (11Labs, Azure)
- FastAPI backend integration
- Professional dashboard layout with sidebar navigation"

REM Try to push to GitHub
echo.
echo Pushing to GitHub repository...
echo Note: You may need to authenticate with GitHub
git branch -M main
git push -u origin main

if errorlevel 0 (
    echo.
    echo ✅ SUCCESS: Repository setup complete!
    echo 🎉 Your Next.js dashboard is now on GitHub!
    echo 🔗 Repository URL: https://github.com/sivajiay/nextjsapp
    echo.
    echo Next steps:
    echo 1. Visit the GitHub repository to see your code
    echo 2. Set up GitHub Pages for deployment if needed
    echo 3. Configure any additional collaborators
) else (
    echo.
    echo ⚠️  There was an issue pushing to GitHub.
    echo This might be due to:
    echo 1. Authentication required - you may need to login to GitHub
    echo 2. Repository permissions
    echo 3. Network connectivity
    echo.
    echo You can try pushing manually with: git push -u origin main
)

echo.
pause