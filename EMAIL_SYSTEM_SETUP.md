# Email System Setup Guide - FABNEST 3D

## ✅ Implementation Complete

The email system is now fully integrated into FABNEST 3D! Emails are automatically sent for:
- 📧 Welcome emails (new user registration)
- 🔐 Password reset emails (forgot password)
- ✅ Order confirmation emails (new orders)

---

## 📁 Files Created

1. **email-service.js** - Email service module with NodeMailer
2. **email-templates/** - Email template folder
   - `welcome-email.html` - Welcome email template
   - `password-reset.html` - Password reset email template
   - `order-confirmation.html` - Order confirmation email template

---

## 🔧 Configuration Required

### Step 1: Choose Email Service

You have two options:

#### Option A: Gmail (Recommended for Development/Testing)
**Pros:** Free, easy to set up, reliable  
**Cons:** Daily sending limits (500 emails/day)

#### Option B: Your Domain Email (Recommended for Production)
**Pros:** Professional, unlimited sending, branded  
**Cons:** Requires domain email service (cPanel, AWS SES, etc.)

---

## 📧 Gmail Setup (Development)

### 1. Enable 2-Factor Authentication
1. Go to https://myaccount.google.com/security
2. Enable "2-Step Verification"

### 2. Create App Password
1. Go to https://myaccount.google.com/apppasswords
2. Select "Mail" and "Other (Custom name)"
3. Enter "FABNEST 3D Server"
4. Click "Generate"
5. **Copy the 16-character password**

### 3. Update email-service.js

Open `email-service.js` and update lines 7-12:

```javascript
development: {
  service: 'gmail',
  auth: {
    user: 'your-email@gmail.com',        // ← Replace with your Gmail
    pass: 'xxxx xxxx xxxx xxxx'          // ← Paste App Password here
  }
},
```

Also update line 29:

```javascript
const FROM_EMAIL = isProduction 
  ? '"FABNEST 3D" <noreply@fabnest3d.com>'
  : '"FABNEST 3D (DEV)" <your-email@gmail.com>'; // ← Replace with your Gmail
```

### 4. Test Email System

Restart your server:
```bash
node server.js
```

You should see:
```
✅ Email Service: Connected & Ready
```

---

## 🌐 Production Setup (Domain Email)

### Option 1: cPanel Email (Shared Hosting)

1. **Create Email Account:**
   - Login to cPanel
   - Go to "Email Accounts"
   - Create: `noreply@fabnest3d.com`
   - Set a strong password

2. **Get SMTP Settings:**
   - Usually: `smtp.fabnest3d.com` or `mail.fabnest3d.com`
   - Port: 587 (TLS) or 465 (SSL)
   - Check your hosting provider's documentation

3. **Update email-service.js:**

```javascript
production: {
  host: 'smtp.fabnest3d.com',           // Your SMTP server
  port: 587,                             // or 465 for SSL
  secure: false,                         // true for 465, false for 587
  auth: {
    user: 'noreply@fabnest3d.com',
    pass: 'your-email-password'          // Email password
  }
}
```

### Option 2: AWS SES (Scalable & Professional)

**Benefits:** Very reliable, 62,000 free emails/month, $0.10 per 1,000 after that

1. **Setup AWS SES:**
   - Go to https://console.aws.amazon.com/ses/
   - Verify your domain `fabnest3d.com`
   - Create SMTP credentials

2. **Update email-service.js:**

```javascript
production: {
  host: 'email-smtp.us-east-1.amazonaws.com', // Your AWS region
  port: 587,
  secure: false,
  auth: {
    user: 'YOUR-AWS-SMTP-USERNAME',           // From AWS SES
    pass: 'YOUR-AWS-SMTP-PASSWORD'            // From AWS SES
  }
}
```

### Option 3: SendGrid (Alternative)

**Benefits:** 100 free emails/day, great API, easy setup

1. **Sign up:** https://sendgrid.com/
2. **Create API Key:** Settings > API Keys
3. **Update email-service.js:**

```javascript
production: {
  host: 'smtp.sendgrid.net',
  port: 587,
  secure: false,
  auth: {
    user: 'apikey',                          // Literally "apikey"
    pass: 'YOUR-SENDGRID-API-KEY'            // Your API key
  }
}
```

---

## 🔒 Environment Variables (Security Best Practice)

Instead of hardcoding passwords, use environment variables:

### 1. Create `.env` file in project root:

```env
NODE_ENV=production
SMTP_HOST=smtp.fabnest3d.com
SMTP_PORT=587
SMTP_USER=noreply@fabnest3d.com
SMTP_PASSWORD=your-secure-password
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx
```

### 2. Install dotenv:

```bash
npm install dotenv
```

### 3. Update email-service.js (top of file):

```javascript
require('dotenv').config();

const EMAIL_CONFIG = {
  development: {
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD
    }
  },
  production: {
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT),
    secure: process.env.SMTP_PORT === '465',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD
    }
  }
};
```

### 4. Add `.env` to `.gitignore`:

```
.env
node_modules/
```

**Never commit passwords to Git!**

---

## 🧪 Testing Email System

### Test 1: Server Startup
```bash
node server.js
```

Look for:
```
✅ Email Service: Connected & Ready
```

If you see:
```
⚠️  Email Service: NOT CONFIGURED
```
Check your SMTP credentials.

### Test 2: Send Welcome Email

1. Open http://localhost:5500/login.html
2. Register a new account with **YOUR real email**
3. Check your inbox for welcome email
4. Check spam folder if not in inbox

### Test 3: Send Password Reset Email

1. Go to http://localhost:5500/forgot-password.html
2. Enter registered email
3. Check inbox for reset email
4. Click the reset link
5. Reset your password

### Test 4: Send Order Confirmation Email

1. Login to dashboard
2. Create a new order
3. Check inbox for order confirmation

---

## 📊 Email Tracking & Logs

### Console Output

When emails are sent, you'll see:

**Success:**
```
✅ Email sent to customer@example.com: Welcome to FABNEST 3D
   Message ID: <1234567890@gmail.com>
```

**Failure:**
```
❌ Failed to send email to customer@example.com: Connection timeout
```

### Server Startup Check

```
═══════════════════════════════════════════════════
  🚀 FABNEST 3D Server Started
═══════════════════════════════════════════════════
  📍 Server URL: http://localhost:3000
  💾 Database: database.json
  👤 Admin Login: admin@fabnest3d.com / admin123
───────────────────────────────────────────────────
  ✅ Email Service: Connected & Ready
═══════════════════════════════════════════════════
```

---

## 🎨 Email Templates

All templates use your brand colors:
- **Neon Cyan:** `#00FFFF`
- **Neon Magenta:** `#FF00FF`
- **Accent Blue:** `#00AEEF`
- **Dark Background:** `#0C0E12`

Templates are responsive and look great on:
- ✅ Gmail (Desktop & Mobile)
- ✅ Outlook
- ✅ Apple Mail
- ✅ Yahoo Mail
- ✅ Mobile devices

### Customizing Templates

Edit files in `email-templates/` folder:

**Variables available:**
- `{{customerName}}` - Customer's name
- `{{resetLink}}` - Password reset link
- `{{orderId}}` - Order number
- `{{serviceType}}` - Service type
- `{{orderDate}}` - Order date
- `{{status}}` - Order status
- `{{totalAmount}}` - Order total
- `{{notes}}` - Order notes

---

## 🚀 Deployment Checklist

Before launching to production:

- [ ] **Update email-service.js** with production SMTP settings
- [ ] **Set NODE_ENV=production** in your hosting environment
- [ ] **Use environment variables** for passwords (don't hardcode!)
- [ ] **Test all email types** (welcome, reset, order confirmation)
- [ ] **Verify domain email** is working
- [ ] **Check spam score** of emails (use mail-tester.com)
- [ ] **Add SPF/DKIM records** to your domain (prevents spam)
- [ ] **Update resetLink URLs** from localhost to fabnest3d.com
- [ ] **Set up email monitoring** (track delivery rates)
- [ ] **Create support@fabnest3d.com** for customer replies

---

## 🛠️ Common Issues & Solutions

### Issue: "Email Service: NOT CONFIGURED"
**Solution:** Check SMTP credentials in email-service.js

### Issue: "Connection timeout"
**Solutions:**
- Check internet connection
- Verify SMTP host/port
- Check firewall/antivirus blocking port 587/465
- Try different port (587 ↔ 465)

### Issue: "Invalid login credentials"
**Solutions:**
- Gmail: Use App Password (not regular password)
- Domain email: Verify password is correct
- Check username format (some require full email, some don't)

### Issue: "Emails go to spam"
**Solutions:**
- Use domain email (not Gmail) for production
- Add SPF record: `v=spf1 include:_spf.google.com ~all`
- Add DKIM signature (contact your hosting provider)
- Don't send too many emails at once
- Test emails at https://mail-tester.com/

### Issue: "Gmail daily limit exceeded (500 emails)"
**Solutions:**
- Upgrade to Google Workspace ($6/month)
- Switch to AWS SES or SendGrid
- Use domain email service

---

## 📈 Email Analytics (Future Enhancement)

Consider adding:
- Email open tracking
- Link click tracking
- Delivery rate monitoring
- Bounce handling
- Unsubscribe management

**Recommended services:**
- SendGrid (has built-in analytics)
- AWS SES + SNS (delivery notifications)
- Mailgun
- Postmark

---

## 🔐 Security Best Practices

✅ **Do:**
- Use App Passwords (Gmail)
- Store credentials in environment variables
- Use TLS/SSL encryption (port 587/465)
- Validate email addresses before sending
- Rate limit password reset emails (prevent abuse)

❌ **Don't:**
- Commit passwords to Git
- Use plain HTTP for reset links
- Send sensitive data in emails
- Allow unlimited email sends (prevent spam)

---

## 📚 API Reference

### sendWelcomeEmail(email, name)
Sends welcome email to new users.

```javascript
sendWelcomeEmail('customer@example.com', 'John Doe');
```

### sendPasswordResetEmail(email, name, resetLink)
Sends password reset email with link.

```javascript
sendPasswordResetEmail('customer@example.com', 'John Doe', 'https://fabnest3d.com/reset-password.html?token=...');
```

### sendOrderConfirmationEmail(email, orderDetails)
Sends order confirmation email.

```javascript
sendOrderConfirmationEmail('customer@example.com', {
  customerName: 'John Doe',
  orderId: 123,
  serviceType: '3D Printing',
  orderDate: 'January 15, 2025',
  status: 'Pending',
  totalAmount: '5000.00',
  notes: 'Rush order'
});
```

### testEmailConnection()
Tests SMTP connection at server startup.

```javascript
const isWorking = await testEmailConnection();
```

---

## 💡 Tips for Success

1. **Start with Gmail** for testing (easiest setup)
2. **Test thoroughly** before going live
3. **Monitor email deliverability** regularly
4. **Keep templates professional** and branded
5. **Respond quickly** to customer emails
6. **Set up auto-replies** for support emails
7. **Use analytics** to track email performance

---

## ✅ Status: READY FOR TESTING

Email system is fully implemented and ready to use!

**Next Steps:**
1. Configure SMTP settings in `email-service.js`
2. Restart server and verify connection
3. Test all email types
4. Deploy to production

---

**Created:** October 2025  
**For:** FABNEST 3D E-commerce Platform  
**Support:** Update this file with your specific SMTP settings

---

Need help? Contact the development team or refer to NodeMailer documentation: https://nodemailer.com/
