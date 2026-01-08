# 🚀 Quick Start Guide

## Local Development Server

### Start Server

**Python 3:**
```bash
python -m http.server 8000
```

**Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

**Node.js:**
```bash
npx serve
```

**PHP:**
```bash
php -S localhost:8000
```

Then open: `http://localhost:8000`

## GitHub Pages Deployment

### 1. Initialize Git
```bash
git init
git add .
git commit -m "Initial commit: Festival Recipes Recommender"
git branch -M main
```

### 2. Create GitHub Repository
- Go to https://github.com/new
- Create a new repository (don't initialize with README)
- Copy the repository URL

### 3. Push to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

### 4. Enable GitHub Pages
- Go to repository Settings → Pages
- Source: `main` branch, `/ (root)` folder
- Save

### 5. Access Your Site
```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

## Project Structure

```
festival-recipies/
├── index.html          # Main entry point
├── style.css           # All CSS styles
├── script.js           # All JavaScript
├── data/
│   └── recipes.json    # Recipe data
├── images/             # Images folder
├── .gitignore
├── README.md
└── DEPLOYMENT.md
```

## Features

✅ Festival recipe search
✅ Ingredient filtering
✅ TheMealDB API integration
✅ Step-by-step cooking guide
✅ Recipe ratings
✅ YouTube videos
✅ Multi-language support
✅ Responsive design

---

**For detailed instructions, see DEPLOYMENT.md**

