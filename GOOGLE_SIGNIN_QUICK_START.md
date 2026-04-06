# Google Sign-In Quick Setup Checklist

## ✅ Step-by-Step Setup (5 minutes)

### 1️⃣ Create Google Cloud Project
- [ ] Go to https://console.cloud.google.com/
- [ ] Click "New Project" → Name it "FABNEST-3D" → Create
- [ ] Wait for project creation (30 seconds)

### 2️⃣ Enable Google Sign-In API
- [ ] In left menu: "APIs & Services" → "Library"
- [ ] Search: "Google+ API"
- [ ] Click it → Click "ENABLE"

### 3️⃣ Configure OAuth Consent Screen
- [ ] "APIs & Services" → "OAuth consent screen"
- [ ] Choose "External" → CREATE
- [ ] Fill in:
  - App name: `FABNEST 3D`
  - User support email: (your email)
  - Developer contact: (your email)
- [ ] Click "SAVE AND CONTINUE" (3 times)

### 4️⃣ Create OAuth Client ID
- [ ] "APIs & Services" → "Credentials"
- [ ] "+ CREATE CREDENTIALS" → "OAuth client ID"
- [ ] Application type: "Web application"
- [ ] Name: "FABNEST 3D Web Client"
- [ ] **Authorized JavaScript origins:**
  - Add: `http://localhost:3000`
- [ ] **Authorized redirect URIs:**
  - Add: `http://localhost:3000/login.html`
- [ ] Click "CREATE"
- [ ] **COPY THE CLIENT ID!** (looks like: xxxx.apps.googleusercontent.com)

### 5️⃣ Add Client ID to Your Code

**Option A: Update google-config.js (Recommended)**
1. Open: `google-config.js`
2. Find line: `CLIENT_ID: 'YOUR_GOOGLE_CLIENT_ID_HERE.apps.googleusercontent.com'`
3. Replace with: `CLIENT_ID: 'paste-your-client-id-here.apps.googleusercontent.com'`
4. Save file

**Option B: Add to .env file**
1. Create `.env` file in project root (if not exists)
2. Add line: `GOOGLE_CLIENT_ID=your-client-id-here.apps.googleusercontent.com`
3. Save file

### 6️⃣ Test It!
- [ ] Restart your server: `node server.js`
- [ ] Open: http://localhost:3000/login.html
- [ ] Click "Sign in with Google"
- [ ] Select your Google account
- [ ] ✨ You're in!

---

## 🎯 Quick Test Commands

```bash
# 1. Make sure dependencies are installed
npm install

# 2. Start the server
node server.js

# 3. Open in browser
# http://localhost:3000/login.html
```

---

## 🔍 Troubleshooting

### "Google Sign-In not configured yet"
→ You need to add your Client ID to `google-config.js`

### "redirect_uri_mismatch" error
→ Make sure you added `http://localhost:3000/login.html` to Authorized redirect URIs in Google Console

### Google button not showing
→ Check browser console for errors
→ Make sure `google-config.js` is loaded before `auth.js`

### "Invalid Google token"
→ Client ID in `google-config.js` must match Client ID in `server.js` (or .env)

---

## 📝 Production Deployment (Later)

When deploying to fabnest3d.com:

1. **Update Google Console:**
   - Add `https://fabnest3d.com` to JavaScript origins
   - Add `https://fabnest3d.com/login.html` to redirect URIs

2. **Update Code:**
   - Update `google-config.js` with production domain
   - OR set `GOOGLE_CLIENT_ID` environment variable

3. **Ensure HTTPS:**
   - Google Sign-In requires HTTPS in production

---

## ✨ What You Get

✅ One-click Google Sign-In  
✅ Auto-create user accounts  
✅ Pre-verified email addresses  
✅ User profile pictures from Google  
✅ Secure token-based authentication  
✅ Seamless login experience  

---

## 📚 Full Documentation

See `GOOGLE_SIGNIN_SETUP.md` for detailed instructions and advanced configuration.

---

## 🆘 Need Help?

1. Check browser console (F12) for errors
2. Check server logs for backend errors
3. Verify Client ID is correct in both frontend and backend
4. Make sure redirect URIs match exactly

**Common Fix:** Clear browser cache and try again!
