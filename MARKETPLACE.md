# 🛒 Marketplace Feature - FABNEST 3D

## Overview
The marketplace feature allows customers to browse and purchase ready-made 3D printed products directly from the FABNEST 3D website. This is separate from the custom printing services and provides a curated collection of popular items.

---

## Features Implemented

### 1. **Product Catalog**
- ✅ Grid layout with responsive design
- ✅ Product cards with images, titles, prices, and categories
- ✅ Featured product badges
- ✅ Low stock warnings
- ✅ Category badges for easy identification

### 2. **Search and Filtering**
- ✅ Real-time search across products
- ✅ Category filters (Home Decor, Toys & Games, Tools & Gadgets, Jewelry, Phone Accessories, Art & Sculptures)
- ✅ Sorting options:
  - Featured products
  - Price: Low to High
  - Price: High to Low
  - Newest First

### 3. **Product Details**
- ✅ Modal view with full product information
- ✅ Large product image
- ✅ Detailed specifications:
  - Material type
  - Print time
  - Dimensions
  - Stock availability
- ✅ Quantity selector
- ✅ Add to cart from detail view

### 4. **Shopping Cart**
- ✅ Persistent cart (saved in localStorage)
- ✅ Cart badge showing item count
- ✅ Cart modal with item management:
  - View all cart items
  - Update quantities
  - Remove items
  - View subtotal
- ✅ Quick add to cart from product cards
- ✅ Mobile-friendly cart interface

### 5. **User Experience**
- ✅ Smooth animations and transitions
- ✅ Responsive design for all screen sizes
- ✅ Keyboard shortcuts (ESC to close modals)
- ✅ Toast notifications for user actions
- ✅ Loading states and error handling

---

## Page Structure

### Navigation
The marketplace link has been added to:
- Desktop navigation menu
- Mobile hamburger menu
- All pages: `index.html`, `services.html`, `gallery.html`, `models.html`

### Marketplace Page (`marketplace.html`)
- Hero section with title and description
- Search bar
- Category filter buttons
- Sort dropdown
- Product grid (responsive: 1-4 columns based on screen size)
- Product detail modal
- Shopping cart modal
- Footer

---

## API Endpoints

### Public Endpoints

#### Get All Products
```
GET /api/marketplace
Response: Array of product objects
```

#### Get Single Product
```
GET /api/marketplace/:id
Response: Product object
```

### Admin Endpoints (Authentication Required)

#### Add Product
```
POST /api/marketplace
Headers: { Authorization: Bearer <token> }
Body: {
  title: string,
  category: string,
  price: number,
  description: string,
  material: string (optional),
  printTime: string (optional),
  dimensions: string (optional),
  stock: number,
  image: string (base64 or URL),
  featured: boolean (optional)
}
```

#### Update Product
```
PUT /api/marketplace/:id
Headers: { Authorization: Bearer <token> }
Body: Same as Add Product (all fields optional)
```

#### Delete Product
```
DELETE /api/marketplace/:id
Headers: { Authorization: Bearer <token> }
```

### Customer Endpoints (Authentication Required)

#### Place Order
```
POST /api/marketplace/order
Headers: { Authorization: Bearer <token> }
Body: {
  items: [{ id: number, quantity: number }],
  shippingAddress: string,
  phone: string,
  notes: string (optional)
}
```

---

## Sample Products

The marketplace comes pre-loaded with 12 sample products:

1. **Geometric Vase** - Rs. 2,500 (Home Decor)
2. **Phone Stand** - Rs. 800 (Phone Accessories)
3. **Dragon Figurine** - Rs. 3,500 (Toys & Games)
4. **Wall Clock** - Rs. 4,500 (Home Decor)
5. **Desk Organizer** - Rs. 1,500 (Tools & Gadgets)
6. **Pendant Necklace** - Rs. 1,200 (Jewelry)
7. **Mini Planter Set** - Rs. 2,000 (Home Decor)
8. **Puzzle Cube** - Rs. 1,800 (Toys & Games)
9. **Cable Holder** - Rs. 500 (Tools & Gadgets)
10. **Abstract Sculpture** - Rs. 5,500 (Art & Sculptures)
11. **Keychain Set** - Rs. 600 (Tools & Gadgets)
12. **Earring Holder** - Rs. 1,000 (Jewelry)

---

## How to Use

### For Customers

1. **Browse Products**
   - Visit http://localhost:3000/marketplace.html
   - Use search bar to find specific products
   - Filter by category
   - Sort by price or date

2. **View Product Details**
   - Click on any product card
   - View detailed information
   - Select quantity
   - Click "Add to Cart"

3. **Manage Cart**
   - Click cart icon in navigation
   - Review items
   - Update quantities or remove items
   - View total price

4. **Checkout**
   - Click "Proceed to Checkout"
   - Login if not already logged in
   - Complete order (checkout page to be developed)

### For Admins

1. **Add Products** (via API)
   ```javascript
   fetch('http://localhost:3000/api/marketplace', {
     method: 'POST',
     headers: {
       'Content-Type': 'application/json',
       'Authorization': 'Bearer <your-token>'
     },
     body: JSON.stringify({
       title: 'Product Name',
       category: 'Home Decor',
       price: 1500,
       description: 'Product description',
       material: 'PLA (White)',
       printTime: '5 hours',
       dimensions: '10cm x 10cm',
       stock: 10,
       image: 'base64-string-or-url',
       featured: true
     })
   });
   ```

2. **Update Stock** (via API)
   ```javascript
   fetch('http://localhost:3000/api/marketplace/1', {
     method: 'PUT',
     headers: {
       'Content-Type': 'application/json',
       'Authorization': 'Bearer <your-token>'
     },
     body: JSON.stringify({
       stock: 15
     })
   });
   ```

---

## Data Storage

### LocalStorage
- **marketplace_cart**: Shopping cart items
- **user**: User authentication data
- **token**: JWT authentication token

### Database (database.json)
- **marketplace**: Array of product objects
- **orders**: Array of all orders (including marketplace orders)

---

## Categories

Available product categories:
1. Home Decor
2. Toys & Games
3. Tools & Gadgets
4. Jewelry
5. Phone Accessories
6. Art & Sculptures

---

## Future Enhancements

### Phase 1 (Immediate)
- [ ] Admin panel for product management (GUI)
- [ ] Checkout page with payment integration
- [ ] Order tracking for customers
- [ ] Product reviews and ratings
- [ ] Wishlist functionality

### Phase 2 (Medium-term)
- [ ] Product image gallery (multiple images per product)
- [ ] Related products suggestions
- [ ] Discount codes and promotions
- [ ] Email notifications for orders
- [ ] Inventory management system

### Phase 3 (Long-term)
- [ ] Payment gateway integration (Stripe, PayPal, local Sri Lankan gateways)
- [ ] Advanced analytics dashboard
- [ ] Product recommendations based on browsing history
- [ ] Customer loyalty program
- [ ] Bulk order discounts

---

## Technical Details

### Frontend Technologies
- HTML5
- CSS3 (Tailwind CSS)
- Vanilla JavaScript
- LocalStorage API
- Fetch API

### Backend Technologies
- Node.js
- Express.js
- JWT Authentication
- File-based JSON database

### Design System
- **Primary Color**: Cyan (#00FFFF)
- **Secondary Color**: Magenta (#FF00FF)
- **Background**: Dark theme (#0C0E12)
- **Font**: Roboto, Poppins, Orbitron

---

## Browser Support
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Android)

---

## Testing Checklist

### Product Display
- [ ] Products load correctly
- [ ] Images display properly
- [ ] Prices show in correct format
- [ ] Category badges appear
- [ ] Featured badges show on featured products
- [ ] Low stock warnings appear when stock < 5

### Search & Filter
- [ ] Search works in real-time
- [ ] Category filters work correctly
- [ ] "All Products" shows everything
- [ ] Sort options work as expected
- [ ] No results message appears when appropriate

### Product Modal
- [ ] Modal opens when clicking product
- [ ] All product details display correctly
- [ ] Quantity selector works
- [ ] Can't exceed stock quantity
- [ ] Add to cart works
- [ ] Modal closes on X button
- [ ] Modal closes on ESC key
- [ ] Modal closes on background click

### Shopping Cart
- [ ] Cart icon shows correct count
- [ ] Cart modal displays items
- [ ] Can update quantities
- [ ] Can remove items
- [ ] Subtotal calculates correctly
- [ ] Empty cart message shows when empty
- [ ] Checkout redirects to login if not logged in

### Responsive Design
- [ ] Works on desktop (1920px+)
- [ ] Works on laptop (1366px)
- [ ] Works on tablet (768px)
- [ ] Works on mobile (375px)
- [ ] Mobile menu works correctly
- [ ] Touch interactions work on mobile

---

## Quick Start

1. **Start the server**
   ```bash
   cd "e:\VS CODE\fabnest3d site"
   node server.js
   ```

2. **Open marketplace**
   - Navigate to http://localhost:3000/marketplace.html

3. **Test features**
   - Browse products
   - Search and filter
   - Add items to cart
   - View cart
   - Test responsive design

---

## Support

For issues or questions:
- Check console for errors (F12 in browser)
- Verify server is running
- Check database.json for data
- Review API endpoints in server.js

---

## Notes

- Cart persists across page reloads (stored in localStorage)
- Stock is automatically updated when orders are placed
- Admin role required for product management
- Placeholder images are used - replace with actual product photos
- Checkout functionality is basic - expand for production use

---

**Last Updated**: October 24, 2025
**Version**: 1.0.0
**Status**: ✅ Fully Functional
