# GitHub Pages Deployment Guide

This guide will help you deploy your Angular portfolio website to GitHub Pages.

## 🚀 Quick Deployment (Automatic)

### Option 1: Using GitHub Actions (Recommended)

1. **Create a GitHub Repository**
   ```bash
   # Initialize git if you haven't already
   git init
   
   # Add all files
   git add .
   
   # Commit your changes
   git commit -m "Initial commit"
   ```

2. **Push to GitHub**
   ```bash
   # Create a new repository on GitHub (github.com/new)
   # Then link it and push:
   git remote add origin https://github.com/YOUR-USERNAME/portfolio-website.git
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click on **Settings** → **Pages**
   - Under "Build and deployment":
     - Source: Select **GitHub Actions**
   - The workflow will automatically run and deploy your site!

4. **Access Your Site**
   - Your site will be available at: `https://YOUR-USERNAME.github.io/portfolio-website/`
   - Wait a few minutes for the first deployment to complete

### Option 2: Manual Deployment

If you prefer to deploy manually:

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Build for GitHub Pages**
   ```bash
   npm run build:github
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

4. **Enable GitHub Pages**
   - Go to repository **Settings** → **Pages**
   - Source: Select **Deploy from a branch**
   - Branch: Select **gh-pages** and **/ (root)**
   - Click **Save**

Your site will be live at `https://YOUR-USERNAME.github.io/portfolio-website/`

## ⚙️ Configuration

### Change Repository Name

If your repository has a different name, update the `baseHref` in these files:

**angular.json** (line 27 and 39):
```json
"baseHref": "/YOUR-REPO-NAME/"
```

### Custom Domain

To use a custom domain:

1. Create a file named `CNAME` in the `src` folder with your domain:
   ```
   www.yourdomain.com
   ```

2. Add `CNAME` to assets in `angular.json`:
   ```json
   "assets": [
     "src/favicon.ico",
     "src/assets",
     "src/CNAME"
   ]
   ```

3. Configure DNS settings at your domain provider:
   - Type: CNAME
   - Name: www (or @)
   - Value: YOUR-USERNAME.github.io

4. In GitHub Settings → Pages → Custom domain, enter your domain

## 🔧 Troubleshooting

### Site Shows 404 Error
- Make sure GitHub Pages is enabled in repository settings
- Check that the `baseHref` in angular.json matches your repository name
- Wait a few minutes after pushing changes

### Routing Issues (Page Refresh 404)
GitHub Pages doesn't support Angular routing by default. Add this workaround:

Create `src/404.html`:
```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <script>
    sessionStorage.redirect = location.href;
  </script>
  <meta http-equiv="refresh" content="0;URL='/'">
</head>
</html>
```

Add to assets in `angular.json`:
```json
"assets": [
  "src/favicon.ico",
  "src/assets",
  "src/404.html"
]
```

Update `src/index.html` in the `<head>` section:
```html
<script>
  (function(){
    var redirect = sessionStorage.redirect;
    delete sessionStorage.redirect;
    if (redirect && redirect != location.href) {
      history.replaceState(null, null, redirect);
    }
  })();
</script>
```

### Build Fails
- Ensure Node.js version 18 or higher is installed
- Delete `node_modules` and `package-lock.json`, then run `npm install` again
- Check for TypeScript errors: `npm run build`

### GitHub Actions Fails
- Check Actions tab in your repository for error details
- Ensure Pages is enabled in repository settings
- Verify workflow file is in `.github/workflows/deploy.yml`

## 📝 Manual Build Process

If you want to understand what happens during deployment:

1. **Build the project**
   ```bash
   ng build --configuration=github-pages
   ```
   This creates optimized files in `dist/portfolio-website/`

2. **The files are then deployed to GitHub Pages**
   - Either via GitHub Actions (automatic)
   - Or via `angular-cli-ghpages` (manual)

## 🔄 Updating Your Site

After making changes:

**With GitHub Actions (Automatic):**
```bash
git add .
git commit -m "Update portfolio"
git push
```
The site updates automatically!

**Manual Deployment:**
```bash
npm run deploy
```

## 📱 Testing Locally

Before deploying, test the production build locally:

```bash
# Build for production
npm run build:github

# Install a simple HTTP server
npm install -g http-server

# Serve the built files
cd dist/portfolio-website
http-server -p 8080
```

Visit `http://localhost:8080` to see the production version.

## 🎉 Success!

Your portfolio is now live on GitHub Pages! Share your URL:
`https://YOUR-USERNAME.github.io/portfolio-website/`

## 💡 Tips

- Keep your `main` branch clean and stable
- Test changes locally before pushing
- Use meaningful commit messages
- Update your portfolio regularly with new projects
- Monitor the Actions tab for deployment status

---

Need help? Check the [GitHub Pages documentation](https://docs.github.com/pages) or [Angular deployment guide](https://angular.io/guide/deployment).
