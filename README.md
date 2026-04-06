# 🚀 FABNEST 3D - Professional 3D Printing Service Platform

## 🌟 Overview

FABNEST 3D is a comprehensive, production-ready 3D printing service platform based in Sri Lanka. It combines custom manufacturing services with e-commerce capabilities, offering both B2C marketplace and B2B custom printing solutions with a complete authentication and order management system.

---

## 📦 What's Included

### **📄 21 Complete Pages**
- **9 Public Pages** - Homepage, Services, Marketplace, Gallery, Models, Reviews, Submit, Cart, Checkout
- **5 Authentication Pages** - Login, Register, Password Reset, Email Verification
- **3 Customer Pages** - Dashboard, Profile, Order History
- **1 Admin Panel** - Complete management system
- **3 Legal Pages** - Privacy Policy, Terms, Refund Policy

### **🔧 50+ Features**
- Full authentication system with JWT tokens
- Shopping cart and marketplace
- Instant quote calculator
- Order management and tracking
- Customer profiles and management
- Email system integration
- Admin control panel
- Real-time search and filtering
- CSV export functionality
- Google OAuth integration

### **💾 Complete Backend**
- Express.js REST API
- JSON-based database
- 25+ API endpoints
- Email service (Nodemailer)
- File upload support
- Role-based access control

---

## 🎯 Quick Start

### **Prerequisites**

**Install Node.js** (Required):
1. Download from: https://nodejs.org/
2. Install the LTS version (recommended)
3. Restart VS Code after installation

### **🚀 Start the Server**
```

**Option 2: Manual Commands**
```powershell
# Install dependencies (first time only)
npm install

# Start the backend server
node server.js
```

**Option 3: Separate PowerShell Window**
```powershell
# Start server in new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'e:\VS CODE\fabnest3d site'; node server.js"
```

**Then access the site:**
- Open browser to: http://localhost:3000/index.html
- Or use VS Code Live Server extension

---

## 🔑 Default Admin Account

```
Email: admin@fabnest3d.com
Password: admin123
```

---

## 📚 Complete Feature List

### **🌐 PUBLIC PAGES**

#### 1. **Homepage** ([index.html](index.html))
- Hero section with animated 3D effects
- Service overview cards
- Portfolio showcase
- Customer testimonials
- Call-to-action sections
- Responsive navigation

#### 2. **Services** ([services.html](services.html))
- **Custom 3D Printing Service**
  - File upload (.STL, .OBJ, .3MF)
  - Instant quote calculator
  - Material selection (6 types: PLA, ABS, PETG, Resin, TPU, Nylon)
  - Color picker with 20+ colors
  - Infill percentage selector (10%-100%)
  - Layer height options (0.1mm-0.3mm)
  - Quantity selection
  - Real-time price calculation
  - Order submission

#### 3. **Marketplace** ([marketplace.html](marketplace.html))
- Product catalog with grid layout
- Real-time search functionality
- Category filters (Home Decor, Toys, Tools, Jewelry, Phone Accessories, Art)
- Sort options (Featured, Price, Newest)
- Product cards with images and prices
- Stock availability indicators
- Quick add to cart
- Product detail modal view
- Shopping cart integration
- Low stock warnings

#### 4. **Gallery** ([gallery.html](gallery.html))
- Project showcase grid
- Multiple image support per project
- Video support (YouTube/Vimeo embeds)
- Category filtering
- Lightbox image viewer
- Project descriptions
- Completed work portfolio

#### 5. **Models Library** ([models.html](models.html))
- Downloadable 3D model collection
- Model preview images
- File specifications
- Download functionality
- Model categories

#### 6. **Customer Reviews** ([reviews.html](reviews.html))
- Customer testimonial showcase
- Star rating display
- Review submission form
- Photo/video testimonials
- Verified customer badges

#### 7. **Submit Model** ([submit-model.html](submit-model.html))
- Model submission form
- File upload interface
- Project description
- Category selection
- Contact information

#### 8. **Shopping Cart** ([cart.html](cart.html))
- Cart items list
- Quantity adjustment
- Item removal
- Subtotal calculation
- Proceed to checkout
- Empty cart handling
- Persistent cart (localStorage)

#### 9. **Checkout** ([checkout.html](checkout.html))
- Order summary review
- Shipping information form
- Billing details
- Payment method selection
- Order confirmation
- Email receipt

---

### **🔐 AUTHENTICATION SYSTEM**

#### 10. **Login & Registration** ([login.html](login.html))
- **Login Features:**
  - Email/password authentication
  - Remember me option
  - Error handling
  - Redirect to dashboard
  
- **Registration Features:**
  - Full name, email, phone
  - Password with confirmation
  - Address, city, postal code
  - Country (default: Sri Lanka)
  - Email verification
  - Form validation

- **Google OAuth:**
  - One-click Google sign-in
  - Automatic account creation
  - Profile data import

#### 11. **Password Recovery** ([forgot-password.html](forgot-password.html))
- Email verification
- Password reset link generation
- Security token validation

#### 12. **Reset Password** ([reset-password.html](reset-password.html))
- New password entry
- Password confirmation
- Token verification
- Secure password update

#### 13. **Email Verification** ([verify-email.html](verify-email.html))
- Email confirmation page
- Token validation
- Account activation
- Auto-redirect after verification

#### 14. **Resend Verification** ([resend-verification.html](resend-verification.html))
- Resend verification email
- Email input form
- Rate limiting

---

### **👤 CUSTOMER AREA**

#### 15. **Customer Dashboard** ([dashboard.html](dashboard.html))
- **Order History:**
  - Complete order list
  - Order status badges (Pending, Processing, Completed, Cancelled)
  - Order date and details
  - Total amount per order
  - View details button

- **Statistics Cards:**
  - Total orders count
  - Active orders count
  - Completed orders count
  - Total spent amount

- **Order Management:**
  - Search orders
  - Filter by status
  - Sort by date/amount
  - View full order details
  - Download invoices

#### 16. **Enhanced Dashboard** ([customer-dashboard.html](customer-dashboard.html))
- Advanced analytics
- Order timeline
- Monthly spending charts
- Quick actions panel

#### 17. **Customer Profile** ([customer-profile.html](customer-profile.html))
- **Profile Information:**
  - Edit name, email, phone
  - Update address, city, postal code
  - Change password
  - Profile photo upload

- **Account Statistics:**
  - Total orders
  - Total amount spent
  - Member since date
  - Account status
  - Email verification status

- **Settings:**
  - Email notifications
  - Marketing preferences
  - Account deletion

---

### **⚙️ ADMIN CONTROL PANEL**

#### 18. **Admin Panel** ([admin.html](admin.html))

**Tab 1: Orders Management**
- View all customer orders
- Order status updates (Pending → Processing → Completed/Cancelled)
- Order details modal
- Delete orders with confirmation
- Search orders
- Filter by status
- Export to CSV
- Order statistics dashboard

**Tab 2: Customer Management**
- **Statistics Cards:**
  - Total customers count
  - New customers this month
  - Active customers
  - Total revenue

- **Customer Table:**
  - ID, Name, Email, Phone
  - Location (City/Postal Code)
  - Total orders count
  - Total spent amount
  - Join date
  - Action buttons (View, Delete)

- **Features:**
  - Real-time search
  - View detailed customer profile
  - Delete customers
  - Export customers to CSV
  - Customer activity tracking

**Tab 3: Pricing Management**
- Material pricing table
- Update prices per material
- Add new materials
- Remove materials
- Price per gram settings
- Bulk price updates

**Tab 4: Gallery Management**
- Add gallery items
- Upload project images
- Add video links
- Edit project descriptions
- Delete gallery items
- Reorder gallery
- Category assignment

**Tab 5: Marketplace Management**
- Add new products
- Edit product details
- Update stock levels
- Set featured products
- Delete products
- Product categories
- Pricing management

---

### **📜 LEGAL PAGES**

#### 19. **Privacy Policy** ([privacy-policy.html](privacy-policy.html))
- Data collection policy
- Cookie usage
- User rights
- Contact information

#### 20. **Terms & Conditions** ([terms-conditions.html](terms-conditions.html))
- Service terms
- User obligations
- Limitation of liability
- Dispute resolution

#### 21. **Refund Policy** ([refund-policy.html](refund-policy.html))
- Refund conditions
- Return process
- Timeframes
- Contact details

---

## 🎯 Core Features & Capabilities

### **🛒 E-Commerce System**
- ✅ Product catalog with 6 categories
- ✅ Shopping cart with persistent storage
- ✅ Real-time stock tracking
- ✅ Instant quote calculator
- ✅ Multiple material options
- ✅ Color customization
- ✅ Quantity discounts
- ✅ Checkout flow
- ✅ Order confirmation emails

### **🔐 Security & Authentication**
- ✅ JWT token-based authentication
- ✅ bcrypt password hashing
- ✅ Role-based access control (Admin/Customer)
- ✅ Session management
- ✅ Google OAuth 2.0 integration
- ✅ Email verification system
- ✅ Password reset with secure tokens
- ✅ CORS protection
- ✅ SQL injection prevention
- ✅ XSS protection

### **📊 Customer Management**
- ✅ Complete customer profiles
- ✅ Address management
- ✅ Order history tracking
- ✅ Account statistics
- ✅ Email verification status
- ✅ Total orders counter
- ✅ Total spent tracking
- ✅ Last order date
- ✅ Customer search
- ✅ CSV export

### **📧 Email System**
- ✅ Welcome emails
- ✅ Order confirmation
- ✅ Password reset emails
- ✅ Email verification
- ✅ Order status updates
- ✅ SMTP integration (Nodemailer)
- ✅ HTML email templates
- ✅ Development mode (console logging)

### **💾 Database Schema**
```json
{
  "users": ["id", "name", "email", "phone", "password", "role", "address", "city", "postalCode", "country", "emailVerified", "totalOrders", "totalSpent", "lastOrderDate", "created_at", "updated_at"],
  "orders": ["id", "userId", "quotationNumber", "fileName", "material", "color", "infill", "layerHeight", "quantity", "volume", "weight", "price", "status", "created_at", "updated_at"],
  "pricing": ["id", "material", "pricePerGram", "minPrice"],
  "gallery": ["id", "title", "description", "images", "videos", "category", "created_at"],
  "marketplace": ["id", "title", "description", "price", "category", "image", "stock", "featured", "specifications", "created_at"]
}
```

### **🎨 Design & UX**
- ✅ Futuristic neon theme (Cyan & Magenta)
- ✅ Dark mode design
- ✅ Fully responsive (Mobile/Tablet/Desktop)
- ✅ Smooth animations (Anime.js)
- ✅ Interactive hover effects
- ✅ Grid background animations
- ✅ Gradient borders
- ✅ Loading states
- ✅ Toast notifications
- ✅ Modal dialogs
- ✅ Keyboard shortcuts (ESC to close)

---

## 🔧 Technical Stack

### **Frontend**
- **HTML5** - Semantic markup
- **CSS3** - Custom styles + Tailwind CSS
- **JavaScript (ES6+)** - Interactive functionality
- **Tailwind CSS** - Utility-first styling
- **Anime.js** - Smooth animations
- **Typed.js** - Text typing effects
- **Splide.js** - Carousel/slider
- **Splitting.js** - Text animation

### **Backend**
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **Nodemailer** - Email service
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variables
- **body-parser** - Request parsing
- **google-auth-library** - Google OAuth

### **Database**
- **JSON-based** - File storage (database.json)
- **5 Collections** - Users, Orders, Pricing, Gallery, Marketplace
- **Real-time updates** - Automatic file sync

---

## 📡 API Endpoints

### **Authentication Endpoints**
```
POST   /api/auth/register          - Register new user
POST   /api/auth/login             - Login user
POST   /api/auth/google            - Google OAuth login
POST   /api/auth/forgot-password   - Request password reset
POST   /api/auth/reset-password    - Reset password with token
POST   /api/auth/verify-email      - Verify email with token
POST   /api/auth/resend-verification - Resend verification email
```

### **Order Endpoints**
```
GET    /api/orders                 - Get all orders (Admin only)
GET    /api/orders/customer        - Get customer's orders
POST   /api/orders                 - Create new order
GET    /api/orders/:id             - Get order details
PUT    /api/orders/:id             - Update order (Admin only)
DELETE /api/orders/:id             - Delete order (Admin only)
```

### **Customer Endpoints**
```
GET    /api/customers              - Get all customers (Admin only)
GET    /api/customers/search       - Search customers (Admin only)
GET    /api/customers/:id          - Get customer details
PUT    /api/customers/:id          - Update customer profile
DELETE /api/customers/:id          - Delete customer (Admin only)
GET    /api/customers/stats/overview - Get customer statistics (Admin only)
```

### **Marketplace Endpoints**
```
GET    /api/marketplace            - Get all products
GET    /api/marketplace/:id        - Get single product
POST   /api/marketplace            - Add product (Admin only)
PUT    /api/marketplace/:id        - Update product (Admin only)
DELETE /api/marketplace/:id        - Delete product (Admin only)
```

### **Pricing & Gallery Endpoints**
```
GET    /api/pricing                - Get all material pricing
PUT    /api/pricing                - Update pricing (Admin only)
GET    /api/gallery                - Get all gallery items
POST   /api/gallery                - Add gallery item (Admin only)
PUT    /api/gallery/:id            - Update gallery item (Admin only)
DELETE /api/gallery/:id            - Delete gallery item (Admin only)
```

---

## 📊 Statistics

| Category | Count |
|----------|-------|
| **Total Pages** | 21 |
| **Features** | 50+ |
| **API Endpoints** | 27 |
| **Database Tables** | 5 |
| **Supported Materials** | 6 |
| **Product Categories** | 6 |
| **User Roles** | 2 |
| **File Types** | 3 (.STL, .OBJ, .3MF) |
| **Color Options** | 20+ |
| **Email Templates** | 4 |

---

## 🚀 Deployment Guide

### **Local Development**
1. Install dependencies: `npm install`
2. Configure `.env` file (copy from `.env.example`)
3. Start server: `node server.js`
4. Access: http://localhost:3000

### **Production Deployment**
See [HOSTING_GUIDE.md](HOSTING_GUIDE.md) for:
- Heroku deployment
- Netlify/Vercel hosting
- Custom VPS setup
- Domain configuration
- SSL certificate setup
- Database migration

---

## 📖 Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | This file - complete overview |
| `SETUP_GUIDE.md` | Detailed installation guide |
| `CUSTOMER_DATABASE.md` | Customer management documentation |
| `MARKETPLACE.md` | Marketplace feature documentation |
| `EMAIL_SYSTEM_SETUP.md` | Email configuration guide |
| `GOOGLE_SIGNIN_SETUP.md` | Google OAuth setup |
| `PASSWORD_RESET_SYSTEM.md` | Password reset documentation |
| `QUOTATION_SYSTEM.md` | Quote calculator documentation |
| `TESTING_GUIDE.md` | Testing procedures |
| `HOSTING_GUIDE.md` | Deployment instructions |

---

## 🎮 How to Test

### **1. Start the Server**
```powershell
.\start-server.bat
```

### **2. Test as Customer**
1. Open http://localhost:3000/index.html
2. Click "Login" → Register new account
3. Fill in registration form with all details
4. Login with your credentials
5. View customer dashboard
6. Place test order from services page
7. Check order history
8. Edit profile information

### **3. Test as Admin**
1. Login with `admin@fabnest3d.com` / `admin123`
2. Access admin panel at http://localhost:3000/admin.html
3. View all orders from all customers
4. Manage customer database
5. Update pricing
6. Manage gallery items
7. Export data to CSV

### **4. Test Marketplace**
1. Browse products at http://localhost:3000/marketplace.html
2. Use search and filters
3. Add items to cart
4. View cart
5. Proceed to checkout

### **5. Test Email System**
- Register new account (welcome email)
- Reset password (reset email)
- Place order (confirmation email)
- Verify email address

---

## 🆘 Troubleshooting

### **Common Issues**

**"npm is not recognized"**
- Node.js not installed
- Solution: Install from https://nodejs.org/

**"Cannot connect to server"**
- Backend not running
- Solution: Run `node server.js`

**"Port 3000 already in use"**
- Another process using port 3000
- Solution: Kill process or change PORT in `.env`

**"Access denied to admin panel"**
- Not logged in as admin
- Solution: Login with `admin@fabnest3d.com` / `admin123`

**"Email not sending"**
- SMTP not configured
- Solution: Update email settings in `.env` or use development mode

**"Database not loading"**
- database.json corrupted
- Solution: Delete database.json and restart server (creates new one)

---

## 🔒 Security Features

- ✅ Password hashing with bcrypt (10 rounds)
- ✅ JWT token expiration (24 hours)
- ✅ Secure password reset tokens
- ✅ Email verification before full access
- ✅ Role-based route protection
- ✅ CORS configuration
- ✅ Input validation and sanitization
- ✅ SQL injection prevention (parameterized queries)
- ✅ XSS protection
- ✅ HTTPS ready

---

## 📞 Support & Contact

For technical support or business inquiries:
- **Email**: support@fabnest3d.com
- **Website**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin.html

---

## 📄 License

Copyright © 2025 FABNEST 3D. All rights reserved.

---

## 🎉 Credits

Built with ❤️ using:
- Express.js
- Tailwind CSS
- Anime.js
- Node.js
- JWT Authentication
- Nodemailer

---

**FABNEST 3D** - Bringing Your Imagination to Life 🚀


Made with ❤️ for FABNEST 3D
