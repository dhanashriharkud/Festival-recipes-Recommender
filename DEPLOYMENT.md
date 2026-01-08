# 🚀 GitHub Pages Deployment Guide

Complete step-by-step guide to deploy Festival Recipes Recommender to GitHub Pages.

## Prerequisites

- Git installed on your computer
- GitHub account
- All project files ready

## Step 1: Initialize Git Repository

Open your terminal/command prompt in the project folder and run:

```bash
git init
```

## Step 2: Add All Files

```bash
git add .
```

This adds all files to Git staging area.

## Step 3: Create Initial Commit

```bash
git commit -m "Initial commit: Festival Recipes Recommender"
```

## Step 4: Rename Branch to Main

```bash
git branch -M main
```

## Step 5: Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the repository details:
   - **Repository name**: `festival-recipes-recommender` (or your preferred name)
   - **Description**: "A beautiful web app for discovering festival recipes"
   - **Visibility**: Choose Public (required for free GitHub Pages) or Private
   - **⚠️ IMPORTANT**: Do NOT check "Add a README file", "Add .gitignore", or "Choose a license" (we already have these)
5. Click **"Create repository"**

## Step 6: Connect Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

Replace:
- `YOUR_USERNAME` with your GitHub username
- `YOUR_REPO_NAME` with your repository name

**Example:**
```bash
git remote add origin https://github.com/johndoe/festival-recipes-recommender.git
```

## Step 7: Push Code to GitHub

```bash
git push -u origin main
```

You may be prompted to enter your GitHub username and password (or personal access token).

## Step 8: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on the **"Settings"** tab (top menu)
3. Scroll down to **"Pages"** in the left sidebar
4. Under **"Source"**, select:
   - **Branch**: `main`
   - **Folder**: `/ (root)`
5. Click **"Save"**

## Step 9: Access Your Live Site

After a few minutes, your site will be live at:

```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

**Example:**
```
https://johndoe.github.io/festival-recipes-recommender/
```

GitHub will show you the exact URL in the Settings → Pages section.

## 🔄 Updating Your Site

Whenever you make changes:

```bash
# Add changed files
git add .

# Commit changes
git commit -m "Description of changes"

# Push to GitHub
git push origin main
```

GitHub Pages will automatically update your site (usually within 1-2 minutes).

## 📝 Important Notes

### File Structure
- `index.html` must be in the root directory
- All paths in HTML/CSS/JS must be relative (no `localhost` references)
- Images should be in `images/` folder
- Data should be in `data/` folder

### Custom Domain (Optional)
If you have a custom domain:
1. Go to Settings → Pages
2. Enter your domain in "Custom domain"
3. Follow GitHub's DNS setup instructions

### HTTPS
GitHub Pages automatically provides HTTPS for your site.

## 🐛 Troubleshooting

### Site Not Loading
- Wait 5-10 minutes after enabling Pages
- Check Settings → Pages for error messages
- Verify `index.html` is in root directory
- Check that all files are committed and pushed

### Changes Not Showing
- Clear browser cache (Ctrl+F5 or Cmd+Shift+R)
- Wait a few minutes for GitHub to rebuild
- Check if files were committed and pushed

### 404 Error
- Ensure `index.html` exists in root
- Check file paths are relative (not absolute)
- Verify GitHub Pages is enabled in Settings

## ✅ Checklist

Before deploying, ensure:
- [ ] All files are in correct folders
- [ ] `index.html` is in root directory
- [ ] All paths are relative (no `localhost` or absolute paths)
- [ ] `data/recipes.json` exists and is valid JSON
- [ ] `.gitignore` is configured
- [ ] README.md is updated
- [ ] No console errors in browser

## 🎉 Success!

Once deployed, share your site URL with others:
```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

Enjoy your live Festival Recipes Recommender! 🍽️

