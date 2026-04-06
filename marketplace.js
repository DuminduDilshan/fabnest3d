// FABNEST 3D Marketplace JavaScript

// Sample products data (will be replaced with API calls)
const sampleProducts = [
    {
        id: 1,
        title: "Geometric Vase",
        category: "Home Decor",
        price: 2500,
        description: "Beautiful geometric vase with modern design, perfect for flowers or as a standalone decoration piece.",
        material: "PLA (White)",
        printTime: "8 hours",
        dimensions: "15cm x 10cm x 10cm",
        stock: 5,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect fill='%231a1a2e' width='300' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='20' fill='%2300ffff'%3EGeometric Vase%3C/text%3E%3C/svg%3E",
        featured: true,
        dateAdded: new Date('2024-10-20')
    },
    {
        id: 2,
        title: "Phone Stand",
        category: "Phone Accessories",
        price: 800,
        description: "Adjustable phone stand with cable management, compatible with all smartphones.",
        material: "ABS (Black)",
        printTime: "3 hours",
        dimensions: "10cm x 8cm x 8cm",
        stock: 15,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect fill='%231a1a2e' width='300' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='20' fill='%2300ffff'%3EPhone Stand%3C/text%3E%3C/svg%3E",
        featured: true,
        dateAdded: new Date('2024-10-22')
    },
    {
        id: 3,
        title: "Dragon Figurine",
        category: "Toys & Games",
        price: 3500,
        description: "Detailed dragon figurine with articulated joints, hand-painted finish available.",
        material: "Resin",
        printTime: "12 hours",
        dimensions: "20cm x 15cm x 12cm",
        stock: 3,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect fill='%231a1a2e' width='300' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='20' fill='%2300ffff'%3EDragon Figurine%3C/text%3E%3C/svg%3E",
        featured: true,
        dateAdded: new Date('2024-10-15')
    },
    {
        id: 4,
        title: "Wall Clock",
        category: "Home Decor",
        price: 4500,
        description: "Modern minimalist wall clock with silent quartz movement, requires 1 AA battery.",
        material: "PLA (Gray)",
        printTime: "10 hours",
        dimensions: "30cm diameter",
        stock: 7,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect fill='%231a1a2e' width='300' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='20' fill='%2300ffff'%3EWall Clock%3C/text%3E%3C/svg%3E",
        featured: false,
        dateAdded: new Date('2024-10-18')
    },
    {
        id: 5,
        title: "Desk Organizer",
        category: "Tools & Gadgets",
        price: 1500,
        description: "Multi-compartment desk organizer for pens, papers, and office supplies.",
        material: "PETG (Blue)",
        printTime: "6 hours",
        dimensions: "20cm x 15cm x 8cm",
        stock: 10,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect fill='%231a1a2e' width='300' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='20' fill='%2300ffff'%3EDesk Organizer%3C/text%3E%3C/svg%3E",
        featured: false,
        dateAdded: new Date('2024-10-21')
    },
    {
        id: 6,
        title: "Pendant Necklace",
        category: "Jewelry",
        price: 1200,
        description: "Elegant geometric pendant necklace with adjustable chain (chain not included in print).",
        material: "Resin (Gold)",
        printTime: "4 hours",
        dimensions: "5cm x 3cm x 1cm",
        stock: 12,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect fill='%231a1a2e' width='300' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='20' fill='%2300ffff'%3EPendant Necklace%3C/text%3E%3C/svg%3E",
        featured: false,
        dateAdded: new Date('2024-10-19')
    },
    {
        id: 7,
        title: "Mini Planter Set",
        category: "Home Decor",
        price: 2000,
        description: "Set of 3 small planters with drainage holes, perfect for succulents and cacti.",
        material: "PLA (Terracotta)",
        printTime: "9 hours",
        dimensions: "8cm x 8cm each",
        stock: 8,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect fill='%231a1a2e' width='300' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='20' fill='%2300ffff'%3EMini Planter Set%3C/text%3E%3C/svg%3E",
        featured: true,
        dateAdded: new Date('2024-10-23')
    },
    {
        id: 8,
        title: "Puzzle Cube",
        category: "Toys & Games",
        price: 1800,
        description: "Customizable 3x3 puzzle cube with smooth turning mechanism.",
        material: "ABS (Multi-color)",
        printTime: "7 hours",
        dimensions: "6cm x 6cm x 6cm",
        stock: 6,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect fill='%231a1a2e' width='300' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='20' fill='%2300ffff'%3EPuzzle Cube%3C/text%3E%3C/svg%3E",
        featured: false,
        dateAdded: new Date('2024-10-17')
    },
    {
        id: 9,
        title: "Cable Holder",
        category: "Tools & Gadgets",
        price: 500,
        description: "Adhesive cable management clips, set of 5 pieces.",
        material: "TPU (Black)",
        printTime: "2 hours",
        dimensions: "3cm x 2cm each",
        stock: 20,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect fill='%231a1a2e' width='300' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='20' fill='%2300ffff'%3ECable Holder%3C/text%3E%3C/svg%3E",
        featured: false,
        dateAdded: new Date('2024-10-24')
    },
    {
        id: 10,
        title: "Abstract Sculpture",
        category: "Art & Sculptures",
        price: 5500,
        description: "Modern abstract sculpture with unique flowing design, perfect centerpiece.",
        material: "PLA (Marble)",
        printTime: "15 hours",
        dimensions: "25cm x 15cm x 15cm",
        stock: 2,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect fill='%231a1a2e' width='300' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='20' fill='%2300ffff'%3EAbstract Sculpture%3C/text%3E%3C/svg%3E",
        featured: true,
        dateAdded: new Date('2024-10-16')
    },
    {
        id: 11,
        title: "Keychain Set",
        category: "Tools & Gadgets",
        price: 600,
        description: "Personalized keychain set, set of 3 with custom initials available.",
        material: "PLA (Various)",
        printTime: "3 hours",
        dimensions: "5cm x 3cm each",
        stock: 25,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect fill='%231a1a2e' width='300' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='20' fill='%2300ffff'%3EKeychain Set%3C/text%3E%3C/svg%3E",
        featured: false,
        dateAdded: new Date('2024-10-22')
    },
    {
        id: 12,
        title: "Earring Holder",
        category: "Jewelry",
        price: 1000,
        description: "Elegant earring display stand with multiple hooks.",
        material: "PETG (Rose Gold)",
        printTime: "5 hours",
        dimensions: "15cm x 10cm x 8cm",
        stock: 9,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect fill='%231a1a2e' width='300' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='20' fill='%2300ffff'%3EEarring Holder%3C/text%3E%3C/svg%3E",
        featured: false,
        dateAdded: new Date('2024-10-20')
    }
];

let allProducts = [...sampleProducts];
let filteredProducts = [...allProducts];
let currentCategory = 'all';
let currentSort = 'featured';
let cart = [];
let selectedProduct = null;
let modalQuantity = 1;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadCart();
    displayProducts();
    setupEventListeners();
    updateCartUI();
});

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('marketplace_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('marketplace_cart', JSON.stringify(cart));
    updateCartUI();
}

// Setup event listeners
function setupEventListeners() {
    // Search
    document.getElementById('search-input').addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        filteredProducts = allProducts.filter(product => 
            product.title.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
        displayProducts();
    });
    
    // Category filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            currentCategory = this.getAttribute('data-category');
            filterProducts();
        });
    });
    
    // Sort
    document.getElementById('sort-select').addEventListener('change', function() {
        currentSort = this.value;
        sortProducts();
        displayProducts();
    });
}

// Filter products
function filterProducts() {
    if (currentCategory === 'all') {
        filteredProducts = [...allProducts];
    } else {
        filteredProducts = allProducts.filter(p => p.category === currentCategory);
    }
    sortProducts();
    displayProducts();
}

// Sort products
function sortProducts() {
    switch(currentSort) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            filteredProducts.sort((a, b) => b.dateAdded - a.dateAdded);
            break;
        case 'featured':
        default:
            filteredProducts.sort((a, b) => {
                if (a.featured && !b.featured) return -1;
                if (!a.featured && b.featured) return 1;
                return b.dateAdded - a.dateAdded;
            });
            break;
    }
}

// Display products
function displayProducts() {
    const grid = document.getElementById('products-grid');
    const noResults = document.getElementById('no-results');
    
    if (filteredProducts.length === 0) {
        grid.innerHTML = '';
        noResults.classList.remove('hidden');
        return;
    }
    
    noResults.classList.add('hidden');
    
    grid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" onclick="openProductModal(${product.id})">
            <div class="relative">
                <img src="${product.image}" alt="${product.title}" class="product-image">
                ${product.featured ? '<span class="absolute top-3 left-3 badge">Featured</span>' : ''}
                ${product.stock < 5 ? '<span class="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs">Low Stock</span>' : ''}
            </div>
            <div class="p-4">
                <span class="category-badge">${product.category}</span>
                <h3 class="text-xl font-bold mt-2 mb-2">${product.title}</h3>
                <p class="text-gray-400 text-sm mb-4 line-clamp-2">${product.description}</p>
                <div class="flex justify-between items-center">
                    <span class="text-2xl font-bold neon-text">Rs. ${product.price}</span>
                    <button onclick="event.stopPropagation(); quickAddToCart(${product.id})" class="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:shadow-lg transition">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Open product modal
function openProductModal(productId) {
    selectedProduct = allProducts.find(p => p.id === productId);
    if (!selectedProduct) return;
    
    modalQuantity = 1;
    
    document.getElementById('modal-image').src = selectedProduct.image;
    document.getElementById('modal-image').alt = selectedProduct.title;
    document.getElementById('modal-category').textContent = selectedProduct.category;
    document.getElementById('modal-title').textContent = selectedProduct.title;
    document.getElementById('modal-description').textContent = selectedProduct.description;
    document.getElementById('modal-material').textContent = selectedProduct.material;
    document.getElementById('modal-print-time').textContent = selectedProduct.printTime;
    document.getElementById('modal-dimensions').textContent = selectedProduct.dimensions;
    document.getElementById('modal-stock').textContent = `${selectedProduct.stock} in stock`;
    document.getElementById('modal-price').textContent = `Rs. ${selectedProduct.price}`;
    document.getElementById('modal-quantity').textContent = modalQuantity;
    
    document.getElementById('product-modal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    document.getElementById('product-modal').classList.remove('active');
    document.body.style.overflow = 'auto';
    selectedProduct = null;
    modalQuantity = 1;
}

// Increase quantity
function increaseQuantity() {
    if (selectedProduct && modalQuantity < selectedProduct.stock) {
        modalQuantity++;
        document.getElementById('modal-quantity').textContent = modalQuantity;
    }
}

// Decrease quantity
function decreaseQuantity() {
    if (modalQuantity > 1) {
        modalQuantity--;
        document.getElementById('modal-quantity').textContent = modalQuantity;
    }
}

// Quick add to cart
function quickAddToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;
    
    addToCart(product, 1);
    showNotification(`${product.title} added to cart!`, 'success');
}

// Add to cart from modal
function addToCartFromModal() {
    if (!selectedProduct) return;
    
    addToCart(selectedProduct, modalQuantity);
    showNotification(`${selectedProduct.title} (x${modalQuantity}) added to cart!`, 'success');
    closeModal();
}

// Add to cart
function addToCart(product, quantity) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
    }
    
    saveCart();
}

// Update cart UI
function updateCartUI() {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartBadge = document.getElementById('cartCount');
    const mobileCartCount = document.getElementById('mobileCartCount');
    
    if (cartCount > 0) {
        cartBadge.textContent = cartCount;
        cartBadge.style.display = 'flex';
        mobileCartCount.textContent = cartCount;
    } else {
        cartBadge.style.display = 'none';
        mobileCartCount.textContent = '0';
    }
}

// Open cart
function openCart() {
    displayCart();
    document.getElementById('cart-modal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close cart
function closeCart() {
    document.getElementById('cart-modal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close cart when clicking on overlay
function closeCartOnOverlay(event) {
    if (event.target.id === 'cart-modal') {
        closeCart();
    }
}

// Display cart
function displayCart() {
    const cartItems = document.getElementById('cart-items');
    const emptyCart = document.getElementById('empty-cart');
    const cartSummary = document.getElementById('cart-summary');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '';
        emptyCart.classList.remove('hidden');
        cartSummary.style.display = 'none';
        return;
    }
    
    emptyCart.classList.add('hidden');
    cartSummary.style.display = 'block';
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cart-subtotal').textContent = `Rs. ${subtotal.toLocaleString()}`;
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item-card">
            <div class="flex items-start gap-3">
                <img src="${item.image}" alt="${item.title}" class="w-20 h-20 object-cover rounded-lg">
                <div class="flex-1">
                    <h4 class="font-bold text-white mb-1">${item.title}</h4>
                    <p class="text-sm text-gray-400 mb-2">${item.category}</p>
                    <p class="text-cyan-400 font-bold text-lg">Rs. ${item.price.toLocaleString()}</p>
                </div>
            </div>
            <div class="flex items-center justify-between mt-3 pt-3 border-t border-gray-700">
                <div class="flex items-center gap-3">
                    <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})" class="quantity-btn text-lg font-bold">−</button>
                    <span class="w-10 text-center font-bold text-white">${item.quantity}</span>
                    <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})" class="quantity-btn text-lg font-bold">+</button>
                </div>
                <button onclick="removeFromCart(${item.id})" class="text-red-400 hover:text-red-300 transition">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                    </svg>
                </button>
            </div>
        </div>
    `).join('');
}

// Update cart quantity
function updateCartQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    const item = cart.find(item => item.id === productId);
    if (item) {
        const product = allProducts.find(p => p.id === productId);
        if (newQuantity <= product.stock) {
            item.quantity = newQuantity;
            saveCart();
            displayCart();
        } else {
            showNotification('Not enough stock available', 'error');
        }
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    displayCart();
}

// Proceed to checkout
function proceedToCheckout() {
    const user = localStorage.getItem('user');
    
    if (!user) {
        closeCart();
        showNotification('Please login to proceed to checkout', 'info');
        setTimeout(() => {
            window.location.href = 'login.html?redirect=marketplace.html';
        }, 1500);
        return;
    }
    
    // Store cart items in localStorage for checkout page
    localStorage.setItem('checkout_items', JSON.stringify(cart));
    
    // Redirect to a checkout page (to be created)
    showNotification('Proceeding to checkout...', 'success');
    setTimeout(() => {
        // For now, show alert - later create checkout page
        alert('Checkout page will be created. Your order details:\n\n' + 
              cart.map(item => `${item.title} x${item.quantity} - Rs. ${item.price * item.quantity}`).join('\n') +
              `\n\nTotal: Rs. ${cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toLocaleString()}`);
    }, 500);
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 px-6 py-3 rounded-lg text-white font-medium shadow-lg transform translate-x-full transition-transform duration-300`;
    
    if (type === 'success') {
        notification.classList.add('bg-green-600');
    } else if (type === 'error') {
        notification.classList.add('bg-red-600');
    } else {
        notification.classList.add('bg-blue-600');
    }
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Close modals on escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
        closeCart();
    }
});

// Close modals on background click
document.getElementById('product-modal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

document.getElementById('cart-modal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeCart();
    }
});
