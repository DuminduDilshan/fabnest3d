/**
 * PostgreSQL Database Connection Module
 * For production deployment of FABNEST 3D
 * 
 * Usage:
 * const db = require('./database/db-config');
 * const result = await db.query('SELECT * FROM users WHERE id = $1', [userId]);
 */

const { Pool } = require('pg');

// ===============================================
// DATABASE CONFIGURATION
// ===============================================

const dbConfig = {
  // Development Configuration
  development: {
    user: process.env.DB_USER || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'fabnest3d_dev',
    password: process.env.DB_PASSWORD || 'postgres',
    port: process.env.DB_PORT || 5432,
    max: 20, // Maximum number of clients in pool
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
  },

  // Production Configuration
  production: {
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME || 'fabnest3d_production',
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT || 5432,
    ssl: {
      rejectUnauthorized: false // For cloud databases (DigitalOcean, AWS RDS, etc.)
    },
    max: 50,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
  }
};

// Select configuration based on environment
const isProduction = process.env.NODE_ENV === 'production';
const config = isProduction ? dbConfig.production : dbConfig.development;

// Create connection pool
const pool = new Pool(config);

// Log connection status
pool.on('connect', () => {
  console.log(`🔗 PostgreSQL connected (${isProduction ? 'PRODUCTION' : 'DEVELOPMENT'})`);
});

pool.on('error', (err) => {
  console.error('❌ PostgreSQL pool error:', err);
});

// ===============================================
// HELPER FUNCTIONS
// ===============================================

/**
 * Execute a SQL query
 * @param {string} text - SQL query
 * @param {array} params - Query parameters
 * @returns {Promise} Query result
 */
async function query(text, params) {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    
    if (process.env.LOG_QUERIES === 'true') {
      console.log('Executed query:', { text, duration, rows: res.rowCount });
    }
    
    return res;
  } catch (error) {
    console.error('Query error:', { text, error: error.message });
    throw error;
  }
}

/**
 * Get a client from the pool for transactions
 * @returns {Promise} Pool client
 */
async function getClient() {
  const client = await pool.connect();
  const originalQuery = client.query;
  const originalRelease = client.release;

  // Set a timeout of 5 seconds
  const timeout = setTimeout(() => {
    console.error('A client has been checked out for more than 5 seconds!');
  }, 5000);

  // Monkey patch to track query execution
  client.query = (...args) => {
    return originalQuery.apply(client, args);
  };

  // Monkey patch release to clear timeout
  client.release = () => {
    clearTimeout(timeout);
    client.query = originalQuery;
    client.release = originalRelease;
    return originalRelease.apply(client);
  };

  return client;
}

/**
 * Test database connection
 * @returns {Promise<boolean>} Connection status
 */
async function testConnection() {
  try {
    const result = await query('SELECT NOW() as current_time');
    console.log('✅ Database connection successful');
    console.log(`   Server time: ${result.rows[0].current_time}`);
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    return false;
  }
}

/**
 * Close all database connections
 */
async function closePool() {
  try {
    await pool.end();
    console.log('Database pool closed');
  } catch (error) {
    console.error('Error closing database pool:', error);
  }
}

// ===============================================
// COMMON QUERIES (Examples)
// ===============================================

const queries = {
  // Users
  getUserByEmail: (email) => 
    query('SELECT * FROM users WHERE email = $1', [email]),
  
  getUserById: (id) => 
    query('SELECT * FROM users WHERE id = $1', [id]),
  
  createUser: (userData) => 
    query(
      `INSERT INTO users (name, email, phone, password, role, address, city, postal_code, country)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
      [
        userData.name,
        userData.email,
        userData.phone,
        userData.password,
        userData.role || 'customer',
        userData.address,
        userData.city,
        userData.postalCode,
        userData.country || 'Sri Lanka'
      ]
    ),
  
  updateUserVerification: (email, verified) =>
    query('UPDATE users SET email_verified = $1, updated_at = NOW() WHERE email = $2', [verified, email]),

  // Orders
  getOrdersByUserId: (userId) =>
    query('SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC', [userId]),
  
  getAllOrders: () =>
    query('SELECT * FROM orders ORDER BY created_at DESC'),
  
  createOrder: (orderData) =>
    query(
      `INSERT INTO orders (user_id, service_type, file_url, notes, total_amount, status)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [
        orderData.user_id,
        orderData.service_type,
        orderData.file_url,
        orderData.notes,
        orderData.total_amount || 0,
        orderData.status || 'pending'
      ]
    ),
  
  updateOrderStatus: (orderId, status) =>
    query('UPDATE orders SET status = $1, updated_at = NOW() WHERE id = $2', [status, orderId]),

  // Password Resets
  createPasswordReset: (email, token, expiresAt) =>
    query(
      `INSERT INTO password_resets (email, token, expires_at)
       VALUES ($1, $2, $3) RETURNING *`,
      [email, token, expiresAt]
    ),
  
  getPasswordReset: (token) =>
    query('SELECT * FROM password_resets WHERE token = $1 AND used = FALSE AND expires_at > NOW()', [token]),
  
  markPasswordResetUsed: (token) =>
    query('UPDATE password_resets SET used = TRUE WHERE token = $1', [token]),

  // Email Verifications
  createEmailVerification: (email, token, expiresAt) =>
    query(
      `INSERT INTO email_verifications (email, token, expires_at)
       VALUES ($1, $2, $3) RETURNING *`,
      [email, token, expiresAt]
    ),
  
  getEmailVerification: (token) =>
    query('SELECT * FROM email_verifications WHERE token = $1 AND verified = FALSE AND expires_at > NOW()', [token]),
  
  markEmailVerified: (token) =>
    query('UPDATE email_verifications SET verified = TRUE WHERE token = $1', [token]),
};

// ===============================================
// EXPORTS
// ===============================================

module.exports = {
  pool,
  query,
  getClient,
  testConnection,
  closePool,
  queries,
  isProduction
};
