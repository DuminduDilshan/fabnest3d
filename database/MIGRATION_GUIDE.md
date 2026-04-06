# Database Migration & Deployment Guide
## FABNEST 3D - PostgreSQL Migration

---

## 📋 **Table of Contents**

1. [Overview](#overview)
2. [Prerequisites](#prerequisites)
3. [Local Setup](#local-setup)
4. [Migration Process](#migration-process)
5. [Production Deployment](#production-deployment)
6. [Cloud Hosting Options](#cloud-hosting-options)
7. [Environment Variables](#environment-variables)
8. [Troubleshooting](#troubleshooting)

---

## 📖 **Overview**

This guide walks you through migrating FABNEST 3D from JSON file storage (`database.json`) to PostgreSQL for production deployment.

**Why PostgreSQL?**
- ✅ **Scalable** - Handles thousands of users and orders
- ✅ **Reliable** - ACID compliance, data integrity
- ✅ **Secure** - Row-level security, encryption
- ✅ **Fast** - Indexed queries, connection pooling
- ✅ **Cloud-Ready** - Supported by all major cloud providers

---

## 🔧 **Prerequisites**

### Required Software:
- ✅ Node.js v18+ installed
- ✅ PostgreSQL 12+ installed
- ✅ npm packages: `pg` (will install)

### Required Files:
- ✅ `database/schema.sql` - Database schema
- ✅ `database/migrate.js` - Migration script
- ✅ `database/db-config.js` - Connection configuration
- ✅ `database.json` - Your current data

---

## 💻 **Local Setup (Development)**

### Step 1: Install PostgreSQL

**Windows:**
1. Download from: https://www.postgresql.org/download/windows/
2. Run installer (default settings are fine)
3. Remember the password you set for `postgres` user
4. Port: 5432 (default)

**Mac (Homebrew):**
```bash
brew install postgresql@14
brew services start postgresql@14
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

### Step 2: Create Database

Open PostgreSQL shell:

**Windows:**
```bash
psql -U postgres
```

**Mac/Linux:**
```bash
sudo -u postgres psql
```

Create database:
```sql
CREATE DATABASE fabnest3d_dev;
\c fabnest3d_dev
\q
```

### Step 3: Install Node.js Dependencies

```bash
npm install pg
```

### Step 4: Create Database Schema

Run the schema file:

**Windows:**
```bash
psql -U postgres -d fabnest3d_dev -f database/schema.sql
```

**Mac/Linux:**
```bash
sudo -u postgres psql -d fabnest3d_dev -f database/schema.sql
```

### Step 5: Configure Environment Variables

Create `.env` file in project root:

```env
# Database Configuration
DB_USER=postgres
DB_HOST=localhost
DB_NAME=fabnest3d_dev
DB_PASSWORD=your_postgres_password
DB_PORT=5432

# Application
NODE_ENV=development
PORT=3000
JWT_SECRET=fabnest3d_secret_key

# Email Configuration (from previous setup)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
```

### Step 6: Update package.json

Add dotenv dependency:
```bash
npm install dotenv
```

---

## 🚀 **Migration Process**

### Step 1: Backup Current Data

**IMPORTANT:** Always backup before migration!

```bash
# Create backup
cp database.json database.json.backup

# Verify backup
ls -lh database.json*
```

### Step 2: Run Migration Script

```bash
node database/migrate.js
```

**Expected Output:**
```
═══════════════════════════════════════════════════
  🚀 FABNEST 3D - Database Migration
  JSON → PostgreSQL
═══════════════════════════════════════════════════

✅ PostgreSQL connection successful
✅ JSON data loaded successfully

📋 Data Summary:
  Users: 5
  Orders: 12
  Pricing: 6
  Gallery: 0
  Marketplace: 0

📊 Migrating Users...
  ✅ Migrated: admin@fabnest3d.com
  ✅ Migrated: customer@example.com
  ...

✅ Users Migration Complete: 5 migrated, 0 skipped, 0 errors

═══════════════════════════════════════════════════
  ✅ MIGRATION COMPLETE!
═══════════════════════════════════════════════════
  Total Migrated: 23
  Total Skipped: 0
  Total Errors: 0
  Duration: 0.45s
═══════════════════════════════════════════════════

🎉 All records migrated successfully!
```

### Step 3: Verify Migration

Check data in PostgreSQL:

```bash
psql -U postgres -d fabnest3d_dev
```

```sql
-- Count records
SELECT COUNT(*) FROM users;
SELECT COUNT(*) FROM orders;
SELECT COUNT(*) FROM pricing;

-- View sample data
SELECT id, name, email, role FROM users LIMIT 5;
SELECT id, service_type, status, total_amount FROM orders LIMIT 5;

-- Check views
SELECT * FROM customer_statistics;
SELECT * FROM recent_orders LIMIT 10;
```

### Step 4: Update Server to Use PostgreSQL

Create `server-postgres.js` (or update existing):

```javascript
require('dotenv').config();
const express = require('express');
const db = require('./database/db-config');

const app = express();

// Test database on startup
app.listen(3000, async () => {
  const dbConnected = await db.testConnection();
  if (!dbConnected) {
    console.error('Failed to connect to database!');
    process.exit(1);
  }
  console.log('Server running on http://localhost:3000');
});

// Example: Get all users
app.get('/api/users', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM users');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});
```

---

## 🌐 **Production Deployment**

### Option 1: DigitalOcean (Recommended)

**Why DigitalOcean?**
- Simple setup
- Managed PostgreSQL
- Affordable ($12/month for database + $6/month for server)
- Great for Sri Lankan users

**Steps:**

1. **Create Account:** https://digitalocean.com
2. **Create Managed Database:**
   - Click "Create" → "Databases"
   - Choose PostgreSQL 14
   - Select region: Singapore (closest to Sri Lanka)
   - Plan: Basic ($12/month)
   - Name: fabnest3d-db

3. **Get Connection Details:**
   - Host: `db-postgresql-sgp1-xxxxx.ondigitalocean.com`
   - Port: `25060`
   - User: `doadmin`
   - Password: (shown once, save it!)
   - Database: `defaultdb`

4. **Create Your Database:**
   ```bash
   psql "postgresql://doadmin:password@host:25060/defaultdb?sslmode=require"
   ```
   ```sql
   CREATE DATABASE fabnest3d_production;
   \c fabnest3d_production
   \i database/schema.sql
   ```

5. **Update Environment Variables on Server:**
   ```env
   NODE_ENV=production
   DB_USER=doadmin
   DB_HOST=db-postgresql-sgp1-xxxxx.ondigitalocean.com
   DB_NAME=fabnest3d_production
   DB_PASSWORD=your_database_password
   DB_PORT=25060
   ```

6. **Run Migration:**
   ```bash
   node database/migrate.js
   ```

7. **Deploy Application:**
   - Create Droplet (server): Ubuntu 22.04, $6/month
   - Install Node.js, clone your code
   - Install dependencies: `npm install`
   - Start with PM2: `pm2 start server.js`

### Option 2: AWS RDS

**Steps:**

1. **Create RDS Instance:**
   - Service: RDS → PostgreSQL
   - Instance: db.t3.micro ($15/month)
   - Region: ap-southeast-1 (Singapore)

2. **Configure Security:**
   - Allow port 5432 from your app server
   - Create database: `fabnest3d_production`

3. **Get Endpoint:**
   - Example: `fabnest3d.xxxx.ap-southeast-1.rds.amazonaws.com:5432`

4. **Update .env:**
   ```env
   DB_HOST=fabnest3d.xxxx.ap-southeast-1.rds.amazonaws.com
   DB_PORT=5432
   DB_USER=postgres
   DB_PASSWORD=your_password
   DB_NAME=fabnest3d_production
   ```

### Option 3: Heroku (Easiest)

**Steps:**

1. **Install Heroku CLI:**
   ```bash
   npm install -g heroku
   ```

2. **Create App:**
   ```bash
   heroku create fabnest3d
   heroku addons:create heroku-postgresql:mini
   ```

3. **Get Database URL:**
   ```bash
   heroku config:get DATABASE_URL
   ```

4. **Deploy:**
   ```bash
   git push heroku main
   ```

---

## 🔐 **Environment Variables Reference**

### Complete .env for Production:

```env
# ═══════════════════════════════════════════
# FABNEST 3D - Production Configuration
# ═══════════════════════════════════════════

# Application
NODE_ENV=production
PORT=3000
BASE_URL=https://fabnest3d.com

# Security
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Database (PostgreSQL)
DB_USER=your_db_username
DB_HOST=your_db_host
DB_NAME=fabnest3d_production
DB_PASSWORD=your_secure_db_password
DB_PORT=5432

# Email (SMTP)
SMTP_HOST=smtp.fabnest3d.com
SMTP_PORT=587
SMTP_USER=noreply@fabnest3d.com
SMTP_PASSWORD=your_email_password

# Optional: Logging
LOG_QUERIES=false
LOG_LEVEL=info
```

---

## 🔍 **Troubleshooting**

### Issue: "Connection refused"
**Solution:**
```bash
# Check if PostgreSQL is running
sudo systemctl status postgresql

# Start PostgreSQL
sudo systemctl start postgresql
```

### Issue: "Authentication failed"
**Solution:**
```bash
# Reset postgres password
sudo -u postgres psql
ALTER USER postgres PASSWORD 'newpassword';
```

### Issue: "Database does not exist"
**Solution:**
```sql
-- Create database
CREATE DATABASE fabnest3d_dev;
```

### Issue: "Permission denied"
**Solution:**
```sql
-- Grant permissions
GRANT ALL PRIVILEGES ON DATABASE fabnest3d_dev TO your_user;
```

### Issue: "Migration shows errors"
**Solution:**
1. Check if schema.sql was run first
2. Verify database.json exists and is valid
3. Run migration with verbose mode
4. Check logs for specific errors

### Issue: "SSL connection required (production)"
**Solution:**
Update db-config.js:
```javascript
ssl: {
  rejectUnauthorized: false
}
```

---

## 📊 **Database Maintenance**

### Regular Cleanup (run weekly):

```sql
-- Clean expired tokens
SELECT cleanup_expired_tokens();

-- Vacuum database (optimize)
VACUUM ANALYZE;
```

### Backup Database:

**Local:**
```bash
pg_dump -U postgres fabnest3d_production > backup_$(date +%Y%m%d).sql
```

**Restore:**
```bash
psql -U postgres fabnest3d_production < backup_20251025.sql
```

**DigitalOcean:**
- Automatic daily backups included
- Manual: Database → Backups → Create Backup

---

## ✅ **Post-Migration Checklist**

- [ ] Database schema created successfully
- [ ] Migration completed without errors
- [ ] All data verified in PostgreSQL
- [ ] Environment variables configured
- [ ] Server connects to PostgreSQL
- [ ] All API endpoints working
- [ ] Email system working
- [ ] User registration/login working
- [ ] Orders can be created
- [ ] Admin panel accessible
- [ ] Backup system in place
- [ ] SSL configured for production
- [ ] Performance tested with load

---

## 🎉 **Success!**

Your FABNEST 3D application is now running on PostgreSQL and ready for production deployment!

**Next Steps:**
1. Deploy to cloud hosting (DigitalOcean recommended)
2. Configure domain (fabnest3d.com)
3. Set up SSL certificate (Let's Encrypt)
4. Configure email with domain
5. Test everything thoroughly
6. Launch! 🚀

---

**Need Help?**
- PostgreSQL Docs: https://www.postgresql.org/docs/
- DigitalOcean Tutorials: https://www.digitalocean.com/community/tutorials
- Node.js + PostgreSQL: https://node-postgres.com/

**Created:** October 2025  
**For:** FABNEST 3D Production Deployment
