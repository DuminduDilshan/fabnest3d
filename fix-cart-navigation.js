const fs = require('fs');

const files = [
    'admin.html',
    'cart.html',
    'customer-dashboard.html',
    'customer-profile.html',
    'dashboard.html',
    'submit-model.html',
    'checkout.html',
    'marketplace.html',
    'models.html',
    'gallery.html',
    'privacy-policy.html',
    'terms-conditions.html',
    'services.html',
    'refund-policy.html'
];

const oldCartButton = `                <!-- Cart Icon -->
                <a href="marketplace.html" onclick="event.preventDefault(); openCart();" class="relative text-white hover:text-cyan-400 transition" title="Cart">
                    <button class="bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-lg text-sm font-medium hover:shadow-lg transition flex items-center gap-2">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                        </svg>
                        Cart
                        <span id="navCartBadge" class="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold" style="display: none;">0</span>
                    </button>
                </a>`;

const newCartIcon = `                <!-- Cart Icon -->
                <a href="cart.html" id="cartIcon" class="relative text-white hover:text-cyan-400 transition p-2" title="Shopping Cart">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                    </svg>
                    <span id="navCartBadge" class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold" style="display: none;">0</span>
                </a>`;

let totalFixed = 0;
let totalErrors = 0;

files.forEach(file => {
    try {
        let content = fs.readFileSync(file, 'utf8');
        
        if (content.includes('onclick="event.preventDefault(); openCart();"')) {
            content = content.replace(oldCartButton, newCartIcon);
            fs.writeFileSync(file, content);
            console.log(`✓ Fixed: ${file}`);
            totalFixed++;
        } else {
            console.log(`- Skipped: ${file} (already fixed or different format)`);
        }
    } catch (error) {
        console.error(`✗ Error fixing ${file}:`, error.message);
        totalErrors++;
    }
});

console.log(`\n=== CART NAVIGATION FIX COMPLETE ===`);
console.log(`Total files fixed: ${totalFixed}`);
console.log(`Total errors: ${totalErrors}`);
console.log(`\nChanges made:`);
console.log(`- Removed onclick="event.preventDefault(); openCart();"`);
console.log(`- Changed href from "marketplace.html" to "cart.html"`);
console.log(`- Removed Cart button wrapper`);
console.log(`- Changed to simple SVG icon link`);
console.log(`- Added id="cartIcon" for consistency`);
console.log(`\nCart icon will now navigate directly to cart.html!`);
