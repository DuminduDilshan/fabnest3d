// API Configuration - Change this single file for different environments
// =========================================================================

const API_CONFIG = {
  // LOCAL DEVELOPMENT (localhost)
  development: 'http://localhost:3000/api',
  
  // PRODUCTION - GitHub Pages hosted version
  production: 'https://your-backend-url.com/api',  // Replace with your backend URL
};

// Detect current environment
function getEnvironment() {
  // If running on GitHub Pages (dumindudilshan.github.io)
  if (window.location.hostname.includes('github.io')) {
    return 'production';
  }
  // Otherwise assume local development
  return 'development';
}

// Get the current API URL
const API_URL = API_CONFIG[getEnvironment()];

console.log(`🔗 API Environment: ${getEnvironment()}`);
console.log(`🔗 API URL: ${API_URL}`);
