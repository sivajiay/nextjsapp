# 🚀 Git Setup Guide

## Quick Setup (After Installing Git)

1. **Install Git**: Download from [git-scm.com](https://git-scm.com/download/win)
2. **Restart VS Code** 
3. **Run setup script**: 
   ```bash
   .\git-setup.bat
   ```

## Manual Setup Commands

If you prefer to run commands manually:

```bash
# Initialize repository
git init

# Add GitHub remote
git remote add origin https://github.com/sivajiay/nextjsapp.git

# Configure user (replace with your details)
git config user.name "Your Name"
git config user.email "your-email@example.com"

# Add all files
git add .

# Commit
git commit -m "Initial commit: Z API Voice Agent Dashboard"

# Push to GitHub
git branch -M main
git push -u origin main
```

## 📁 What Gets Committed

**✅ Included in Git:**
- Source code (`src/` folder)
- Configuration files (`package.json`, `tsconfig.json`, etc.)
- Documentation (`README.md`, this file)
- Build scripts and configs
- API integration code
- React components
- Tailwind CSS styles

**❌ Excluded by .gitignore:**
- `node_modules/` - Dependencies (recreated with `npm install`)
- `.next/` - Build output (recreated with `npm run build`)
- `.env*.local` - Environment variables (sensitive data)
- `*.log` - Log files
- IDE files (`.vscode/`, `.idea/`)
- OS files (`.DS_Store`, `Thumbs.db`)
- Cache directories
- Voice samples and recordings

## 🔗 Repository Structure

Your GitHub repository will contain:
```
nextjsapp/
├── src/                    # Source code
│   ├── app/               # Next.js App Router
│   │   ├── api/           # API routes
│   │   ├── globals.css    # Global styles
│   │   ├── layout.tsx     # Root layout
│   │   └── page.tsx       # Home page
│   └── components/        # React components
│       ├── dashboard/     # Dashboard components
│       └── layout/        # Layout components
├── public/                # Static assets
├── .gitignore            # Git ignore rules
├── package.json          # Dependencies
├── README.md             # Documentation
├── tailwind.config.js    # Tailwind config
├── tsconfig.json         # TypeScript config
└── next.config.js        # Next.js config
```