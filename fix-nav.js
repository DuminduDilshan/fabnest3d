const fs = require('fs');
const path = require('path');

// Read the clean navigation template
const navTemplate = fs.readFileSync('navigation.html', 'utf8');

// List of HTML files to fix
const htmlFiles = [
    'index.html',
    'services.html',
    'gallery.html',
    'models.html',
    'marketplace.html',
    'cart.html',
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

console.log('🔧 Fixing navigation in all HTML files...\n');

htmlFiles.forEach(file => {
    const filePath = path.join(__dirname, file);
    
    // Check if file exists
    if (!fs.existsSync(filePath)) {
        console.log(`⚠️  Skipping ${file} - File not found`);
        return;
    }
    
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Find navigation section - try multiple patterns
        const patterns = [
            { start: '<!-- Navigation -->', end: '<script>' },
            { start: '<!-- Navigation -->', end: '<!-- Hero' },
            { start: '<!-- Navigation -->', end: '<main' },
            { start: '<!-- Navigation -->', end: '<section' },
            { start: '<nav class="fixed', end: '</script>' }
        ];
        
        let fixed = false;
        
        for (let pattern of patterns) {
            const navStart = content.indexOf(pattern.start);
            if (navStart === -1) continue;
            
            const navEnd = content.indexOf(pattern.end, navStart + 100);
            if (navEnd === -1) continue;
            
            // Find the actual end of the navigation script
            let actualEnd = navEnd;
            if (pattern.end === '<script>') {
                // Find the closing script tag after navigation
                const scriptEnd = content.indexOf('</script>', navStart);
                if (scriptEnd !== -1 && scriptEnd < navEnd + 5000) {
                    actualEnd = scriptEnd + 9; // Include </script>
                }
            }
            
            // Replace with clean navigation
            const before = content.substring(0, navStart);
            const after = content.substring(actualEnd);
            
            content = before + '<!-- Navigation -->\n    ' + navTemplate + '\n\n    ' + after;
            
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`✅ Fixed ${file}`);
            fixed = true;
            break;
        }
        
        if (!fixed) {
            console.log(`⚠️  Could not find navigation in ${file}`);
        }
        
    } catch (error) {
        console.error(`❌ Error fixing ${file}:`, error.message);
    }
});

console.log('\n✨ Navigation fix complete!');
console.log('🔄 Please restart your server to see the changes.');
