# 🚀 Netlify Deployment Guide

## Quick Deploy to Netlify

### Option 1: Drag & Drop (Easiest)

1. Go to [Netlify Drop](https://app.netlify.com/drop)
2. Drag and drop your project folder
3. Your site is live instantly!

### Option 2: Git Integration

1. Push your code to GitHub (already done)
2. Go to [Netlify](https://app.netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub
5. Select your repository: `dhanashriharkud/festival-recipies`
6. Build settings:
   - **Build command**: (leave empty)
   - **Publish directory**: `/` (root)
7. Click "Deploy site"

### Option 3: Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

## Custom Domain Setup

1. Go to Site settings → Domain management
2. Click "Add custom domain"
3. Enter your domain name
4. Follow DNS configuration instructions
5. Netlify provides free SSL automatically

## Your Netlify URL

After deployment:
```
https://festival-recipies.netlify.app
```

Or with custom domain:
```
https://yourdomain.com
```

## Auto-Deploy

- Every push to GitHub automatically deploys
- Netlify builds and deploys in ~30 seconds
- Preview deployments for pull requests

## Environment Variables (if needed)

Site settings → Environment variables → Add variable

---

**Netlify is ready! Configuration files are already set up.**

