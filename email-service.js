const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

// Email Configuration
// IMPORTANT: Update these settings before deployment
const EMAIL_CONFIG = {
  // For Development: Using Gmail (you can use any email service)
  development: {
    service: 'gmail',
    auth: {
      user: 'fabnest3d@gmail.com', // Replace with your Gmail
      pass: 'nzbw ayfg uyuj aaix'      // Use App Password, not regular password
    }
  },
  
  // For Production: Using your domain email
  production: {
    host: 'smtp.fabnest3d.com',     // Your domain SMTP server
    port: 587,                       // or 465 for SSL
    secure: false,                   // true for 465, false for other ports
    auth: {
      user: 'noreply@fabnest3d.com', // Your domain email
      pass: process.env.SMTP_PASSWORD || 'your-smtp-password'
    }
  }
};

// Determine environment (development or production)
const isProduction = process.env.NODE_ENV === 'production';
const emailConfig = isProduction ? EMAIL_CONFIG.production : EMAIL_CONFIG.development;

// Create transporter
let transporter = null;

try {
  transporter = nodemailer.createTransport(emailConfig);
  console.log(`📧 Email configured for ${isProduction ? 'PRODUCTION' : 'DEVELOPMENT'} mode`);
} catch (error) {
  console.error('❌ Email configuration failed:', error.message);
}

// Email sender info
const FROM_EMAIL = isProduction 
  ? '"FABNEST 3D" <noreply@fabnest3d.com>'
  : '"FABNEST 3D (DEV)" <your-email@gmail.com>'; // Update with your Gmail

// Load email templates
function loadTemplate(templateName) {
  try {
    const templatePath = path.join(__dirname, 'email-templates', `${templateName}.html`);
    return fs.readFileSync(templatePath, 'utf8');
  } catch (error) {
    console.error(`Failed to load email template: ${templateName}`, error);
    return null;
  }
}

// Replace template variables
function replaceVariables(template, variables) {
  let result = template;
  for (const [key, value] of Object.entries(variables)) {
    const regex = new RegExp(`{{${key}}}`, 'g');
    result = result.replace(regex, value || '');
  }
  return result;
}

// Send Email Function
async function sendEmail({ to, subject, templateName, variables = {} }) {
  if (!transporter) {
    console.error('❌ Email transporter not configured. Email not sent.');
    return { success: false, error: 'Email service not configured' };
  }

  try {
    // Load template
    const template = loadTemplate(templateName);
    if (!template) {
      throw new Error(`Template ${templateName} not found`);
    }

    // Replace variables in template
    const htmlContent = replaceVariables(template, variables);

    // Send email
    const info = await transporter.sendMail({
      from: FROM_EMAIL,
      to: to,
      subject: subject,
      html: htmlContent
    });

    console.log(`✅ Email sent to ${to}: ${subject}`);
    console.log(`   Message ID: ${info.messageId}`);
    
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error(`❌ Failed to send email to ${to}:`, error.message);
    return { success: false, error: error.message };
  }
}

// Specific email functions

async function sendWelcomeEmail(customerEmail, customerName) {
  return await sendEmail({
    to: customerEmail,
    subject: '🎉 Welcome to FABNEST 3D - Your Account is Ready!',
    templateName: 'welcome-email',
    variables: {
      customerName: customerName
    }
  });
}

async function sendPasswordResetEmail(customerEmail, customerName, resetLink) {
  return await sendEmail({
    to: customerEmail,
    subject: '🔐 Reset Your FABNEST 3D Password',
    templateName: 'password-reset',
    variables: {
      customerName: customerName,
      resetLink: resetLink
    }
  });
}

async function sendOrderConfirmationEmail(customerEmail, orderDetails) {
  return await sendEmail({
    to: customerEmail,
    subject: `✅ Order Confirmation #${orderDetails.orderId} - FABNEST 3D`,
    templateName: 'order-confirmation',
    variables: {
      customerName: orderDetails.customerName,
      orderId: orderDetails.orderId,
      serviceType: orderDetails.serviceType,
      orderDate: orderDetails.orderDate,
      status: orderDetails.status || 'Pending',
      totalAmount: orderDetails.totalAmount || '0.00',
      notes: orderDetails.notes || ''
    }
  });
}

async function sendEmailVerification(customerEmail, customerName, verificationLink) {
  return await sendEmail({
    to: customerEmail,
    subject: '📧 Verify Your Email - FABNEST 3D',
    templateName: 'email-verification',
    variables: {
      customerName: customerName,
      verificationLink: verificationLink
    }
  });
}

// Test email connection
async function testEmailConnection() {
  if (!transporter) {
    console.log('❌ Email transporter not configured');
    return false;
  }

  try {
    await transporter.verify();
    console.log('✅ Email server connection successful');
    return true;
  } catch (error) {
    console.error('❌ Email server connection failed:', error.message);
    return false;
  }
}

module.exports = {
  sendEmail,
  sendWelcomeEmail,
  sendPasswordResetEmail,
  sendOrderConfirmationEmail,
  sendEmailVerification,
  testEmailConnection
};
