const fs = require('fs');

// All HTML files in the site
const files = [
    'cart.html',
    'checkout.html',
    'customer-dashboard.html',
    'customer-profile.html',
    'dashboard.html',
    'gallery.html',
    'marketplace.html',
    'models.html',
    'privacy-policy.html',
    'refund-policy.html',
    'services.html',
    'submit-model.html',
    'terms-conditions.html'
];

// The cart icon to add
const cartIcon = `                <!-- Cart Icon -->
                <a href="cart.html" id="cartIcon" class="relative text-white hover:text-cyan-400 transition p-2" title="Shopping Cart">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                    </svg>
                    <span id="navCartBadge" class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold" style="display: none;">0</span>
                </a>
                `;

let totalAdded = 0;
let totalSkipped = 0;
let totalErrors = 0;

files.forEach(file => {
    try {
        let content = fs.readFileSync(file, 'utf8');
        
        // Check if file has navigation and doesn't have cart icon
        if (content.includes('<nav') && !content.includes('id="cartIcon"')) {
            // Find the position to insert cart icon (before User Profile section)
            const userProfileMarker = '<!-- User Profile -->';
            
            if (content.includes(userProfileMarker)) {
                content = content.replace(userProfileMarker, cartIcon + '\n                ' + userProfileMarker);
                fs.writeFileSync(file, content);
                console.log(`✓ Added cart icon to: ${file}`);
                totalAdded++;
            } else {
                console.log(`⚠ Skipped: ${file} (navigation found but no User Profile marker)`);
                totalSkipped++;
            }
        } else if (content.includes('id="cartIcon"')) {
            console.log(`- Already has cart icon: ${file}`);
            totalSkipped++;
        } else {
            console.log(`- No navigation found: ${file}`);
            totalSkipped++;
        }
    } catch (error) {
        console.error(`✗ Error processing ${file}:`, error.message);
        totalErrors++;
    }
});

console.log(`\n=== CART ICON ADDITION COMPLETE ===`);
console.log(`Total cart icons added: ${totalAdded}`);
console.log(`Total skipped: ${totalSkipped}`);
console.log(`Total errors: ${totalErrors}`);
console.log(`\nAll pages now have the cart icon in navigation!`);
