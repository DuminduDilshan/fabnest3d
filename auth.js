// Authentication handling for FABNEST 3D

// Use centralized API config if available, otherwise default to localhost
const API_URL = typeof window.API_URL !== 'undefined' 
  ? window.API_URL 
  : 'http://localhost:3000/api';

// Google Client ID - Loaded from google-config.js
const GOOGLE_CLIENT_ID = typeof GOOGLE_CONFIG !== 'undefined' 
    ? GOOGLE_CONFIG.CLIENT_ID 
    : 'YOUR_GOOGLE_CLIENT_ID_HERE.apps.googleusercontent.com';

console.log('🔐 Google Client ID loaded:', GOOGLE_CLIENT_ID);

// Track if Google is initialized
let googleInitialized = false;

// Initialize Google Sign-In when page loads
window.onload = function() {
    initializeGoogleSignIn();
};

// Also try to initialize when Google script loads
window.addEventListener('load', initializeGoogleSignIn);

// Initialize Google Sign-In
function initializeGoogleSignIn() {
    if (googleInitialized) return; // Already initialized
    
    if (typeof google !== 'undefined' && google.accounts) {
        console.log('✅ Initializing Google Sign-In...');
        try {
            google.accounts.id.initialize({
                client_id: GOOGLE_CLIENT_ID,
                callback: handleGoogleSignIn,
                auto_select: false,
                cancel_on_tap_outside: true,
            });
            googleInitialized = true;
            console.log('✅ Google Sign-In initialized successfully');
        } catch (error) {
            console.error('❌ Google Sign-In initialization failed:', error);
        }
    } else {
        console.log('⏳ Google SDK not loaded yet, will retry...');
        // Retry after a delay
        setTimeout(initializeGoogleSignIn, 500);
    }
}

// Handle Google Sign-In response
async function handleGoogleSignIn(response) {
    try {
        const credential = response.credential;
        
        // Send the token to your backend for verification
        const res = await fetch(`${API_URL}/auth/google`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ token: credential })
        });
        
        const data = await res.json();
        
        if (res.ok) {
            // Store the JWT token
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            
            showAlert('Google Sign-In successful! Redirecting...', 'success');
            
            setTimeout(() => {
                if (data.user.role === 'admin') {
                    window.location.href = 'dashboard.html';
                } else {
                    window.location.href = 'customer-dashboard.html';
                }
            }, 1000);
        } else {
            showAlert(data.error || 'Google Sign-In failed. Please try again.');
        }
    } catch (error) {
        console.error('Google Sign-In error:', error);
        showAlert('Connection error. Please try again.');
    }
}

// Toggle password visibility
function togglePasswordVisibility(inputId, iconId) {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(iconId);
    
    if (input.type === 'password') {
        input.type = 'text';
        // Eye slash icon (password visible)
        icon.innerHTML = `
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
        `;
    } else {
        input.type = 'password';
        // Eye icon (password hidden)
        icon.innerHTML = `
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        `;
    }
}

// Tab switching
function switchTab(tab) {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const tabs = document.querySelectorAll('.tab-button');
    
    tabs.forEach(t => t.classList.remove('active'));
    
    if (tab === 'login') {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
        tabs[0].classList.add('active');
    } else {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
        tabs[1].classList.add('active');
    }
    
    hideAlert();
}

// Show alert message
function showAlert(message, type = 'error') {
    const alert = document.getElementById('alert');
    alert.textContent = message;
    alert.className = `alert ${type}`;
    alert.style.display = 'block';
}

function hideAlert() {
    const alert = document.getElementById('alert');
    alert.style.display = 'none';
}

// Login form handler
document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    hideAlert();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            // Store user data
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            
            // Check if email is verified
            if (data.user.emailVerified === false) {
                showAlert('⚠️ Please verify your email address. Check your inbox for the verification link.', 'success');
                setTimeout(() => {
                    window.location.href = 'resend-verification.html';
                }, 2000);
                return;
            }
            
            showAlert('Login successful! Redirecting...', 'success');
            
            // Redirect based on role
            setTimeout(() => {
                if (data.user.role === 'admin') {
                    window.location.href = 'admin.html';
                } else {
                    window.location.href = 'dashboard.html';
                }
            }, 1000);
        } else {
            showAlert(data.error || 'Login failed. Please try again.');
        }
    } catch (error) {
        showAlert('Connection error. Please make sure the server is running.');
        console.error('Login error:', error);
    }
});

// Register form handler
document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    hideAlert();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const phone = document.getElementById('registerPhone').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    
    // Validation
    if (password !== confirmPassword) {
        showAlert('Passwords do not match!');
        return;
    }
    
    if (password.length < 6) {
        showAlert('Password must be at least 6 characters long!');
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                name, 
                email, 
                phone, 
                password,
                address: '',  // Optional fields set to empty
                city: '',
                postalCode: '',
                country: 'Sri Lanka' 
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            showAlert('Registration successful! Please check your email to verify your account.', 'success');
            setTimeout(() => {
                switchTab('login');
                document.getElementById('loginEmail').value = email;
            }, 2000);
        } else {
            showAlert(data.error || 'Registration failed. Please try again.');
        }
    } catch (error) {
        showAlert('Connection error. Please make sure the server is running.');
        console.error('Registration error:', error);
    }
});

// Google Sign-In Handler
function signInWithGoogle() {
    console.log('🔵 Google Sign-In button clicked');
    console.log('📋 Client ID:', GOOGLE_CLIENT_ID);
    console.log('✓ Google loaded:', typeof google !== 'undefined');
    console.log('✓ Initialized:', googleInitialized);
    
    // Try to initialize if not done yet
    if (!googleInitialized) {
        console.log('⚠️ Google not initialized, attempting to initialize...');
        initializeGoogleSignIn();
        
        // Wait a bit for initialization
        setTimeout(() => {
            if (!googleInitialized) {
                showAlert('Google Sign-In is loading... Please wait a moment and try again.', 'error');
            } else {
                signInWithGoogle(); // Retry
            }
        }, 1000);
        return;
    }
    
    if (typeof google === 'undefined') {
        showAlert('Google Sign-In library failed to load. Please refresh the page.', 'error');
        return;
    }
    
    // Check if Client ID is configured (check for both possible default values)
    if (GOOGLE_CLIENT_ID === 'YOUR_GOOGLE_CLIENT_ID_HERE.apps.googleusercontent.com' || 
        GOOGLE_CLIENT_ID.includes('YOUR_GOOGLE_CLIENT_ID_HERE')) {
        showAlert('Google Sign-In not configured. Please check google-config.js', 'error');
        console.error('❌ Google Client ID not configured!');
        console.log('📝 To configure Google Sign-In:');
        console.log('1. Open google-config.js');
        console.log('2. Replace CLIENT_ID with your actual Google Client ID');
        console.log('3. See GOOGLE_SIGNIN_SETUP.md for detailed instructions');
        return;
    }
    
    console.log('🚀 Triggering Google Sign-In with Client ID:', GOOGLE_CLIENT_ID);
    
    // Trigger Google One Tap or redirect to sign-in
    google.accounts.id.prompt((notification) => {
        console.log('📢 Google prompt notification:', notification);
        if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
            // If One Tap not displayed, reason might be cookies disabled or already dismissed
            const reason = notification.getNotDisplayedReason ? notification.getNotDisplayedReason() : 'Unknown';
            console.log('⚠️ One Tap not displayed, reason:', reason);
            
            if (reason === 'suppressed_by_user' || reason === 'opt_out_or_no_session') {
                showAlert('Please enable third-party cookies for Google Sign-In to work.', 'error');
            } else if (reason === 'tap_outside' || reason === 'unknown_reason') {
                showAlert('⚠️ Google Sign-In issue detected. Please check: 1) Authorized origins in Google Console include http://localhost:3000, 2) Try in Incognito mode, 3) Wait 5 minutes after updating Google Console settings.', 'error');
                console.error('Common fixes:');
                console.error('1. Go to Google Cloud Console → APIs & Services → Credentials');
                console.error('2. Edit your OAuth Client ID');
                console.error('3. Add http://localhost:3000 to Authorized JavaScript origins');
                console.error('4. Save and wait 5 minutes');
                console.error('5. Try in Incognito/Private browsing mode');
            } else {
                showAlert('Opening Google Sign-In...', 'success');
            }
        } else {
            console.log('✅ Google Sign-In prompt displayed');
        }
    });
}

// Check if user is already logged in
function checkAuth() {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    if (token && user) {
        const userData = JSON.parse(user);
        if (userData.role === 'admin') {
            window.location.href = 'admin.html';
        } else {
            window.location.href = 'dashboard.html';
        }
    }
}

// Check auth on page load
if (window.location.pathname.includes('login.html')) {
    checkAuth();
}
