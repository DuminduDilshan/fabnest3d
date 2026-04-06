# Google Sign-In Setup Guide for FABNEST 3D

## Step-by-Step Setup Instructions

### Step 1: Create Google Cloud Console Project

1. **Go to Google Cloud Console**
   - Visit: https://console.cloud.google.com/
   - Sign in with your Google account

2. **Create New Project**
   - Click "Select a project" dropdown at the top
   - Click "NEW PROJECT"
   - Enter project name: `FABNEST-3D`
   - Click "CREATE"

3. **Enable Google+ API**
   - In the left sidebar, go to "APIs & Services" → "Library"
   - Search for "Google+ API"
   - Click on it and click "ENABLE"

### Step 2: Set Up OAuth 2.0 Credentials

1. **Configure OAuth Consent Screen**
   - Go to "APIs & Services" → "OAuth consent screen"
   - Select "External" (for public users)
   - Click "CREATE"
   
   **Fill in the form:**
   - App name: `FABNEST 3D`
   - User support email: `your-email@gmail.com`
   - App logo: Upload your FABNEST 3D logo (optional)
   - Application home page: `https://fabnest3d.com` (or `http://localhost:3000` for testing)
   - Authorized domains: `fabnest3d.com` (add this when you deploy)
   - Developer contact information: `your-email@gmail.com`
   - Click "SAVE AND CONTINUE"
   
   **Scopes (Step 2):**
   - Click "ADD OR REMOVE SCOPES"
   - Select: `userinfo.email`, `userinfo.profile`, `openid`
   - Click "UPDATE" → "SAVE AND CONTINUE"
   
   **Test users (Step 3):**
   - Add your email for testing
   - Click "SAVE AND CONTINUE"

2. **Create OAuth 2.0 Client ID**
   - Go to "APIs & Services" → "Credentials"
   - Click "+ CREATE CREDENTIALS" → "OAuth client ID"
   - Application type: "Web application"
   - Name: `FABNEST 3D Web Client`
   
   **Authorized JavaScript origins:**
   - For development: `http://localhost:3000`
   - For production: `https://fabnest3d.com`
   
   **Authorized redirect URIs:**
   - For development: `http://localhost:3000/login.html`
   - For production: `https://fabnest3d.com/login.html`
   
   - Click "CREATE"
   - **IMPORTANT:** Copy the "Client ID" - you'll need this!

### Step 3: Install Required NPM Package

Open your terminal in the project folder and run:

```bash
npm install google-auth-library
```

### Step 4: Add Google Client ID to Frontend

1. **Open `.env` file** (or create it if it doesn't exist)
2. **Add this line:**
   ```
   GOOGLE_CLIENT_ID=your-client-id-here.apps.googleusercontent.com
   ```
   Replace `your-client-id-here` with the actual Client ID from Step 2

### Step 5: Update Your Files

I'll automatically update the necessary files for you. The implementation includes:

1. **Frontend (login.html):**
   - Load Google Sign-In library
   - Initialize Google Sign-In with your Client ID
   - Handle sign-in button clicks

2. **Backend (server.js):**
   - Verify Google ID tokens
   - Auto-create user accounts from Google data
   - Handle Google authentication

### Step 6: Test Google Sign-In

1. **Start your server:**
   ```bash
   node server.js
   ```

2. **Open browser:**
   - Go to `http://localhost:3000/login.html`
   - Click "Sign in with Google"
   - Select your Google account
   - Grant permissions
   - You'll be automatically logged in!

### Step 7: Production Deployment

When deploying to fabnest3d.com:

1. **Update Google Cloud Console:**
   - Add `https://fabnest3d.com` to Authorized JavaScript origins
   - Add `https://fabnest3d.com/login.html` to Authorized redirect URIs

2. **Update environment variables:**
   - Set `GOOGLE_CLIENT_ID` in your production environment

3. **Enable HTTPS:**
   - Google Sign-In requires HTTPS in production
   - Use SSL certificate from your hosting provider

## Security Notes

- ✅ Client ID is safe to expose in frontend code
- ✅ Never expose Client Secret in frontend
- ✅ Always verify tokens on the backend
- ✅ Use HTTPS in production
- ✅ Regularly rotate credentials if compromised

## Troubleshooting

### Error: "redirect_uri_mismatch"
- **Solution:** Make sure the redirect URI in Google Console matches exactly

### Error: "idpiframe_initialization_failed"
- **Solution:** Check that cookies are enabled in browser

### Google button not appearing
- **Solution:** Check browser console for errors, ensure Client ID is correct

### User can't sign in
- **Solution:** Make sure user email is added to test users (during development)

## Additional Resources

- Google Sign-In Documentation: https://developers.google.com/identity/gsi/web
- OAuth 2.0 Guide: https://developers.google.com/identity/protocols/oauth2
- Google Auth Library for Node.js: https://github.com/googleapis/google-auth-library-nodejs

## Next Steps After Setup

Once Google Sign-In is working:

1. **Customize user experience:**
   - Pre-fill user data from Google profile
   - Skip email verification for Google users
   - Add profile pictures from Google

2. **Analytics:**
   - Track Google sign-ins vs regular registrations
   - Monitor authentication success rates

3. **Additional providers:**
   - Consider adding Facebook Login
   - Consider adding Apple Sign-In
