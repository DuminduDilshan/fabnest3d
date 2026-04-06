const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');
const fs = require('fs');
require('dotenv').config(); // Load environment variables
const { OAuth2Client } = require('google-auth-library');
const { 
  sendWelcomeEmail, 
  sendPasswordResetEmail, 
  sendOrderConfirmationEmail,
  sendEmailVerification,
  testEmailConnection 
} = require('./email-service');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'fabnest3d_secret_key';

// Google OAuth Client - Loaded from .env file
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID || '841211248285-2avds0vk5ufapi16ogpk203q5qu5vf2n.apps.googleusercontent.com';
const googleClient = new OAuth2Client(GOOGLE_CLIENT_ID);

app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
app.use(express.json({ limit: '50mb' }));

// Serve static files (HTML, CSS, JS, images, etc.)
app.use(express.static(__dirname));

const DB_FILE = 'database.json';
let database = { users: [], orders: [], pricing: [], gallery: [], marketplace: [] };

function loadDatabase() {
  try {
    if (fs.existsSync(DB_FILE)) {
      database = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
      console.log('Database loaded');
    } else {
      saveDatabase();
      console.log('New database created');
    }
  } catch (error) {
    console.error('Error loading database:', error);
  }
}

function saveDatabase() {
  fs.writeFileSync(DB_FILE, JSON.stringify(database, null, 2));
}

loadDatabase();

const adminExists = database.users.find(u => u.email === 'admin@fabnest3d.com');
if (!adminExists) {
  database.users.push({
    id: 1,
    name: 'Admin',
    email: 'admin@fabnest3d.com',
    phone: null,
    password: bcrypt.hashSync('admin123', 10),
    role: 'admin',
    created_at: new Date().toISOString()
  });
  saveDatabase();
  console.log('Admin created: admin@fabnest3d.com / admin123');
}

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  console.log('authenticateToken - authHeader:', authHeader ? 'exists' : 'missing');
  console.log('authenticateToken - token:', token ? 'exists' : 'missing');
  
  if (!token) return res.status(401).json({ error: 'No token provided' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    console.log('authenticateToken - user verified:', req.user);
    next();
  } catch (error) {
    console.error('authenticateToken - error:', error.message);
    res.status(403).json({ error: 'Invalid token' });
  }
}

function authenticateAdmin(req, res, next) {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin only' });
  next();
}

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, phone, password, address, city, postalCode, country } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: 'Missing fields' });
    if (database.users.find(u => u.email === email)) return res.status(400).json({ error: 'User exists' });
    const newUser = {
      id: database.users.length + 1,
      name, 
      email, 
      phone: phone || null,
      password: await bcrypt.hash(password, 10),
      role: 'customer',
      address: address || null,
      city: city || null,
      postalCode: postalCode || null,
      country: country || 'Sri Lanka',
      emailVerified: false,
      totalOrders: 0,
      totalSpent: 0,
      lastOrderDate: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    database.users.push(newUser);
    saveDatabase();
    
    // Generate email verification token (valid for 24 hours)
    const verificationToken = jwt.sign(
      { id: newUser.id, email: newUser.email, type: 'email-verify' }, 
      JWT_SECRET, 
      { expiresIn: '24h' }
    );
    
    // Store verification token in database
    if (!database.emailVerifications) database.emailVerifications = [];
    database.emailVerifications.push({
      email: newUser.email,
      token: verificationToken,
      created_at: new Date().toISOString(),
      expires_at: new Date(Date.now() + 86400000).toISOString() // 24 hours
    });
    saveDatabase();
    
    // Determine verification link based on environment
    const baseUrl = process.env.NODE_ENV === 'production' 
      ? 'https://fabnest3d.com' 
      : 'http://localhost:3000';
    const verificationLink = `${baseUrl}/verify-email.html?token=${verificationToken}`;
    
    // Send verification email
    sendEmailVerification(newUser.email, newUser.name, verificationLink).catch(err => {
      console.error('Failed to send verification email:', err);
    });
    
    // Also send welcome email
    sendWelcomeEmail(newUser.email, newUser.name).catch(err => {
      console.error('Failed to send welcome email:', err);
    });
    
    console.log(`\n✅ New user registered: ${newUser.email}`);
    console.log(`📧 Verification link: ${verificationLink}\n`);
    
    res.status(201).json({ 
      message: 'User registered. Please check your email to verify your account.',
      userId: newUser.id,
      emailVerificationRequired: true
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Missing fields' });
    const user = database.users.find(u => u.email === email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ 
      token, 
      user: { 
        id: user.id, 
        name: user.name, 
        email: user.email, 
        role: user.role,
        emailVerified: user.emailVerified || false
      } 
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Google Sign-In Authentication
app.post('/api/auth/google', async (req, res) => {
  try {
    const { token } = req.body;
    
    if (!token) {
      return res.status(400).json({ error: 'Token is required' });
    }

    // Verify the Google token
    let payload;
    try {
      const ticket = await googleClient.verifyIdToken({
        idToken: token,
        audience: GOOGLE_CLIENT_ID,
      });
      payload = ticket.getPayload();
    } catch (error) {
      console.error('Google token verification failed:', error);
      return res.status(401).json({ error: 'Invalid Google token' });
    }

    const { email, name, sub: googleId, picture } = payload;

    // Check if user already exists
    let user = database.users.find(u => u.email === email);

    if (!user) {
      // Auto-create account for Google user
      const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        phone: '', // Can be collected later
        address: '',
        city: '',
        postalCode: '',
        country: 'Sri Lanka',
        password: await bcrypt.hash(googleId, 10), // Use Google ID as password (they won't use it)
        role: 'customer',
        emailVerified: true, // Google emails are pre-verified
        googleId: googleId,
        profilePicture: picture,
        created_at: new Date().toISOString()
      };

      database.users.push(newUser);
      saveDatabase();
      user = newUser;

      // Send welcome email
      try {
        await sendWelcomeEmail(email, name);
      } catch (emailError) {
        console.error('Failed to send welcome email:', emailError);
        // Don't fail the registration if email fails
      }

      console.log(`New user created via Google Sign-In: ${email}`);
    } else {
      // Update existing user with Google info if not already set
      if (!user.googleId) {
        user.googleId = googleId;
        user.profilePicture = picture;
        user.emailVerified = true; // Mark as verified since they used Google
        saveDatabase();
      }
    }

    // Generate JWT token
    const jwtToken = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token: jwtToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        emailVerified: user.emailVerified,
        profilePicture: user.profilePicture
      }
    });

  } catch (error) {
    console.error('Google Sign-In error:', error);
    res.status(500).json({ error: 'Server error during Google Sign-In' });
  }
});

// Password Reset - Forgot Password
app.post('/api/auth/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'Email is required' });

    const user = database.users.find(u => u.email === email);
    if (!user) {
      // Don't reveal whether email exists for security
      return res.json({ message: 'If that email exists, we sent reset instructions' });
    }

    // Generate reset token (valid for 1 hour)
    const resetToken = jwt.sign({ id: user.id, email: user.email, type: 'reset' }, JWT_SECRET, { expiresIn: '1h' });
    
    // Store reset token in database
    if (!database.passwordResets) database.passwordResets = [];
    database.passwordResets = database.passwordResets.filter(r => r.email !== email); // Remove old tokens
    database.passwordResets.push({
      email: user.email,
      token: resetToken,
      created_at: new Date().toISOString(),
      expires_at: new Date(Date.now() + 3600000).toISOString() // 1 hour
    });
    saveDatabase();

    // Determine reset link based on environment
    const baseUrl = process.env.NODE_ENV === 'production' 
      ? 'https://fabnest3d.com' 
      : 'http://localhost:3000';
    const resetLink = `${baseUrl}/reset-password.html?token=${resetToken}`;
    
    // Send password reset email
    sendPasswordResetEmail(user.email, user.name, resetLink).catch(err => {
      console.error('Failed to send password reset email:', err);
    });
    
    console.log('\n=== PASSWORD RESET REQUESTED ===');
    console.log(`Email: ${email}`);
    console.log(`Reset Link: ${resetLink}`);
    console.log(`Token expires in: 1 hour`);
    console.log('================================\n');

    res.json({ 
      message: 'If that email exists, we sent reset instructions',
      // REMOVE THIS IN PRODUCTION - only for development
      resetLink: resetLink 
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Password Reset - Reset Password
app.post('/api/auth/reset-password', async (req, res) => {
  try {
    const { token, newPassword } = req.body;
    if (!token || !newPassword) {
      return res.status(400).json({ error: 'Token and new password are required' });
    }

    // Validate password strength
    if (newPassword.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters' });
    }

    // Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
      if (decoded.type !== 'reset') {
        return res.status(400).json({ error: 'Invalid reset token' });
      }
    } catch (error) {
      return res.status(400).json({ error: 'Invalid or expired reset token' });
    }

    // Check if token exists in database and hasn't been used
    if (!database.passwordResets) database.passwordResets = [];
    const resetRecord = database.passwordResets.find(r => r.token === token && r.email === decoded.email);
    if (!resetRecord) {
      return res.status(400).json({ error: 'Reset token has already been used or is invalid' });
    }

    // Check if token is expired
    if (new Date(resetRecord.expires_at) < new Date()) {
      return res.status(400).json({ error: 'Reset token has expired. Please request a new one' });
    }

    // Find user and update password
    const user = database.users.find(u => u.email === decoded.email);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Hash new password and update
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    user.updated_at = new Date().toISOString();

    // Remove used reset token
    database.passwordResets = database.passwordResets.filter(r => r.token !== token);
    saveDatabase();

    console.log(`\n✅ Password reset successful for: ${user.email}\n`);

    res.json({ message: 'Password reset successful' });
  } catch (error) {
    console.error('Reset password error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Email Verification - Verify Email
app.post('/api/auth/verify-email', async (req, res) => {
  try {
    const { token } = req.body;
    if (!token) {
      return res.status(400).json({ error: 'Verification token is required' });
    }

    // Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
      if (decoded.type !== 'email-verify') {
        return res.status(400).json({ error: 'Invalid verification token' });
      }
    } catch (error) {
      return res.status(400).json({ error: 'Invalid or expired verification token' });
    }

    // Find user
    const user = database.users.find(u => u.email === decoded.email);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Check if already verified
    if (user.emailVerified) {
      return res.json({ 
        message: 'Email already verified',
        alreadyVerified: true
      });
    }

    // Check if token exists in database
    if (!database.emailVerifications) database.emailVerifications = [];
    const verificationRecord = database.emailVerifications.find(
      v => v.token === token && v.email === decoded.email
    );
    
    if (!verificationRecord) {
      return res.status(400).json({ error: 'Verification token has already been used' });
    }

    // Check if token is expired
    if (new Date(verificationRecord.expires_at) < new Date()) {
      return res.status(400).json({ error: 'Verification token has expired. Please request a new one' });
    }

    // Mark user as verified
    user.emailVerified = true;
    user.updated_at = new Date().toISOString();

    // Remove used verification token
    database.emailVerifications = database.emailVerifications.filter(v => v.token !== token);
    saveDatabase();

    console.log(`\n✅ Email verified for: ${user.email}\n`);

    res.json({ message: 'Email verified successfully' });
  } catch (error) {
    console.error('Email verification error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Email Verification - Resend Verification Email
app.post('/api/auth/resend-verification', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'Email is required' });

    const user = database.users.find(u => u.email === email);
    if (!user) {
      // Don't reveal whether email exists for security
      return res.json({ message: 'If that email exists and is unverified, we sent a verification link' });
    }

    // Check if already verified
    if (user.emailVerified) {
      return res.status(400).json({ error: 'This email is already verified' });
    }

    // Generate new verification token (valid for 24 hours)
    const verificationToken = jwt.sign(
      { id: user.id, email: user.email, type: 'email-verify' }, 
      JWT_SECRET, 
      { expiresIn: '24h' }
    );

    // Store verification token in database (remove old ones for this email)
    if (!database.emailVerifications) database.emailVerifications = [];
    database.emailVerifications = database.emailVerifications.filter(v => v.email !== email);
    database.emailVerifications.push({
      email: user.email,
      token: verificationToken,
      created_at: new Date().toISOString(),
      expires_at: new Date(Date.now() + 86400000).toISOString() // 24 hours
    });
    saveDatabase();

    // Determine verification link based on environment
    const baseUrl = process.env.NODE_ENV === 'production' 
      ? 'https://fabnest3d.com' 
      : 'http://localhost:3000';
    const verificationLink = `${baseUrl}/verify-email.html?token=${verificationToken}`;

    // Send verification email
    sendEmailVerification(user.email, user.name, verificationLink).catch(err => {
      console.error('Failed to send verification email:', err);
    });

    console.log(`\n📧 Verification email resent to: ${email}`);
    console.log(`   Verification link: ${verificationLink}\n`);

    res.json({ 
      message: 'If that email exists and is unverified, we sent a verification link',
      // REMOVE THIS IN PRODUCTION - only for development
      verificationLink: verificationLink
    });
  } catch (error) {
    console.error('Resend verification error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/orders', authenticateToken, (req, res) => {
  const orders = req.user.role === 'admin' ? database.orders : database.orders.filter(o => o.user_id === req.user.id);
  res.json(orders);
});

app.post('/api/orders', authenticateToken, (req, res) => {
  const { service_type, file_url, notes, total_amount } = req.body;
  const newOrder = {
    id: database.orders.length + 1,
    user_id: req.user.id,
    service_type, file_url, notes,
    total_amount: total_amount || 0,
    status: 'pending',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  database.orders.push(newOrder);
  saveDatabase();
  
  // Send order confirmation email
  const user = database.users.find(u => u.id === req.user.id);
  if (user) {
    const orderDetails = {
      customerName: user.name,
      orderId: newOrder.id,
      serviceType: newOrder.service_type,
      orderDate: new Date(newOrder.created_at).toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }),
      status: newOrder.status,
      totalAmount: Number(newOrder.total_amount || 0).toFixed(2),
      notes: newOrder.notes
    };
    
    sendOrderConfirmationEmail(user.email, orderDetails).catch(err => {
      console.error('Failed to send order confirmation email:', err);
    });
  }
  
  res.status(201).json({ message: 'Order created', orderId: newOrder.id });
});

app.patch('/api/orders/:id', authenticateToken, authenticateAdmin, (req, res) => {
  const order = database.orders.find(o => o.id === parseInt(req.params.id));
  if (!order) return res.status(404).json({ error: 'Order not found' });
  if (req.body.status) order.status = req.body.status;
  if (req.body.notes) order.notes = req.body.notes;
  if (req.body.total_amount) order.total_amount = req.body.total_amount;
  order.updated_at = new Date().toISOString();
  saveDatabase();
  res.json({ message: 'Order updated' });
});

app.get('/api/pricing', (req, res) => res.json(database.pricing));

// Gallery endpoints
app.get('/api/gallery', (req, res) => res.json(database.gallery));

app.post('/api/gallery', authenticateToken, authenticateAdmin, (req, res) => {
  const { title, description, images, image_url, media_types, category, material, print_time } = req.body;
  
  // Support both single image (old format) and multiple images/videos (new format)
  let imageArray = [];
  let mediaTypesArray = [];
  
  if (images && Array.isArray(images)) {
    imageArray = images;
    mediaTypesArray = media_types || images.map(() => 'image');
  } else if (image_url) {
    imageArray = [image_url];
    mediaTypesArray = ['image'];
  }
  
  if (imageArray.length === 0) {
    return res.status(400).json({ error: 'At least one image or video is required' });
  }
  
  const newItem = {
    id: Date.now(),
    title,
    description,
    images: imageArray,
    media_types: mediaTypesArray,
    image_url: imageArray[0], // Keep for backward compatibility
    category,
    material: material || 'PLA',
    print_time: print_time || 'N/A',
    image_count: imageArray.length,
    has_video: mediaTypesArray.includes('video'),
    created_at: new Date().toISOString()
  };
  
  database.gallery.push(newItem);
  saveDatabase();
  res.json(newItem);
});

app.delete('/api/gallery/:id', authenticateToken, authenticateAdmin, (req, res) => {
  const id = parseInt(req.params.id);
  database.gallery = database.gallery.filter(item => item.id !== id);
  saveDatabase();
  res.json({ message: 'Gallery item deleted' });
});

// Get current user profile with permissions
app.get('/api/profile', authenticateToken, (req, res) => {
  const user = database.users.find(u => u.id === req.user.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  const { password, ...userWithoutPassword } = user;
  res.json(userWithoutPassword);
});

app.get('/api/users', authenticateToken, authenticateAdmin, (req, res) => {
  res.json(database.users.map(u => ({ id: u.id, name: u.name, email: u.email, phone: u.phone, role: u.role, created_at: u.created_at })));
});

// Customer Management Endpoints
app.get('/api/customers', authenticateToken, authenticateAdmin, (req, res) => {
  const customers = database.users
    .filter(u => u.role === 'customer')
    .map(u => {
      // Calculate actual orders and total spent from orders array
      const userOrders = database.orders.filter(o => o.user_id === u.id);
      const totalOrders = userOrders.length;
      const totalSpent = userOrders.reduce((sum, order) => sum + (order.total_amount || 0), 0);
      const lastOrder = userOrders.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))[0];
      
      return {
        id: u.id,
        name: u.name,
        email: u.email,
        phone: u.phone,
        address: u.address,
        city: u.city,
        postalCode: u.postalCode,
        country: u.country || 'Sri Lanka',
        emailVerified: u.emailVerified || false,
        totalOrders: totalOrders,
        totalSpent: totalSpent,
        lastOrderDate: lastOrder ? lastOrder.created_at : null,
        created_at: u.created_at,
        updated_at: u.updated_at
      };
    });
  res.json(customers);
});

app.get('/api/customers/search', authenticateToken, authenticateAdmin, (req, res) => {
  const { query } = req.query;
  const customers = database.users
    .filter(u => u.role === 'customer')
    .filter(u => 
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.email.toLowerCase().includes(query.toLowerCase()) ||
      (u.phone && u.phone.includes(query)) ||
      (u.city && u.city.toLowerCase().includes(query.toLowerCase()))
    )
    .map(u => {
      // Calculate actual orders and total spent from orders array
      const userOrders = database.orders.filter(o => o.user_id === u.id);
      const totalOrders = userOrders.length;
      const totalSpent = userOrders.reduce((sum, order) => sum + (order.total_amount || 0), 0);
      
      return {
        id: u.id,
        name: u.name,
        email: u.email,
        phone: u.phone,
        address: u.address,
        city: u.city,
        postalCode: u.postalCode,
        country: u.country || 'Sri Lanka',
        totalOrders: totalOrders,
        totalSpent: totalSpent,
        created_at: u.created_at
      };
    });
  res.json(customers);
});

app.get('/api/customers/:id', authenticateToken, (req, res) => {
  const customerId = parseInt(req.params.id);
  
  // Allow users to view their own profile or admin to view any
  if (req.user.role !== 'admin' && req.user.id !== customerId) {
    return res.status(403).json({ error: 'Access denied' });
  }
  
  const customer = database.users.find(u => u.id === customerId);
  if (!customer) {
    return res.status(404).json({ error: 'Customer not found' });
  }
  
  // Calculate actual orders and total spent from orders array
  const userOrders = database.orders.filter(o => o.user_id === customerId);
  const totalOrders = userOrders.length;
  const totalSpent = userOrders.reduce((sum, order) => sum + (order.total_amount || 0), 0);
  const lastOrder = userOrders.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))[0];
  
  const { password, ...customerData } = customer;
  res.json({
    ...customerData,
    totalOrders,
    totalSpent,
    lastOrderDate: lastOrder ? lastOrder.created_at : null
  });
});

app.put('/api/customers/:id', authenticateToken, (req, res) => {
  const customerId = parseInt(req.params.id);
  
  // Allow users to update their own profile or admin to update any
  if (req.user.role !== 'admin' && req.user.id !== customerId) {
    return res.status(403).json({ error: 'Access denied' });
  }
  
  const customerIndex = database.users.findIndex(u => u.id === customerId);
  if (customerIndex === -1) {
    return res.status(404).json({ error: 'Customer not found' });
  }
  
  const { name, phone, address, city, postalCode, country } = req.body;
  
  database.users[customerIndex] = {
    ...database.users[customerIndex],
    name: name || database.users[customerIndex].name,
    phone: phone || database.users[customerIndex].phone,
    address: address || database.users[customerIndex].address,
    city: city || database.users[customerIndex].city,
    postalCode: postalCode || database.users[customerIndex].postalCode,
    country: country || database.users[customerIndex].country,
    updated_at: new Date().toISOString()
  };
  
  saveDatabase();
  const { password, ...customerData } = database.users[customerIndex];
  res.json({ message: 'Customer updated', customer: customerData });
});

app.get('/api/customers/stats/overview', authenticateToken, authenticateAdmin, (req, res) => {
  const customers = database.users.filter(u => u.role === 'customer');
  const totalCustomers = customers.length;
  const newThisMonth = customers.filter(u => {
    const created = new Date(u.created_at);
    const now = new Date();
    return created.getMonth() === now.getMonth() && created.getFullYear() === now.getFullYear();
  }).length;
  
  // Calculate total revenue from actual orders
  const allOrders = database.orders || [];
  const totalRevenue = allOrders.reduce((sum, order) => sum + (order.total_amount || 0), 0);
  
  // Count customers who have placed at least one order
  const customersWithOrders = new Set(allOrders.map(o => o.user_id));
  const activeCustomers = customersWithOrders.size;
  
  res.json({
    totalCustomers,
    newThisMonth,
    activeCustomers,
    totalRevenue,
    averageOrderValue: allOrders.length > 0 ? totalRevenue / allOrders.length : 0
  });
});

app.delete('/api/customers/:id', authenticateToken, authenticateAdmin, (req, res) => {
  const customerId = parseInt(req.params.id);
  const customerIndex = database.users.findIndex(u => u.id === customerId && u.role === 'customer');
  
  if (customerIndex === -1) {
    return res.status(404).json({ error: 'Customer not found' });
  }
  
  database.users.splice(customerIndex, 1);
  saveDatabase();
  res.json({ message: 'Customer deleted successfully' });
});

// Update user role (admin only)
app.patch('/api/users/:id/role', authenticateToken, authenticateAdmin, (req, res) => {
  const userId = parseInt(req.params.id);
  const { role } = req.body;
  
  if (!role || !['admin', 'customer'].includes(role)) {
    return res.status(400).json({ error: 'Invalid role. Must be "admin" or "customer"' });
  }
  
  const user = database.users.find(u => u.id === userId);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  user.role = role;
  user.updated_at = new Date().toISOString();
  saveDatabase();
  
  res.json({ message: 'User role updated successfully', user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

// Update admin permissions (super admin only - user ID 1)
app.patch('/api/users/:id/permissions', authenticateToken, (req, res) => {
  // Only the main admin (ID 1) can update permissions
  if (req.user.id !== 1) {
    return res.status(403).json({ error: 'Only the main administrator can manage permissions' });
  }
  
  const userId = parseInt(req.params.id);
  const { permissions } = req.body;
  
  if (!permissions || typeof permissions !== 'object') {
    return res.status(400).json({ error: 'Invalid permissions object' });
  }
  
  const user = database.users.find(u => u.id === userId);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  if (user.role !== 'admin') {
    return res.status(400).json({ error: 'Can only set permissions for admin users' });
  }
  
  // Don't allow changing main admin's permissions
  if (userId === 1) {
    return res.status(403).json({ error: 'Cannot modify main administrator permissions' });
  }
  
  user.permissions = permissions;
  user.updated_at = new Date().toISOString();
  saveDatabase();
  
  res.json({ message: 'Permissions updated successfully', user: { id: user.id, name: user.name, permissions: user.permissions } });
});

// Community Model Submissions Endpoints
app.post('/api/submissions', (req, res) => {
  const { projectName, description, modelOrigin, category, tags, license, modelFiles, documentation, images, submittedBy, email, phone } = req.body;
  
  if (!projectName || !modelFiles || !Array.isArray(modelFiles) || modelFiles.length === 0) {
    return res.status(400).json({ error: 'Project name and at least one 3D model file are required' });
  }
  
  if (!images || !Array.isArray(images) || images.length === 0) {
    return res.status(400).json({ error: 'At least one image is required' });
  }
  
  if (!category) {
    return res.status(400).json({ error: 'Category is required' });
  }
  
  const newSubmission = {
    id: 'SUB' + Date.now(),
    projectName,
    description: description || '',
    modelOrigin: modelOrigin || 'original',
    category: category,
    tags: tags || [],
    license: license || { type: 'Standard Digital File License' },
    modelFiles,
    documentation: documentation || [],
    images,
    submittedBy: submittedBy || 'Anonymous',
    email: email || '',
    phone: phone || '',
    status: 'pending',
    submittedAt: new Date().toISOString(),
    downloadCount: 0
  };
  
  if (!database.submissions) {
    database.submissions = [];
  }
  
  database.submissions.push(newSubmission);
  saveDatabase();
  res.json({ message: 'Submission received and pending approval', submission: newSubmission });
});

app.get('/api/submissions', authenticateToken, authenticateAdmin, (req, res) => {
  if (!database.submissions) {
    database.submissions = [];
  }
  res.json(database.submissions);
});

app.put('/api/submissions/:id/approve', authenticateToken, authenticateAdmin, (req, res) => {
  if (!database.submissions) {
    database.submissions = [];
  }
  
  const submission = database.submissions.find(s => s.id === req.params.id);
  if (!submission) {
    return res.status(404).json({ error: 'Submission not found' });
  }
  
  submission.status = 'approved';
  submission.approvedAt = new Date().toISOString();
  
  // Add to approvedModels for 3D Models page (NOT gallery)
  if (!database.approvedModels) {
    database.approvedModels = [];
  }
  
  const approvedModel = {
    id: Date.now(),
    title: submission.projectName,
    description: submission.description,
    images: submission.images,
    media_types: submission.images.map(() => 'image'),
    image_url: submission.images[0],
    category: submission.category || 'Community',
    material: 'Various',
    print_time: 'N/A',
    image_count: submission.images.length,
    has_video: false,
    created_at: new Date().toISOString(),
    submitted_by: submission.submittedBy,
    submitter_email: submission.email,
    submitter_phone: submission.phone,
    modelOrigin: submission.modelOrigin || 'original',
    tags: submission.tags || [],
    license: submission.license || { type: 'Standard Digital File License' },
    modelFiles: submission.modelFiles || [],
    documentation: submission.documentation || [],
    downloadable: true,
    downloadCount: 0,
    submissionId: submission.id
  };
  
  database.approvedModels.push(approvedModel);
  saveDatabase();
  
  res.json({ message: 'Submission approved and added to 3D Models page', submission });
});

app.put('/api/submissions/:id/reject', authenticateToken, authenticateAdmin, (req, res) => {
  if (!database.submissions) {
    database.submissions = [];
  }
  
  const submission = database.submissions.find(s => s.id === req.params.id);
  if (!submission) {
    return res.status(404).json({ error: 'Submission not found' });
  }
  
  submission.status = 'rejected';
  submission.rejectedAt = new Date().toISOString();
  submission.rejectionReason = req.body.reason || '';
  
  saveDatabase();
  res.json({ message: 'Submission rejected', submission });
});

app.delete('/api/submissions/:id', authenticateToken, authenticateAdmin, (req, res) => {
  if (!database.submissions) {
    database.submissions = [];
  }
  
  database.submissions = database.submissions.filter(s => s.id !== req.params.id);
  saveDatabase();
  res.json({ message: 'Submission deleted' });
});

// Get approved models for 3D Models page (public access)
app.get('/api/approved-models', (req, res) => {
  if (!database.approvedModels) {
    database.approvedModels = [];
  }
  res.json(database.approvedModels);
});

// Download model files from approved models (requires authentication)
app.post('/api/approved-models/:id/download', authenticateToken, (req, res) => {
  const id = parseInt(req.params.id);
  const item = database.approvedModels.find(m => m.id === id);
  
  if (!item) {
    return res.status(404).json({ error: 'Model not found' });
  }
  
  if (!item.modelFiles || item.modelFiles.length === 0) {
    return res.status(404).json({ error: 'No model files available for download' });
  }
  
  // Increment download count
  item.downloadCount = (item.downloadCount || 0) + 1;
  saveDatabase();
  
  res.json({ 
    message: 'Download access granted', 
    files: item.modelFiles,
    documentation: item.documentation || []
  });
});

// Download model files from gallery (requires authentication)
app.post('/api/gallery/:id/download', authenticateToken, (req, res) => {
  const id = parseInt(req.params.id);
  const item = database.gallery.find(g => g.id === id);
  
  if (!item) {
    return res.status(404).json({ error: 'Gallery item not found' });
  }
  
  if (!item.downloadable || !item.modelFiles || item.modelFiles.length === 0) {
    return res.status(400).json({ error: 'This item has no downloadable files' });
  }
  
  // Increment download count
  if (!item.downloadCount) {
    item.downloadCount = 0;
  }
  item.downloadCount++;
  saveDatabase();
  
  res.json({ 
    message: 'Download started', 
    modelFiles: item.modelFiles,
    documentation: item.documentation || [],
    downloadCount: item.downloadCount
  });
});

// ===== MARKETPLACE ENDPOINTS =====

// Get all marketplace products
app.get('/api/marketplace', (req, res) => {
  res.json(database.marketplace || []);
});

// Get single marketplace product
app.get('/api/marketplace/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = database.marketplace.find(p => p.id === id);
  
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  
  res.json(product);
});

// Add marketplace product (Admin only)
app.post('/api/marketplace', authenticateToken, authenticateAdmin, (req, res) => {
  const { title, category, price, description, material, printTime, dimensions, stock, image, featured } = req.body;
  
  if (!title || !category || !price || !description) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  const newProduct = {
    id: database.marketplace.length > 0 ? Math.max(...database.marketplace.map(p => p.id)) + 1 : 1,
    title,
    category,
    price: parseFloat(price),
    description,
    material: material || 'PLA',
    printTime: printTime || 'N/A',
    dimensions: dimensions || 'N/A',
    stock: parseInt(stock) || 0,
    image: image || '',
    featured: featured || false,
    dateAdded: new Date().toISOString(),
    created_at: new Date().toISOString()
  };
  
  database.marketplace.push(newProduct);
  saveDatabase();
  
  res.status(201).json({ message: 'Product added', product: newProduct });
});

// Update marketplace product (Admin only)
app.put('/api/marketplace/:id', authenticateToken, authenticateAdmin, (req, res) => {
  const id = parseInt(req.params.id);
  const productIndex = database.marketplace.findIndex(p => p.id === id);
  
  if (productIndex === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  
  const { title, category, price, description, material, printTime, dimensions, stock, image, featured } = req.body;
  
  database.marketplace[productIndex] = {
    ...database.marketplace[productIndex],
    title: title || database.marketplace[productIndex].title,
    category: category || database.marketplace[productIndex].category,
    price: price !== undefined ? parseFloat(price) : database.marketplace[productIndex].price,
    description: description || database.marketplace[productIndex].description,
    material: material || database.marketplace[productIndex].material,
    printTime: printTime || database.marketplace[productIndex].printTime,
    dimensions: dimensions || database.marketplace[productIndex].dimensions,
    stock: stock !== undefined ? parseInt(stock) : database.marketplace[productIndex].stock,
    image: image || database.marketplace[productIndex].image,
    featured: featured !== undefined ? featured : database.marketplace[productIndex].featured,
    updated_at: new Date().toISOString()
  };
  
  saveDatabase();
  res.json({ message: 'Product updated', product: database.marketplace[productIndex] });
});

// Delete marketplace product (Admin only)
app.delete('/api/marketplace/:id', authenticateToken, authenticateAdmin, (req, res) => {
  const id = parseInt(req.params.id);
  const productIndex = database.marketplace.findIndex(p => p.id === id);
  
  if (productIndex === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  
  database.marketplace.splice(productIndex, 1);
  saveDatabase();
  
  res.json({ message: 'Product deleted' });
});

// Place marketplace order
app.post('/api/marketplace/order', authenticateToken, (req, res) => {
  const { items, shippingAddress, phone, notes } = req.body;
  
  if (!items || items.length === 0) {
    return res.status(400).json({ error: 'No items in order' });
  }
  
  if (!shippingAddress || !phone) {
    return res.status(400).json({ error: 'Missing shipping information' });
  }
  
  // Validate stock and calculate total
  let total = 0;
  const orderItems = [];
  
  for (const item of items) {
    const product = database.marketplace.find(p => p.id === item.id);
    
    if (!product) {
      return res.status(404).json({ error: `Product ${item.id} not found` });
    }
    
    if (product.stock < item.quantity) {
      return res.status(400).json({ error: `Insufficient stock for ${product.title}` });
    }
    
    orderItems.push({
      productId: product.id,
      title: product.title,
      quantity: item.quantity,
      price: product.price,
      subtotal: product.price * item.quantity
    });
    
    total += product.price * item.quantity;
    
    // Update stock
    product.stock -= item.quantity;
  }
  
  const newOrder = {
    id: database.orders.length > 0 ? Math.max(...database.orders.map(o => o.id)) + 1 : 1,
    userId: req.user.id,
    type: 'marketplace',
    items: orderItems,
    total,
    shippingAddress,
    phone,
    notes: notes || '',
    status: 'pending',
    created_at: new Date().toISOString()
  };
  
  database.orders.push(newOrder);
  saveDatabase();
  
  res.status(201).json({ message: 'Order placed successfully', order: newOrder });
});

// Quotations endpoints
app.post('/api/quotations', (req, res) => {
  try {
    const quotation = req.body;
    
    // Initialize quotations array if not exists
    if (!database.quotations) {
      database.quotations = [];
    }
    
    // Add ID if not provided
    if (!quotation.id) {
      quotation.id = database.quotations.length > 0 
        ? Math.max(...database.quotations.map(q => q.id)) + 1 
        : 1;
    }
    
    database.quotations.push(quotation);
    saveDatabase();
    
    res.status(201).json({ 
      message: 'Quotation saved successfully', 
      quotation: quotation 
    });
  } catch (error) {
    console.error('Error saving quotation:', error);
    res.status(500).json({ error: 'Failed to save quotation' });
  }
});

app.get('/api/quotations', authenticateToken, (req, res) => {
  try {
    console.log('GET /api/quotations - User:', req.user);
    
    if (!database.quotations) {
      database.quotations = [];
      saveDatabase();
    }
    
    console.log('Total quotations in database:', database.quotations.length);
    
    // If admin, return all quotations
    if (req.user.role === 'admin') {
      console.log('Returning all quotations for admin');
      return res.json(database.quotations);
    }
    
    // For regular users, return only their quotations
    const userQuotations = database.quotations.filter(q => q.userId === req.user.id);
    console.log('Returning', userQuotations.length, 'quotations for user', req.user.id);
    res.json(userQuotations);
  } catch (error) {
    console.error('Error fetching quotations:', error);
    res.status(500).json({ error: 'Failed to fetch quotations' });
  }
});

// Settings endpoints
app.get('/api/settings', authenticateToken, (req, res) => {
  try {
    if (!database.settings) {
      database.settings = {
        delivery: {
          courierBaseFee: 500,
          courierAdditionalPerKg: 400,
          pickmeNote: "Delivery fee will be paid by customer upon receipt",
          uberNote: "Delivery fee will be paid by customer upon receipt"
        },
        pickup: {
          address: "123 Main Street, Colombo 07, Sri Lanka",
          phone: "+94 74 296 6243",
          hours: "Monday - Friday: 9:00 AM - 6:00 PM"
        },
        discount: {
          percentage: 0,
          code: "",
          enabled: false
        }
      };
      saveDatabase();
    }
    
    res.json(database.settings);
  } catch (error) {
    console.error('Error fetching settings:', error);
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
});

app.post('/api/settings', authenticateToken, (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin only' });
    }
    
    database.settings = req.body;
    saveDatabase();
    
    res.json({ message: 'Settings saved successfully', settings: database.settings });
  } catch (error) {
    console.error('Error saving settings:', error);
    res.status(500).json({ error: 'Failed to save settings' });
  }
});

// Orders endpoint
app.post('/api/orders', async (req, res) => {
  try {
    const order = req.body;
    
    if (!database.orders) {
      database.orders = [];
    }
    
    // Generate order ID
    const orderId = 'ORD-' + new Date().toISOString().split('T')[0].replace(/-/g, '') + '-' + Math.floor(Math.random() * 10000);
    order.id = orderId;
    order.orderId = orderId;
    
    database.orders.push(order);
    saveDatabase();
    
    res.status(201).json({ 
      message: 'Order placed successfully', 
      orderId: orderId,
      order: order 
    });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// ============================================================================
// REVIEWS API ENDPOINTS
// ============================================================================

// Get all approved reviews (public)
app.get('/api/reviews', (req, res) => {
  try {
    const approvedReviews = database.reviews.filter(review => review.status === 'approved')
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    res.json(approvedReviews);
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

// Get latest 2 approved reviews for homepage
app.get('/api/reviews/latest', (req, res) => {
  try {
    const latestReviews = database.reviews
      .filter(review => review.status === 'approved')
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .slice(0, 2);
    res.json(latestReviews);
  } catch (error) {
    console.error('Error fetching latest reviews:', error);
    res.status(500).json({ error: 'Failed to fetch latest reviews' });
  }
});

// Submit a new review (pending approval) - requires authentication
app.post('/api/reviews', authenticateToken, (req, res) => {
  try {
    const { rating, review, anonymous } = req.body;
    
    // Validation - only rating is required
    if (!rating) {
      return res.status(400).json({ error: 'Rating is required' });
    }
    
    if (rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }
    
    // Get user name from authenticated user
    const user = database.users.find(u => u.email === req.user.email);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const newReview = {
      id: Date.now(),
      name: anonymous ? 'Anonymous Customer' : user.name,
      rating: parseInt(rating),
      review: review || '',  // Review text is optional
      status: 'pending', // Requires admin approval
      created_at: new Date().toISOString(),
      approved_at: null
    };
    
    database.reviews.push(newReview);
    saveDatabase();
    
    res.status(201).json({ 
      message: 'Review submitted successfully. It will be visible after admin approval.',
      review: newReview
    });
  } catch (error) {
    console.error('Error submitting review:', error);
    res.status(500).json({ error: 'Failed to submit review' });
  }
});

// Get all reviews (admin only - including pending)
app.get('/api/admin/reviews', authenticateToken, authenticateAdmin, (req, res) => {
  try {
    const allReviews = database.reviews
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    res.json(allReviews);
  } catch (error) {
    console.error('Error fetching all reviews:', error);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

// Approve a review (admin only)
app.patch('/api/admin/reviews/:id/approve', authenticateToken, authenticateAdmin, (req, res) => {
  try {
    const reviewId = parseInt(req.params.id);
    const review = database.reviews.find(r => r.id === reviewId);
    
    if (!review) {
      return res.status(404).json({ error: 'Review not found' });
    }
    
    review.status = 'approved';
    review.approved_at = new Date().toISOString();
    saveDatabase();
    
    res.json({ message: 'Review approved successfully', review });
  } catch (error) {
    console.error('Error approving review:', error);
    res.status(500).json({ error: 'Failed to approve review' });
  }
});

// Reject/Delete a review (admin only)
app.delete('/api/admin/reviews/:id', authenticateToken, authenticateAdmin, (req, res) => {
  try {
    const reviewId = parseInt(req.params.id);
    const reviewIndex = database.reviews.findIndex(r => r.id === reviewId);
    
    if (reviewIndex === -1) {
      return res.status(404).json({ error: 'Review not found' });
    }
    
    database.reviews.splice(reviewIndex, 1);
    saveDatabase();
    
    res.json({ message: 'Review deleted successfully' });
  } catch (error) {
    console.error('Error deleting review:', error);
    res.status(500).json({ error: 'Failed to delete review' });
  }
});

// ========== MACHINE PROFILES API ==========
// Get all machine profiles
app.get('/api/machine-profiles', authenticateToken, (req, res) => {
  try {
    res.json(database.machineProfiles || []);
  } catch (error) {
    console.error('Error fetching machine profiles:', error);
    res.status(500).json({ error: 'Failed to fetch machine profiles' });
  }
});

// Save machine profiles (admin only)
app.post('/api/machine-profiles', authenticateToken, authenticateAdmin, (req, res) => {
  try {
    const profiles = req.body;
    database.machineProfiles = profiles;
    saveDatabase();
    res.json({ message: 'Machine profiles saved successfully', profiles: database.machineProfiles });
  } catch (error) {
    console.error('Error saving machine profiles:', error);
    res.status(500).json({ error: 'Failed to save machine profiles' });
  }
});

// ========== MATERIAL PROFILES API ==========
// Get all material profiles
app.get('/api/material-profiles', authenticateToken, (req, res) => {
  try {
    res.json(database.materialProfiles || []);
  } catch (error) {
    console.error('Error fetching material profiles:', error);
    res.status(500).json({ error: 'Failed to fetch material profiles' });
  }
});

// Save material profiles (admin only)
app.post('/api/material-profiles', authenticateToken, authenticateAdmin, (req, res) => {
  try {
    const profiles = req.body;
    database.materialProfiles = profiles;
    saveDatabase();
    res.json({ message: 'Material profiles saved successfully', profiles: database.materialProfiles });
  } catch (error) {
    console.error('Error saving material profiles:', error);
    res.status(500).json({ error: 'Failed to save material profiles' });
  }
});

const server = app.listen(PORT, async () => {
  console.log('\n═══════════════════════════════════════════════════');
  console.log('  🚀 FABNEST 3D Server Started');
  console.log('═══════════════════════════════════════════════════');
  console.log(`  📍 Server URL: http://localhost:${PORT}`);
  console.log(`  💾 Database: database.json`);
  console.log(`  👤 Admin Login: admin@fabnest3d.com / admin123`);
  console.log('───────────────────────────────────────────────────');
  
  // Test email connection
  const emailWorking = await testEmailConnection();
  if (emailWorking) {
    console.log('  ✅ Email Service: Connected & Ready');
  } else {
    console.log('  ⚠️  Email Service: NOT CONFIGURED');
    console.log('     📝 Update email-service.js with your SMTP settings');
  }
  
  console.log('═══════════════════════════════════════════════════');
  console.log(`  🌐 Server is now listening on port ${PORT}`);
  console.log('═══════════════════════════════════════════════════\n');
});

server.on('error', (err) => {
  console.error('❌ Server Error:', err.message);
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Please close other applications using this port.`);
  }
  process.exit(1);
});
