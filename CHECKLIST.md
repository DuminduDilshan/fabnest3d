# ✅ FABNEST 3D - Complete Setup Checklist

## 🎯 Your Mission: Set Up Local Server & Test Everything

---

## 📦 STEP 1: Install Node.js
- [ ] Go to https://nodejs.org/
- [ ] Download LTS version
- [ ] Run installer (keep all default options)
- [ ] Make sure "Add to PATH" is checked
- [ ] Restart VS Code after installation
- [ ] Open new terminal and verify:
  - [ ] Type: `node --version` (should show version number)
  - [ ] Type: `npm --version` (should show version number)

**Status:** ❌ NOT DONE (required for next steps)

---

## 🔧 STEP 2: Install Dependencies
- [ ] Open terminal in VS Code (Ctrl + `)
- [ ] Run: `npm install`
- [ ] Wait for completion (shows "added X packages")
- [ ] No errors shown

**Status:** ❌ NOT DONE (do this after Node.js is installed)

---

## 🚀 STEP 3: Start Backend Server
- [ ] In terminal, run: `node server.js`
  - OR double-click `start-server.bat`
- [ ] See success message with:
  - 🚀 Server running on http://localhost:3000
  - Default admin credentials shown
- [ ] Keep this terminal open (don't close it!)

**Status:** ❌ NOT RUNNING (backend must run for login to work)

---

## 🌐 STEP 4: Start Frontend
- [ ] Click "Go Live" button in VS Code (bottom right)
- [ ] Browser opens automatically
- [ ] Site loads at http://127.0.0.1:5500

**Status:** ✅ DONE (Live Server is running)

---

## 🧪 TESTING PHASE

### Test 1: Site Works Without Login
- [ ] Browse main website
- [ ] Check Home, Services, Gallery pages
- [ ] Notice: No "Admin" link visible (hidden!)
- [ ] Click "Login" button - goes to login page

**Expected:** ✅ Everything works, admin link hidden

---

### Test 2: Register Customer Account
- [ ] Click "Login" button
- [ ] Click "Register" tab
- [ ] Fill in:
  - Name: Test User
  - Email: test@example.com
  - Phone: 0771234567
  - Password: test123
  - Confirm: test123
- [ ] Click "Register"
- [ ] See green success message

**Expected:** ✅ Registration successful

---

### Test 3: Login as Customer
- [ ] Login with test@example.com / test123
- [ ] Redirected to Customer Dashboard
- [ ] See welcome message
- [ ] Button shows your name (not "Login")
- [ ] **Check navigation: Admin link STILL HIDDEN** ✅

**Expected:** ✅ Customer dashboard visible, NO admin link

---

### Test 4: Try to Access Admin Panel
- [ ] While logged in as customer
- [ ] Manually type: http://127.0.0.1:5500/admin.html
- [ ] Try to access admin page

**Expected:** ✅ "Access Denied! Admin only." alert → redirected

---

### Test 5: Login as Admin
- [ ] Logout from customer account
- [ ] Click "Login" button
- [ ] Login with:
  - Email: admin@fabnest3d.com
  - Password: admin123
- [ ] Redirected to Admin Panel
- [ ] **Check navigation: Admin link NOW VISIBLE!** ⭐

**Expected:** ✅ Admin panel accessible, admin link visible

---

### Test 6: Admin Link Visibility ⭐ (MOST IMPORTANT!)
- [ ] **Not logged in:** Admin link hidden ✅
- [ ] **Logged in as customer:** Admin link hidden ✅
- [ ] **Logged in as admin:** Admin link visible ✅

Test this by logging in/out with different accounts!

**Expected:** ✅ Admin link only shows for admin users

---

### Test 7: Admin Panel Features
- [ ] View dashboard statistics
- [ ] Check "All Orders" section
- [ ] Check "Recent Orders" list
- [ ] Try updating pricing
- [ ] Check gallery management

**Expected:** ✅ All admin features work

---

### Test 8: Customer Dashboard Features
- [ ] Login as customer again
- [ ] View order history (empty if no orders)
- [ ] Check statistics
- [ ] Click "+ New Order" button

**Expected:** ✅ Customer can only see their own data

---

### Test 9: Create Test Order
- [ ] As customer, go to Services page
- [ ] Fill out quote form
- [ ] Submit order
- [ ] Check customer dashboard
- [ ] Login as admin
- [ ] Check admin panel - order visible to admin

**Expected:** ✅ Order appears in both dashboards

---

### Test 10: Security Features
- [ ] Try accessing admin.html without login → blocked
- [ ] Try accessing dashboard.html without login → blocked
- [ ] Customer cannot access admin panel → blocked
- [ ] Only admin can access admin.html → works

**Expected:** ✅ All security checks pass

---

## 🎉 FINAL CHECKLIST

### Installation
- [ ] Node.js installed
- [ ] npm working
- [ ] Dependencies installed (npm install)
- [ ] No installation errors

### Server Status
- [ ] Backend running (node server.js)
- [ ] No server errors in terminal
- [ ] Frontend running (Live Server)
- [ ] Both servers running simultaneously

### Authentication
- [ ] Can register new users
- [ ] Can login as customer
- [ ] Can login as admin
- [ ] Can logout
- [ ] Passwords work
- [ ] Sessions persist (refresh page stays logged in)

### Customer Features
- [ ] Customer dashboard accessible
- [ ] Can view own orders
- [ ] Cannot access admin panel
- [ ] Navigation shows user name

### Admin Features
- [ ] Admin panel accessible
- [ ] Can view all orders
- [ ] Can manage orders
- [ ] Can update pricing
- [ ] Full system access

### Navigation (CRITICAL!)
- [ ] Login button shows when logged out
- [ ] User name shows when logged in
- [ ] **Admin link HIDDEN for non-admins** ⭐
- [ ] **Admin link HIDDEN for customers** ⭐
- [ ] **Admin link VISIBLE for admin** ⭐
- [ ] Works on desktop
- [ ] Works on mobile menu

### Database
- [ ] fabnest3d.db file created
- [ ] Admin account exists
- [ ] New users saved to database
- [ ] Orders saved to database

### No Errors
- [ ] No errors in browser console (F12)
- [ ] No errors in server terminal
- [ ] All API calls successful
- [ ] Images load correctly

---

## 📊 Success Criteria

You'll know everything is working when:

✅ Site works for visitors (without login)
✅ Visitors cannot see admin link
✅ Can register and login
✅ Customer sees dashboard but not admin link
✅ Customer cannot access admin panel
✅ Admin can access everything
✅ **Admin link only visible to admin users** ⭐
✅ Orders appear in correct dashboards
✅ Logout works
✅ No console errors

---

## 🐛 If Something Doesn't Work

### Backend not starting?
1. Check Node.js is installed: `node --version`
2. Check dependencies installed: `npm install`
3. Look for error message in terminal
4. Check port 3000 is not already in use

### Login not working?
1. Make sure backend is running
2. Check browser console (F12) for errors
3. Verify server shows in terminal
4. Check API_URL in auth.js

### Admin link showing when it shouldn't?
1. Clear browser cache
2. Clear localStorage (F12 → Application → Local Storage)
3. Logout completely
4. Close and reopen browser

### Can't access admin panel?
1. Make sure you're logged in as admin
2. Use: admin@fabnest3d.com / admin123
3. Check role in localStorage
4. Regular customers CANNOT access admin

---

## 📞 Quick Reference

### Default Admin Account
```
Email: admin@fabnest3d.com
Password: admin123
```

### URLs
```
Frontend: http://127.0.0.1:5500
Backend: http://localhost:3000
Login: http://127.0.0.1:5500/login.html
Admin: http://127.0.0.1:5500/admin.html
Dashboard: http://127.0.0.1:5500/dashboard.html
```

### Commands
```powershell
# Install dependencies
npm install

# Start backend
node server.js

# Check Node.js
node --version
npm --version
```

---

## 🎯 Current Status

Mark your progress:

- Installation: ❌ NOT STARTED
- Backend Running: ❌ NOT RUNNING  
- Frontend Running: ✅ RUNNING (Live Server active)
- Can Login: ❌ WAITING FOR BACKEND
- Admin Link Hidden: ✅ IMPLEMENTED
- Ready to Test: ❌ INSTALL NODE.JS FIRST

---

**Next Step:** Install Node.js from https://nodejs.org/ then come back to this checklist!

Good luck! 🚀
