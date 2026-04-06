# GitHub Pages Deployment Guide

## Current Status
- ✅ Frontend: Hosted on GitHub Pages (https://dumindudilshan.github.io/fabnest3d)
- ❌ Backend: Only works on localhost:3000 during development
- ⚠️ Problem: GitHub Pages is static-only - cannot run Node.js

## To Make GitHub Pages Work

You need to deploy your **Node.js backend** to a cloud server. Here are the best options:

### Option 1: Render.com (Recommended for beginners)
1. Go to https://render.com
2. Sign in with GitHub
3. Click "New +" → "Web Service"
4. Connect your repository
5. Configure:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment Variables**: Add your `.env` variables
6. Deploy!
7. Copy your Render URL (e.g., `https://your-app-name.onrender.com`)
8. Update `api-config.js`:
   ```javascript
   production: 'https://your-app-name.onrender.com/api'
   ```

### Option 2: Railway.app
1. Go to https://railway.app
2. Create project from GitHub
3. Add your repository
4. Set environment variables from `.env`
5. Deploy automatically
6. Get your URL and update `api-config.js`

### Option 3: Heroku (now paid, but reliable)
1. Download Heroku CLI
2. Run: `heroku create your-app-name`
3. Set environment: `heroku config:set JWT_SECRET=your_secret`
4. Deploy: `git push heroku main`
5. Update `api-config.js` with your Heroku URL

### Option 4: Self-hosted (VPS)
- DigitalOcean, AWS, Azure, Linode
- More complex but full control
- Monthly cost: $5-20 typically

---

## Current Setup

### Local Development (What Works Now)
- Frontend: http://127.0.0.1:5500
- Backend: http://localhost:3000
- Both communicate without issues
- Uses `database.json` for storage

### GitHub Pages (What's Broken Now)
- Frontend: https://dumindudilshan.github.io/fabnest3d
- Backend: ❌ No backend available
- API calls fail because:
  - GitHub Pages can't run Node.js
  - `database.json` not accessible
  - Authentication won't work

---

## How to UpdateAfter Deploying Backend

1. Edit `api-config.js`:
```javascript
const API_CONFIG = {
  development: 'http://localhost:3000/api',
  production: 'https://your-deployed-backend-url.com/api',
};
```

2. Push to GitHub
3. Frontend will automatically use the new URL

---

## API Configuration File

The file `api-config.js` automatically detects your environment:
- **localhost or 127.0.0.1** → Uses local development API
- **github.io domain** → Uses production/deployed API

No changes needed to HTML files - they all load this config!

---

## Testing

After deploying backend:

1. **Local test**: Should still work with http://localhost:3000
2. **GitHub Pages test**: Open https://dumindudilshan.github.io/fabnest3d and check browser console
3. **Check console**: 
   - F12 → Console tab
   - Should show: "🔗 API Environment: production"
   - Should show: "🔗 API URL: https://your-backend-url/api"

---

## Database Note

⚠️ **Important**: `database.json` uses file system storage. On cloud:
- Use **PostgreSQL** database (Railway/Render provide free tier)
- Or use **MongoDB** (free tier available)
- See `database/schema.sql` for the required table structure

---

## Next Steps

1. Choose a deployment platform from the options above
2. Deploy your backend
3. Update `api-config.js` with the new URL
4. Push to GitHub
5. Test on GitHub Pages

Questions? Check the browser console (F12) for detailed error messages.
