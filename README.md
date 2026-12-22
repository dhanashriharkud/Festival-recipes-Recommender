# 🎉 Festival Recipes Recommender

A static web application for discovering festival recipes by festival and available ingredients, with multilingual support and external recipe API integration.

## Technology stack

HTML, CSS, JavaScript, JSON, TheMealDB API and browser localStorage. No backend required.

## ✨ Features

- **Festival-based recipe recommendations** - Browse recipes by Indian festivals
- **Ingredient-based search** - Find recipes using available ingredients
- **Multi-language support** - 20+ Indian languages supported
- **TheMealDB API Integration** - Access to international recipes
- **Step-by-step cooking guide** - Interactive cooking instructions
- **YouTube video integration** - Watch cooking videos
- **Recipe ratings** - Rate and review recipes (stored in browser)
- **Responsive design** - Designed for mobile, tablet and desktop
- **Real-time countdown timers** - See days left for each festival
- **Ingredient auto-suggestions** - Smart auto-complete for common ingredients

## 📁 Project Structure

```
festival-recipies/
├── index.html          # Main entry point
├── style.css           # All CSS styles
├── script.js           # All JavaScript functionality
├── data/
│   └── recipes.json    # Recipe data (festivals, recipes, videos)
├── images/             # Images folder (for recipe images)
├── .gitignore         # Git ignore file
└── README.md          # This file
```

## 🚀 Local Development

### Option 1: Simple HTTP Server (Recommended)

**Using Python:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Using Node.js:**
```bash
npx serve
# or
npx http-server
```

**Using PHP:**
```bash
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

### Option 2: Open Directly

Simply open `index.html` in your web browser (some features may not work due to CORS).

## 📝 GitHub Pages Deployment

### Step 1: Initialize Git Repository

```bash
git init
git add .
git commit -m "Initial commit: Festival Recipes Recommender"
git branch -M main
```

### Step 2: Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon in the top right → "New repository"
3. Name your repository (e.g., `festival-recipes-recommender`)
4. **Don't** initialize with README, .gitignore, or license (we already have these)
5. Click "Create repository"

### Step 3: Push to GitHub

```bash
# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name.

### Step 4: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on **Settings** tab
3. Scroll down to **Pages** section (in the left sidebar)
4. Under **Source**, select **main** branch
5. Select **/ (root)** folder
6. Click **Save**

### Step 5: Access Your Site

Your site will be available at:
```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

**Note:** It may take a few minutes for the site to be live. GitHub will show you the URL once it's ready.

## 🎮 How to Use

1. **Select Language** - Choose from 20+ Indian languages
2. **Pick a Festival** - See countdown timer and popular recipes
3. **Enter Ingredients** - Type ingredients with auto-suggestions
4. **Get Results** - Click "Search" for:
   - 🎯 **Festival Recipes** - Traditional recipes matching your ingredients
   - 🌍 **International Recipes** - Additional recipes from TheMealDB API
5. **Explore Recipes** - View ingredients, steps, images, and videos
6. **Rate Recipes** - Help others by rating recipes
7. **Cook Step-by-Step** - Follow interactive cooking guides

## 🌍 Supported Festivals

Diwali, Ganesh Chaturthi, Makar Sankranti, Holi, Navratri, Gudi Padwa, Pongal, Onam, Baisakhi, Durga Puja, Eid, Christmas, Janmashtami, Raksha Bandhan, Ugadi, Bihu, Lohri, Chhath Puja, Vishu

## 🌐 Supported Languages

English, Marathi, Hindi, Gujarati, Bengali, Tamil, Telugu, Kannada, Malayalam, Punjabi, Odia, Assamese, Urdu, Sanskrit, Konkani, Maithili, Sindhi, Kashmiri, Nepali, Santali

## 🔧 Customization

- **Edit `data/recipes.json`** to add/modify recipes, festivals, or translations
- **Edit `style.css`** to change the design
- **Edit `script.js`** to modify functionality
- **Add images** to `images/` folder and reference them in recipes

## 📝 Notes

- **No Backend Required** - This is a fully static site
- **No API Keys Needed** - TheMealDB uses a free demo key
- **Client-Side Storage** - Ratings are stored in browser localStorage
- **Responsive Design** - Works on mobile, tablet, and desktop
- **Static delivery** - No application server required

## 🐛 Troubleshooting

### GitHub Pages Not Loading

1. Check that all files are committed and pushed
2. Ensure `index.html` is in the root directory
3. Wait 5-10 minutes after enabling GitHub Pages
4. Check the repository Settings → Pages for any error messages

### Local Development Issues

- Use a local server (not just opening the file) to avoid CORS issues
- Check browser console for any errors
- Ensure `data/recipes.json` is accessible

## 📄 License

Check the repository for an applicable license before reusing or redistributing the code.

## 🤝 Contributing

Feel free to contribute by:
- Adding more recipes to `data/recipes.json`
- Improving translations
- Enhancing the UI/UX
- Adding new features
- Reporting bugs

---

**Made with ❤️ for food lovers!**
