// ═══════════════════════════════════════════════════
// FABNEST 3D - Google Sign-In Configuration
// ═══════════════════════════════════════════════════
//
// SETUP INSTRUCTIONS:
// 1. Get your Google Client ID from Google Cloud Console
// 2. Replace 'YOUR_GOOGLE_CLIENT_ID_HERE' below with your actual Client ID
// 3. See GOOGLE_SIGNIN_SETUP.md for detailed setup guide
//
// Example Client ID format:
// '123456789-abcdefghijklmnop.apps.googleusercontent.com'
//
// ═══════════════════════════════════════════════════

const GOOGLE_CONFIG = {
    // Replace this with your actual Google Client ID
    CLIENT_ID: '841211248285-2avds0vk5ufapi16ogpk203q5qu5vf2n.apps.googleusercontent.com',
    
    // No need to change these
    SCOPES: ['profile', 'email'],
    REDIRECT_URI: window.location.origin + '/login.html',
};

// Make it available globally in browser
if (typeof window !== 'undefined') {
    window.GOOGLE_CONFIG = GOOGLE_CONFIG;
}

// Export for use in Node.js (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GOOGLE_CONFIG;
}
