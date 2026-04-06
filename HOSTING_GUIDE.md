# 🚀 FABNEST 3D - Domain Hosting Guide

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Hosting Options](#hosting-options)
3. [Recommended Setup (VPS)](#recommended-setup-vps)
4. [Alternative Options](#alternative-options)
5. [Domain Configuration](#domain-configuration)
6. [Production Checklist](#production-checklist)

---

## Prerequisites

✅ **What You Need:**
- Your domain name (e.g., `fabnest3d.com`)
- Hosting service account
- SSL certificate (usually free with hosting)
- Node.js installed on server (v14+ recommended)
- Your project files

---

## Hosting Options

### 🌟 Option 1: VPS Hosting (RECOMMENDED)
**Best for:** Full control, scalability, professional setup
**Providers:** DigitalOcean, Linode, Vultr, AWS EC2
**Cost:** $5-10/month
**Pros:** Full control, scalable, professional
**Cons:** Requires server management

### 🔷 Option 2: Platform as a Service (PaaS)
**Best for:** Easy deployment, zero server management
**Providers:** Heroku, Railway, Render, Vercel (frontend), Fly.io
**Cost:** Free tier available, $5-10/month for production
**Pros:** Easy, automatic SSL, managed
**Cons:** Less control

### 🏢 Option 3: Shared Hosting with Node.js
**Best for:** Budget-friendly
**Providers:** Hostinger, A2 Hosting, InMotion
**Cost:** $3-8/month
**Pros:** Cheap, includes cPanel
**Cons:** Limited resources, shared environment

---

## Recommended Setup (VPS)

### Step-by-Step Guide using DigitalOcean/Vultr/Linode

### 1️⃣ **Server Setup**

#### A. Create a Droplet/VPS
```bash
# Choose:
- OS: Ubuntu 22.04 LTS
- Plan: $5-10/month (1GB RAM minimum)
- Datacenter: Closest to your users
```

#### B. Initial Server Configuration
```bash
# SSH into your server
ssh root@your_server_ip

# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18.x
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installation
node -v  # Should show v18.x.x
npm -v   # Should show 9.x.x

# Install PM2 (Process Manager)
sudo npm install -g pm2

# Install Nginx (Web Server)
sudo apt install -y nginx

# Install Certbot (For SSL)
sudo apt install -y certbot python3-certbot-nginx
```

---

### 2️⃣ **Upload Your Project**

#### Option A: Using Git (Recommended)
```bash
# On your server
cd /var/www
sudo mkdir fabnest3d
sudo chown -R $USER:$USER fabnest3d
cd fabnest3d

# Clone or upload your project
# If using Git:
git clone https://github.com/yourusername/fabnest3d.git .

# Or manually upload files using FileZilla/WinSCP
```

#### Option B: Using WinSCP/FileZilla
1. Download WinSCP: https://winscp.net/
2. Connect to your server:
   - Protocol: SFTP
   - Host: your_server_ip
   - Username: root
   - Password: your_server_password
3. Upload all files to `/var/www/fabnest3d/`

---

### 3️⃣ **Configure Environment**

```bash
# Navigate to project
cd /var/www/fabnest3d

# Create production .env file
nano .env
```

**Add this content (replace with your actual values):**
```env
# Server Configuration
NODE_ENV=production
PORT=3000

# JWT Secret (MUST CHANGE THIS!)
JWT_SECRET=your_super_secure_random_string_here_change_this

# Google OAuth
GOOGLE_CLIENT_ID=841211248285-2avds0vk5ufapi16ogpk203q5qu5vf2n.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_actual_google_client_secret

# Email Configuration (Gmail)
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your_app_specific_password
EMAIL_FROM=FABNEST 3D <noreply@fabnest3d.com>

# Database (if using PostgreSQL later)
# DATABASE_URL=postgresql://user:password@localhost:5432/fabnest3d
```

**Save:** Press `Ctrl+X`, then `Y`, then `Enter`

```bash
# Install dependencies
npm install --production

# Test the server
node server.js
# Should see: Server running on port 3000
# Press Ctrl+C to stop
```

---

### 4️⃣ **Setup PM2 (Keep Server Running)**

```bash
# Start server with PM2
pm2 start server.js --name "fabnest3d"

# Configure PM2 to start on boot
pm2 startup
pm2 save

# Useful PM2 commands:
pm2 status          # Check status
pm2 logs fabnest3d  # View logs
pm2 restart fabnest3d  # Restart app
pm2 stop fabnest3d  # Stop app
```

---

### 5️⃣ **Configure Nginx (Reverse Proxy)**

```bash
# Create Nginx configuration
sudo nano /etc/nginx/sites-available/fabnest3d
```

**Add this configuration:**
```nginx
server {
    listen 80;
    server_name fabnest3d.com www.fabnest3d.com;

    # Client max body size (for file uploads)
    client_max_body_size 50M;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

**Save and enable:**
```bash
# Enable the site
sudo ln -s /etc/nginx/sites-available/fabnest3d /etc/nginx/sites-enabled/

# Remove default site
sudo rm /etc/nginx/sites-enabled/default

# Test configuration
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
```

---

### 6️⃣ **Point Domain to Server**

#### A. Get Your Server IP
```bash
# On your server
curl ifconfig.me
# Note this IP address
```

#### B. Update DNS Records
**Go to your domain registrar (GoDaddy, Namecheap, etc.):**

Add these DNS records:
```
Type    Name    Value               TTL
A       @       your_server_ip      3600
A       www     your_server_ip      3600
```

**Wait 5-60 minutes for DNS propagation**

---

### 7️⃣ **Setup SSL Certificate (HTTPS)**

```bash
# Install SSL certificate (automatic with Certbot)
sudo certbot --nginx -d fabnest3d.com -d www.fabnest3d.com

# Follow the prompts:
# - Enter your email
# - Agree to terms
# - Choose to redirect HTTP to HTTPS (recommended)

# Test auto-renewal
sudo certbot renew --dry-run
```

**Your site is now live at `https://fabnest3d.com` 🎉**

---

## Alternative Options

### 🔷 **Option: Deploy to Heroku**

```bash
# Install Heroku CLI
# https://devcenter.heroku.com/articles/heroku-cli

# Login
heroku login

# Create app
heroku create fabnest3d

# Set environment variables
heroku config:set JWT_SECRET=your_secret_here
heroku config:set GOOGLE_CLIENT_ID=your_client_id
heroku config:set EMAIL_USER=your_email

# Create Procfile
echo "web: node server.js" > Procfile

# Update server.js PORT
# Change: const PORT = 3000;
# To: const PORT = process.env.PORT || 3000;

# Deploy
git init
git add .
git commit -m "Initial commit"
git push heroku main

# Add custom domain
heroku domains:add fabnest3d.com
# Follow instructions to update DNS
```

---

### 🔷 **Option: Deploy to Railway.app**

1. Go to https://railway.app/
2. Click "Start a New Project"
3. Connect your GitHub repository or upload files
4. Railway will auto-detect Node.js
5. Add environment variables in Settings
6. Click "Deploy"
7. Add custom domain in Settings → Domains

**Pros:** Easiest deployment, free tier available

---

### 🔷 **Option: Deploy to Render.com**

1. Go to https://render.com/
2. Click "New +" → "Web Service"
3. Connect GitHub or upload files
4. Settings:
   - Build Command: `npm install`
   - Start Command: `node server.js`
5. Add environment variables
6. Click "Create Web Service"
7. Add custom domain in Settings

---

## Domain Configuration

### If using Cloudflare (Recommended for free SSL & CDN)

1. **Add site to Cloudflare:**
   - Go to https://cloudflare.com
   - Add your domain
   - Update nameservers at your registrar

2. **DNS Settings:**
```
Type    Name    Content             Proxy Status
A       @       your_server_ip      Proxied (Orange)
A       www     your_server_ip      Proxied (Orange)
```

3. **SSL/TLS Settings:**
   - SSL/TLS → Overview → Full (strict)
   - Edge Certificates → Always Use HTTPS: ON

---

## Production Checklist

### ⚙️ **Before Going Live:**

- [ ] Change `JWT_SECRET` to strong random string
- [ ] Update Google OAuth authorized origins:
  ```
  https://fabnest3d.com
  https://www.fabnest3d.com
  ```
- [ ] Update Google OAuth redirect URIs:
  ```
  https://fabnest3d.com/auth/google/callback
  https://www.fabnest3d.com/auth/google/callback
  ```
- [ ] Setup email with app-specific password
- [ ] Test all features on production domain
- [ ] Enable HTTPS (SSL)
- [ ] Setup backup for `database.json`
- [ ] Monitor server logs: `pm2 logs`

### 🔒 **Security Updates:**

```bash
# Install helmet for security headers
cd /var/www/fabnest3d
npm install helmet

# Update server.js (add after other requires):
# const helmet = require('helmet');
# app.use(helmet());
```

### 📊 **Monitoring:**

```bash
# Install monitoring
pm2 install pm2-logrotate

# Check server resources
pm2 monit
```

---

## 🆘 Common Issues & Solutions

### Issue: "Cannot GET /"
**Solution:** Make sure Nginx is configured and running
```bash
sudo systemctl status nginx
sudo nginx -t
sudo systemctl restart nginx
```

### Issue: "502 Bad Gateway"
**Solution:** Check if Node.js server is running
```bash
pm2 status
pm2 restart fabnest3d
pm2 logs fabnest3d
```

### Issue: Domain not resolving
**Solution:** Check DNS propagation
- Visit: https://dnschecker.org/
- Enter your domain
- Wait 5-60 minutes

### Issue: SSL certificate error
**Solution:** Re-run certbot
```bash
sudo certbot --nginx -d fabnest3d.com -d www.fabnest3d.com --force-renewal
```

---

## 📞 Need Help?

### Recommended Hosting Providers:

1. **DigitalOcean** - https://digitalocean.com
   - $5/month VPS
   - Great documentation
   
2. **Railway.app** - https://railway.app
   - Easiest deployment
   - Free tier available

3. **Render.com** - https://render.com
   - Free tier
   - Auto SSL

### Useful Resources:
- PM2 Documentation: https://pm2.keymetrics.io/
- Nginx Configuration: https://nginx.org/en/docs/
- Let's Encrypt SSL: https://letsencrypt.org/

---

**🎉 Once deployed, your site will be live at:**
- `https://fabnest3d.com`
- `https://www.fabnest3d.com`

**Admin access:** `https://fabnest3d.com/admin.html`

**Good luck with your deployment! 🚀**
