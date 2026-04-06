# FABNEST 3D - Login System Setup Guide

## 🚀 Quick Start Guide

### Prerequisites
You need to install Node.js first:
1. Download Node.js from: https://nodejs.org/
2. Install the LTS (Long Term Support) version
3. Restart VS Code after installation

### Installation Steps

1. **Open Terminal in VS Code** (Ctrl + `)

2. **Navigate to your project folder:**
   ```powershell
   cd "e:\VS CODE\fabnest3d site"
   ```

3. **Install dependencies:**
   ```powershell
   npm install
   ```

4. **Start the backend server:**
   ```powershell
   node server.js
   ```

5. **Open another terminal** (Click the + icon in terminal)

6. **Start the frontend with Live Server:**
   - Click the "Go Live" button in VS Code status bar (bottom right)
   - Or right-click on `index.html` and select "Open with Live Server"

---

## 📋 Features Implemented

### ✅ User Authentication System
- **Login Page** (`login.html`) - Users can login or register
- **Registration** - New users can create accounts
- **JWT Token Authentication** - Secure session management
- **Role-based Access** - Admin vs Customer roles

### ✅ Customer Features
- **Customer Dashboard** (`dashboard.html`)
  - View all previous orders
  - Track order status (Pending, Processing, Completed, Cancelled)
  - View order details and pricing
  - Quick statistics (Total, Active, Completed orders)
- **Protected Access** - Only logged-in customers can access dashboard
- **Previous Order History** - Complete order tracking

### ✅ Admin Features
- **Admin Panel** (`admin.html`)
  - Protected - Only admin users can access
  - Manage all orders from all customers
  - Update order status
  - Manage pricing
  - Manage gallery items
  - View all users
- **Default Admin Account:**
  - Email: `admin@fabnest3d.com`
  - Password: `admin123`

### ✅ Navigation Updates
- **Smart Login Button** - Shows "Login" or user's name
- **Auto Redirect** - Redirects to appropriate dashboard based on role
- **Mobile Responsive** - Works on all devices

### ✅ Database (SQLite)
- **Users Table** - Stores user accounts
- **Orders Table** - Stores all orders with status tracking
- **Pricing Table** - Material pricing management
- **Gallery Table** - Gallery items management

---

## 🔐 Default Accounts

### Admin Account
- **Email:** admin@fabnest3d.com
- **Password:** admin123
- **Access:** Full admin panel access

### Test Customer Account (Create via Register)
- Register a new account at `login.html`
- Will have customer role by default
- Can view personal orders only

---

## 🎯 How It Works

### For Visitors (Not Logged In)
1. Browse the main website normally
2. Cannot see admin panel
3. Click "Login" button to access login page

### For Customers (Logged In)
1. Login at `login.html`
2. Redirected to customer dashboard
3. Can view their previous orders
4. Can place new orders
5. Cannot access admin panel

### For Admin (Logged In)
1. Login with admin credentials
2. Redirected to admin panel
3. Can view ALL orders from all customers
4. Can manage orders, pricing, gallery
5. Full system access

---

## 📁 File Structure

```
fabnest3d site/
├── index.html          - Main landing page (updated with login button)
├── login.html          - Login/Registration page (NEW)
├── dashboard.html      - Customer dashboard (NEW)
├── admin.html          - Admin panel (updated with auth protection)
├── auth.js            - Authentication logic (NEW)
├── server.js          - Backend API server (NEW)
├── package.json       - Node.js dependencies (NEW)
├── fabnest3d.db       - SQLite database (created on first run)
└── main.js            - Frontend scripts
```

---

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Orders
- `GET /api/orders` - Get user's orders (or all orders for admin)
- `POST /api/orders` - Create new order
- `PATCH /api/orders/:id` - Update order (admin only)

### Pricing
- `GET /api/pricing` - Get pricing info
- `POST /api/pricing` - Update pricing (admin only)

### Gallery
- `GET /api/gallery` - Get gallery items
- `POST /api/gallery` - Add gallery item (admin only)
- `DELETE /api/gallery/:id` - Delete gallery item (admin only)

### Users
- `GET /api/users` - Get all users (admin only)

---

## 🐛 Troubleshooting

### "npm is not recognized"
- Node.js is not installed
- Download and install from: https://nodejs.org/
- Restart VS Code after installation

### "Cannot connect to server"
- Make sure `node server.js` is running
- Check if port 3000 is available
- Look for error messages in the terminal

### "Access Denied" on Admin Panel
- Only admin accounts can access admin panel
- Use default admin: admin@fabnest3d.com / admin123
- Regular customers cannot access admin panel

### Orders Not Showing
- Make sure backend server is running
- Check browser console for errors (F12)
- Verify you're logged in (check localStorage in DevTools)

---

## 🔒 Security Features

1. **Password Hashing** - Passwords stored with bcrypt
2. **JWT Tokens** - Secure session management
3. **Role-Based Access** - Admin vs Customer permissions
4. **Protected Routes** - Auth checks on sensitive pages
5. **Token Expiration** - 7-day token validity

---

## 📱 Testing the System

### Test as Customer:
1. Go to `login.html`
2. Click "Register" tab
3. Create a new account
4. Login with your credentials
5. You'll see the customer dashboard
6. Try accessing `admin.html` - You'll be denied

### Test as Admin:
1. Go to `login.html`
2. Login with: admin@fabnest3d.com / admin123
3. You'll see the admin panel
4. Can view all orders from all users
5. Can manage everything

---

## 🎨 Customization

### Change Admin Password:
Edit in `server.js` around line 55-58

### Change JWT Secret:
Edit `JWT_SECRET` in `server.js` line 11

### Add More Admin Accounts:
Register normally, then update database:
```sql
UPDATE users SET role = 'admin' WHERE email = 'newemail@example.com';
```

---

## 📞 Support

If you encounter any issues:
1. Check that Node.js is installed
2. Make sure backend server is running
3. Check browser console for errors
4. Verify all files are in place

---

## ✨ Next Steps

1. Install Node.js if not already installed
2. Run `npm install` to install dependencies
3. Run `node server.js` to start backend
4. Open site with Live Server
5. Test login system
6. Create test orders
7. Explore admin panel

Enjoy your new login system! 🚀
