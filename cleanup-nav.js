const fs = require('fs');
const path = require('path');

// Read the clean navigation template
const navTemplate = fs.readFileSync('navigation.html', 'utf8');

// List of HTML files to fix
const htmlFiles = [
    'cart.html',
    'index.html',
    'services.html',
    'gallery.html',
    'models.html',
    'marketplace.html',
    'checkout.html',
    'checkout-new.html',
    'submit-model.html',
    'customer-dashboard.html',
    'dashboard.html',
    'privacy-policy.html',
    'terms-conditions.html',
    'refund-policy.html',
    'admin.html'
];

console.log('🔧 Cleaning up navigation corruption...\n');

htmlFiles.forEach(file => {
    const filePath = path.join(__dirname, file);
    
    if (!fs.existsSync(filePath)) {
        console.log(`⚠️  Skipping ${file} - Not found`);
        return;
    }
    
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        const originalLength = content.length;
        
        // Find the start of navigation
        const navCommentIndex = content.indexOf('<!-- Navigation -->');
        if (navCommentIndex === -1) {
            console.log(`⚠️  No navigation found in ${file}`);
            return;
        }
        
        // Find the next major section after navigation
        const possibleEnds = [
            content.indexOf('<!-- Hero', navCommentIndex + 100),
            content.indexOf('<main', navCommentIndex + 100),
            content.indexOf('<section', navCommentIndex + 100),
            content.indexOf('<!-- Main Content', navCommentIndex + 100),
            content.indexOf('<!-- Cart Page', navCommentIndex + 100),
            content.indexOf('<div class="container', navCommentIndex + 100),
            content.indexOf('<div class="max-w', navCommentIndex + 100)
        ].filter(idx => idx !== -1);
        
        if (possibleEnds.length === 0) {
            console.log(`⚠️  Could not find navigation end in ${file}`);
            return;
        }
        
        const navEndIndex = Math.min(...possibleEnds);
        
        // Extract before and after
        const before = content.substring(0, navCommentIndex);
        const after = content.substring(navEndIndex);
        
        // Rebuild with clean navigation
        content = before + '<!-- Navigation -->\n    ' + navTemplate + '\n\n    ' + after;
        
        // Write back
        fs.writeFileSync(filePath, content, 'utf8');
        
        const reduction = originalLength - content.length;
        console.log(`✅ Fixed ${file} (removed ${reduction} corrupted chars)`);
        
    } catch (error) {
        console.error(`❌ Error fixing ${file}:`, error.message);
    }
});

console.log('\n✨ All pages cleaned!');
console.log('🔄 Restart server to see changes.');
