# 🚀 Complete Local Server Setup & Testing Guide

## 📋 Step-by-Step Installation

### Step 1: Install Node.js (Required!)

1. **Download Node.js:**
   - Go to: https://nodejs.org/
   - Download the **LTS** version (Long Term Support)
   - Choose the Windows Installer (.msi) - 64-bit

2. **Install Node.js:**
   - Run the downloaded installer
   - Click "Next" through all options (keep defaults)
   - **Important:** Make sure "Add to PATH" is checked
   - Click "Install"
   - Wait for installation to complete
   - Click "Finish"

3. **Verify Installation:**
   - Close and reopen VS Code (important!)
   - Open a new terminal in VS Code (Ctrl + `)
   - Type: `node --version`
   - You should see something like: `v20.x.x`
   - Type: `npm --version`
   - You should see something like: `10.x.x`

---

## Step 2: Install Project Dependencies

Open a terminal in VS Code and run:

```powershell
npm install
```

This will install:
- Express (web server)
- CORS (security)
- bcryptjs (password encryption)
- jsonwebtoken (authentication)
- better-sqlite3 (database)
- body-parser (request handling)

**Wait for it to complete.** You'll see a progress bar and should see "added X packages" when done.

---

## Step 3: Start the Backend Server

### Option A: Use the Batch File (Easiest)
Just double-click `start-server.bat` in File Explorer, or in terminal:
```powershell
.\start-server.bat
```

### Option B: Manual Command
```powershell
node server.js
```

### What You Should See:
```
🚀 FABNEST 3D Server running on http://localhost:3000

📊 Database: fabnest3d.db

🔑 Default Admin Credentials:
   Email: admin@fabnest3d.com
   Password: admin123

⚡ Ready to accept requests!
```

**IMPORTANT:** Keep this terminal running! Don't close it.

---

## Step 4: Start the Frontend

1. Click the "Go Live" button in VS Code status bar (bottom right)
2. OR right-click `index.html` and select "Open with Live Server"
3. Your browser will open to: http://127.0.0.1:5500 or http://localhost:5500

---

## 🧪 Complete Testing Guide

### Test 1: Site Works Without Login ✅

1. Browse the main website
2. Click around (Home, Services, Gallery, Contact)
3. **Notice:** No "Admin" link in navigation (hidden!)
4. Site works normally for visitors

**Expected:** Everything works, no errors

---

### Test 2: Register a New Customer 👤

1. Click the "Login" button in navigation
2. Click the "Register" tab
3. Fill in the form:
   - Name: Your Name
   - Email: test@example.com
   - Phone: 0771234567
   - Password: test123
   - Confirm Password: test123
4. Click "Register"

**Expected:** Green success message, switched to Login tab

---

### Test 3: Login as Customer 🔐

1. On login page, enter:
   - Email: test@example.com
   - Password: test123
2. Click "Login"

**Expected:** 
- Redirected to Customer Dashboard
- See welcome message with your name
- Can see your orders (empty for now)
- Navigation shows your name instead of "Login"
- **No "Admin" link visible** (you're not admin!)

---

### Test 4: Customer Dashboard Features 📊

1. Check the statistics (Total Orders, Active, Completed)
2. Click "+ New Order" button
3. Try to manually go to `admin.html`

**Expected:**
- Statistics show 0 (no orders yet)
- New Order button works
- Trying to access admin.html redirects you with "Access Denied" message

---

### Test 5: Logout and Login as Admin 👨‍💼

1. Click your name in navigation → Logout
2. OR click Logout button in dashboard
3. Click "Login" button
4. Login with admin credentials:
   - Email: admin@fabnest3d.com
   - Password: admin123
5. Click "Login"

**Expected:**
- Redirected to Admin Panel
- See admin dashboard
- Navigation shows "Admin" in your name area
- **"Admin" link is NOW VISIBLE in navigation!** ⭐

---

### Test 6: Admin Panel Features 🛠️

As admin, you can:
1. View all orders from all customers
2. Update order status
3. Manage pricing
4. Manage gallery items
5. View all registered users

**Expected:** All admin features accessible

---

### Test 7: Create a Test Order 📦

1. As a customer (logout from admin, login as test@example.com)
2. Go to Services page
3. Fill in a quote request or order form
4. Submit

**Expected:** 
- Order appears in your dashboard
- Order shows in admin panel (login as admin to check)

---

### Test 8: Admin Manages Order 📋

1. Login as admin
2. View the order from test customer
3. Change order status (pending → processing → completed)
4. Add notes to the order

**Expected:**
- Changes saved
- Customer can see updated status in their dashboard

---

### Test 9: Admin Link Visibility 👁️

1. **Not logged in:** Admin link hidden ✅
2. **Logged in as customer:** Admin link hidden ✅
3. **Logged in as admin:** Admin link visible ✅

Test by logging in and out with different accounts!

---

### Test 10: Security Tests 🔒

1. Try accessing admin.html without login → Redirected to login
2. Login as customer, try accessing admin.html → "Access Denied"
3. Try accessing dashboard.html without login → Redirected to login
4. Only admin can access admin.html ✅

---

## 🎯 Full Feature Checklist

### Authentication Features
- ✅ Registration works
- ✅ Login works
- ✅ Logout works
- ✅ Passwords encrypted
- ✅ JWT tokens working
- ✅ Session persistence (refresh page, still logged in)

### Customer Features
- ✅ Customer dashboard accessible
- ✅ View own orders only
- ✅ Track order status
- ✅ Cannot access admin panel
- ✅ Profile info displayed

### Admin Features
- ✅ Admin panel accessible
- ✅ View all orders from all users
- ✅ Update order status
- ✅ Manage pricing
- ✅ Manage gallery
- ✅ View all users

### Navigation Features
- ✅ Login button when not logged in
- ✅ User name shown when logged in
- ✅ Admin link ONLY visible when admin logged in ⭐
- ✅ Admin link hidden for customers ⭐
- ✅ Admin link hidden when not logged in ⭐

### Security Features
- ✅ Protected routes (admin panel)
- ✅ Role-based access control
- ✅ Token verification
- ✅ Password hashing
- ✅ Automatic redirects

---

## 📊 Database Structure

Your SQLite database (`fabnest3d.db`) will be created automatically with:

### Tables:
1. **users** - All registered users (customers + admin)
2. **orders** - All orders with status tracking
3. **pricing** - Material pricing
4. **gallery** - Gallery items

### Default Data:
- Admin account pre-created
- Ready to accept registrations

---

## 🐛 Troubleshooting

### Issue: "npm is not recognized"
**Solution:** 
- Node.js not installed or not in PATH
- Reinstall Node.js
- Make sure "Add to PATH" is checked during installation
- Restart VS Code after installation

### Issue: "Cannot connect to server" in login
**Solution:**
- Backend server not running
- Run: `node server.js`
- Check for errors in server terminal
- Make sure port 3000 is not in use

### Issue: "Admin link still visible for customers"
**Solution:**
- Clear browser cache
- Logout completely
- Close and reopen browser
- Check localStorage is cleared (F12 → Application → Local Storage → Clear)

### Issue: Orders not showing
**Solution:**
- Backend server must be running
- Check browser console (F12) for errors
- Verify you're logged in
- Check network tab for failed API calls

### Issue: "Access Denied" when accessing admin
**Solution:**
- You're not logged in as admin
- Use: admin@fabnest3d.com / admin123
- Regular customers cannot access admin panel

### Issue: Can't register/login
**Solution:**
- Make sure backend server is running
- Check server terminal for errors
- Verify API_URL in auth.js matches server (http://localhost:3000)
- Check browser console for errors

---

## 🎮 Quick Test Commands

```powershell
# Check Node.js installed
node --version
npm --version

# Install dependencies
npm install

# Start backend server
node server.js

# If server is running, you should see:
# "🚀 FABNEST 3D Server running on http://localhost:3000"
```

---

## 📱 Mobile Testing

1. Find your computer's local IP address:
   ```powershell
   ipconfig
   ```
   Look for "IPv4 Address" (like 192.168.1.x)

2. Update API_URL in `auth.js`:
   ```javascript
   const API_URL = 'http://YOUR_IP:3000/api';
   ```

3. Access from phone:
   ```
   http://YOUR_IP:5500
   ```

---

## 🎉 Success Indicators

You'll know everything is working when:

✅ No console errors (F12)
✅ Can register new accounts
✅ Can login successfully
✅ Customer sees their dashboard
✅ Admin sees admin panel
✅ **Admin link only visible when admin is logged in** ⭐
✅ Orders appear in dashboard
✅ Admin can manage all orders
✅ Logout works
✅ Navigation updates correctly
✅ Site works for non-logged-in visitors

---

## 🔧 Advanced: Create More Admins

If you want to promote a customer to admin:

1. Register them normally first
2. Stop the server (Ctrl+C)
3. Install SQLite browser or use command line
4. Open `fabnest3d.db`
5. Run: 
   ```sql
   UPDATE users SET role = 'admin' WHERE email = 'newemail@example.com';
   ```
6. Restart server

OR in code, modify `server.js` to add another admin at startup.

---

## 💡 Tips

- Keep backend server terminal open while testing
- Use different browsers/incognito for testing different users
- Check browser console (F12) if something doesn't work
- Server logs show all API requests
- Clear localStorage to reset login state

---

## 🎯 Final Checklist Before Deployment

- [ ] Node.js installed
- [ ] Dependencies installed (npm install)
- [ ] Backend server starts without errors
- [ ] Frontend loads with Live Server
- [ ] Can register new users
- [ ] Can login as customer
- [ ] Can login as admin
- [ ] Admin link only visible to admin ⭐
- [ ] Customer dashboard works
- [ ] Admin panel works
- [ ] Orders can be created
- [ ] Orders appear in both dashboards
- [ ] Logout works
- [ ] No console errors

---

**🎊 Your FABNEST 3D site now has a complete, secure login system with role-based access control!**

Need help? Check the server terminal for errors and browser console (F12) for frontend errors.
