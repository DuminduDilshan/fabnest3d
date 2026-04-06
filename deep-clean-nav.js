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

console.log('🧹 Deep cleaning navigation sections...\n');

htmlFiles.forEach(file => {
    const filePath = path.join(__dirname, file);
    
    if (!fs.existsSync(filePath)) {
        console.log(`⚠️  Skipping ${file} - Not found`);
        return;
    }
    
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        const originalLength = content.length;
        
        // Find <body> tag
        const bodyStart = content.indexOf('<body');
        if (bodyStart === -1) {
            console.log(`⚠️  No body tag found in ${file}`);
            return;
        }
        
        // Find the closing > of the body tag
        const bodyContentStart = content.indexOf('>', bodyStart) + 1;
        
        // Find the first occurrence of main content (varies by page)
        const mainContentMarkers = [
            '<!-- Hero',
            '<main',
            '<section',
            '<!-- Main Content',
            '<!-- Cart Page',
            '<!-- Dashboard',
            '<!-- Admin',
            '<!-- Services',
            '<!-- Gallery',
            '<!-- Models',
            '<!-- Marketplace',
            '<!-- Checkout',
            '<!-- Submit',
            '<!-- Customer',
            '<!-- Privacy',
            '<!-- Terms',
            '<!-- Refund'
        ];
        
        let mainContentStart = -1;
        for (const marker of mainContentMarkers) {
            const index = content.indexOf(marker, bodyContentStart);
            if (index !== -1 && (mainContentStart === -1 || index < mainContentStart)) {
                mainContentStart = index;
            }
        }
        
        if (mainContentStart === -1) {
            console.log(`⚠️  Could not find main content in ${file}`);
            return;
        }
        
        // Extract before body and after main content
        const beforeBody = content.substring(0, bodyContentStart);
        const afterMainContent = content.substring(mainContentStart);
        
        // Rebuild with clean navigation
        content = beforeBody + '\n    <!-- Navigation -->\n    ' + navTemplate + '\n\n    ' + afterMainContent;
        
        // Write back
        fs.writeFileSync(filePath, content, 'utf8');
        
        const reduction = originalLength - content.length;
        const change = reduction > 0 ? `removed ${reduction} chars` : `added ${Math.abs(reduction)} chars`;
        console.log(`✅ Fixed ${file} (${change})`);
        
    } catch (error) {
        console.error(`❌ Error fixing ${file}:`, error.message);
    }
});

console.log('\n✨ Deep clean complete!');
console.log('🔄 Restart server and test all pages.');
