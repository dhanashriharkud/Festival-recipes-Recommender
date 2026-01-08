# 🚀 How to Run the Project

## Local Development Server

### Option 1: Python (Recommended)

**Python 3:**
```bash
python -m http.server 8000
```

**Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

Then open: **http://localhost:8000**

### Option 2: Node.js

```bash
npx serve
```

Or:
```bash
npx http-server
```

### Option 3: PHP

```bash
php -S localhost:8000
```

### Option 4: VS Code Live Server

1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## 🌐 Access Your Site

After starting the server, open in browser:
```
http://localhost:8000
```

## 📝 Quick Start

1. Open terminal in project folder
2. Run: `python -m http.server 8000`
3. Open browser: `http://localhost:8000`
4. Done! ✅

## ⚠️ Important

- **Don't** just double-click `index.html` (some features won't work)
- **Always** use a local server (Python, Node, PHP, or Live Server)
- This is required for loading `data/recipes.json` file

## 🛑 Stop Server

Press `Ctrl + C` in terminal to stop the server.

