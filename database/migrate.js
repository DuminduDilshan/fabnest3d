/**
 * FABNEST 3D - Database Migration Script
 * Migrates data from database.json to PostgreSQL
 * 
 * Prerequisites:
 * 1. PostgreSQL installed and running
 * 2. Database created: fabnest3d_production
 * 3. Schema created: Run database/schema.sql first
 * 4. npm install pg installed
 * 
 * Usage:
 * node database/migrate.js
 */

const fs = require('fs');
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');

// ===============================================
// CONFIGURATION
// ===============================================

const CONFIG = {
  // PostgreSQL Connection
  database: {
    user: process.env.DB_USER || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'fabnest3d_production',
    password: process.env.DB_PASSWORD || 'your_password',
    port: process.env.DB_PORT || 5432,
  },
  
  // Source JSON file
  jsonFile: './database.json',
  
  // Options
  skipExisting: true, // Skip records that already exist
  verbose: true        // Show detailed logs
};

// ===============================================
// DATABASE CONNECTION
// ===============================================

const pool = new Pool(CONFIG.database);

// Test connection
async function testConnection() {
  try {
    const client = await pool.connect();
    console.log('✅ PostgreSQL connection successful');
    client.release();
    return true;
  } catch (error) {
    console.error('❌ PostgreSQL connection failed:', error.message);
    return false;
  }
}

// ===============================================
// LOAD JSON DATA
// ===============================================

function loadJSONData() {
  try {
    if (!fs.existsSync(CONFIG.jsonFile)) {
      console.error(`❌ File not found: ${CONFIG.jsonFile}`);
      return null;
    }
    
    const data = JSON.parse(fs.readFileSync(CONFIG.jsonFile, 'utf8'));
    console.log('✅ JSON data loaded successfully');
    return data;
  } catch (error) {
    console.error('❌ Failed to load JSON data:', error.message);
    return null;
  }
}

// ===============================================
// MIGRATION FUNCTIONS
// ===============================================

async function migrateUsers(users) {
  console.log('\n📊 Migrating Users...');
  let migrated = 0;
  let skipped = 0;
  let errors = 0;

  for (const user of users) {
    try {
      // Check if user already exists
      if (CONFIG.skipExisting) {
        const existing = await pool.query(
          'SELECT id FROM users WHERE email = $1',
          [user.email]
        );
        
        if (existing.rows.length > 0) {
          if (CONFIG.verbose) console.log(`  ⏭️  Skipped: ${user.email} (already exists)`);
          skipped++;
          continue;
        }
      }

      // Insert user
      await pool.query(
        `INSERT INTO users (
          id, name, email, phone, password, role,
          address, city, postal_code, country,
          email_verified, total_orders, total_spent, last_order_date,
          created_at, updated_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)`,
        [
          user.id,
          user.name,
          user.email,
          user.phone || null,
          user.password, // Already hashed in JSON
          user.role || 'customer',
          user.address || null,
          user.city || null,
          user.postalCode || null,
          user.country || 'Sri Lanka',
          user.emailVerified || false,
          user.totalOrders || 0,
          user.totalSpent || 0,
          user.lastOrderDate || null,
          user.created_at || new Date().toISOString(),
          user.updated_at || new Date().toISOString()
        ]
      );

      if (CONFIG.verbose) console.log(`  ✅ Migrated: ${user.email}`);
      migrated++;
    } catch (error) {
      console.error(`  ❌ Error migrating ${user.email}:`, error.message);
      errors++;
    }
  }

  console.log(`\n✅ Users Migration Complete: ${migrated} migrated, ${skipped} skipped, ${errors} errors`);
  return { migrated, skipped, errors };
}

async function migrateOrders(orders) {
  console.log('\n📦 Migrating Orders...');
  let migrated = 0;
  let skipped = 0;
  let errors = 0;

  for (const order of orders) {
    try {
      // Check if order already exists
      if (CONFIG.skipExisting) {
        const existing = await pool.query(
          'SELECT id FROM orders WHERE id = $1',
          [order.id]
        );
        
        if (existing.rows.length > 0) {
          if (CONFIG.verbose) console.log(`  ⏭️  Skipped: Order #${order.id} (already exists)`);
          skipped++;
          continue;
        }
      }

      // Insert order
      await pool.query(
        `INSERT INTO orders (
          id, user_id, service_type, file_url, notes,
          total_amount, status, created_at, updated_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
        [
          order.id,
          order.user_id,
          order.service_type,
          order.file_url || null,
          order.notes || null,
          order.total_amount || 0,
          order.status || 'pending',
          order.created_at || new Date().toISOString(),
          order.updated_at || new Date().toISOString()
        ]
      );

      if (CONFIG.verbose) console.log(`  ✅ Migrated: Order #${order.id}`);
      migrated++;
    } catch (error) {
      console.error(`  ❌ Error migrating Order #${order.id}:`, error.message);
      errors++;
    }
  }

  console.log(`\n✅ Orders Migration Complete: ${migrated} migrated, ${skipped} skipped, ${errors} errors`);
  return { migrated, skipped, errors };
}

async function migratePricing(pricing) {
  console.log('\n💰 Migrating Pricing...');
  let migrated = 0;
  let skipped = 0;
  let errors = 0;

  for (const item of pricing) {
    try {
      // Check if pricing already exists
      if (CONFIG.skipExisting) {
        const existing = await pool.query(
          'SELECT id FROM pricing WHERE id = $1',
          [item.id]
        );
        
        if (existing.rows.length > 0) {
          if (CONFIG.verbose) console.log(`  ⏭️  Skipped: ${item.service_name} (already exists)`);
          skipped++;
          continue;
        }
      }

      // Insert pricing
      await pool.query(
        `INSERT INTO pricing (
          id, service_name, description, base_price, unit, is_active,
          created_at, updated_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [
          item.id,
          item.service_name,
          item.description || null,
          item.base_price,
          item.unit || 'per item',
          item.is_active !== false,
          item.created_at || new Date().toISOString(),
          item.updated_at || new Date().toISOString()
        ]
      );

      if (CONFIG.verbose) console.log(`  ✅ Migrated: ${item.service_name}`);
      migrated++;
    } catch (error) {
      console.error(`  ❌ Error migrating ${item.service_name}:`, error.message);
      errors++;
    }
  }

  console.log(`\n✅ Pricing Migration Complete: ${migrated} migrated, ${skipped} skipped, ${errors} errors`);
  return { migrated, skipped, errors };
}

async function migrateGallery(gallery) {
  console.log('\n🖼️  Migrating Gallery...');
  let migrated = 0;
  let skipped = 0;
  let errors = 0;

  for (const item of gallery) {
    try {
      // Check if gallery item already exists
      if (CONFIG.skipExisting) {
        const existing = await pool.query(
          'SELECT id FROM gallery_items WHERE id = $1',
          [item.id]
        );
        
        if (existing.rows.length > 0) {
          if (CONFIG.verbose) console.log(`  ⏭️  Skipped: ${item.title} (already exists)`);
          skipped++;
          continue;
        }
      }

      // Insert gallery item
      await pool.query(
        `INSERT INTO gallery_items (
          id, title, description, image_url, category,
          featured, display_order, created_at, updated_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
        [
          item.id,
          item.title,
          item.description || null,
          item.image_url,
          item.category || null,
          item.featured || false,
          item.display_order || 0,
          item.created_at || new Date().toISOString(),
          item.updated_at || new Date().toISOString()
        ]
      );

      if (CONFIG.verbose) console.log(`  ✅ Migrated: ${item.title}`);
      migrated++;
    } catch (error) {
      console.error(`  ❌ Error migrating ${item.title}:`, error.message);
      errors++;
    }
  }

  console.log(`\n✅ Gallery Migration Complete: ${migrated} migrated, ${skipped} skipped, ${errors} errors`);
  return { migrated, skipped, errors };
}

async function migrateMarketplace(marketplace) {
  console.log('\n🛒 Migrating Marketplace...');
  let migrated = 0;
  let skipped = 0;
  let errors = 0;

  for (const item of marketplace) {
    try {
      // Check if marketplace item already exists
      if (CONFIG.skipExisting) {
        const existing = await pool.query(
          'SELECT id FROM marketplace_items WHERE id = $1',
          [item.id]
        );
        
        if (existing.rows.length > 0) {
          if (CONFIG.verbose) console.log(`  ⏭️  Skipped: ${item.name} (already exists)`);
          skipped++;
          continue;
        }
      }

      // Insert marketplace item
      await pool.query(
        `INSERT INTO marketplace_items (
          id, name, description, price, image_url, category,
          stock_quantity, is_available, created_at, updated_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
        [
          item.id,
          item.name,
          item.description || null,
          item.price,
          item.image_url || null,
          item.category || null,
          item.stock_quantity || 0,
          item.is_available !== false,
          item.created_at || new Date().toISOString(),
          item.updated_at || new Date().toISOString()
        ]
      );

      if (CONFIG.verbose) console.log(`  ✅ Migrated: ${item.name}`);
      migrated++;
    } catch (error) {
      console.error(`  ❌ Error migrating ${item.name}:`, error.message);
      errors++;
    }
  }

  console.log(`\n✅ Marketplace Migration Complete: ${migrated} migrated, ${skipped} skipped, ${errors} errors`);
  return { migrated, skipped, errors };
}

// ===============================================
// UPDATE SEQUENCES
// ===============================================

async function updateSequences() {
  console.log('\n🔄 Updating sequences...');
  
  const tables = ['users', 'orders', 'pricing', 'gallery_items', 'marketplace_items'];
  
  for (const table of tables) {
    try {
      await pool.query(`
        SELECT setval('${table}_id_seq', (SELECT MAX(id) FROM ${table}), true);
      `);
      console.log(`  ✅ Updated sequence for ${table}`);
    } catch (error) {
      console.error(`  ❌ Error updating sequence for ${table}:`, error.message);
    }
  }
}

// ===============================================
// MAIN MIGRATION FUNCTION
// ===============================================

async function runMigration() {
  console.log('\n═══════════════════════════════════════════════════');
  console.log('  🚀 FABNEST 3D - Database Migration');
  console.log('  JSON → PostgreSQL');
  console.log('═══════════════════════════════════════════════════\n');

  // Test connection
  const connected = await testConnection();
  if (!connected) {
    console.log('\n❌ Migration aborted: Cannot connect to database');
    console.log('Please check your database configuration and try again.\n');
    process.exit(1);
  }

  // Load JSON data
  const data = loadJSONData();
  if (!data) {
    console.log('\n❌ Migration aborted: Cannot load JSON data\n');
    process.exit(1);
  }

  console.log('\n📋 Data Summary:');
  console.log(`  Users: ${data.users?.length || 0}`);
  console.log(`  Orders: ${data.orders?.length || 0}`);
  console.log(`  Pricing: ${data.pricing?.length || 0}`);
  console.log(`  Gallery: ${data.gallery?.length || 0}`);
  console.log(`  Marketplace: ${data.marketplace?.length || 0}`);

  // Start migration
  const startTime = Date.now();
  const results = {};

  try {
    // Migrate in order (due to foreign keys)
    if (data.users?.length > 0) {
      results.users = await migrateUsers(data.users);
    }
    
    if (data.orders?.length > 0) {
      results.orders = await migrateOrders(data.orders);
    }
    
    if (data.pricing?.length > 0) {
      results.pricing = await migratePricing(data.pricing);
    }
    
    if (data.gallery?.length > 0) {
      results.gallery = await migrateGallery(data.gallery);
    }
    
    if (data.marketplace?.length > 0) {
      results.marketplace = await migrateMarketplace(data.marketplace);
    }

    // Update sequences
    await updateSequences();

    // Calculate totals
    const totalMigrated = Object.values(results).reduce((sum, r) => sum + (r.migrated || 0), 0);
    const totalSkipped = Object.values(results).reduce((sum, r) => sum + (r.skipped || 0), 0);
    const totalErrors = Object.values(results).reduce((sum, r) => sum + (r.errors || 0), 0);
    const duration = ((Date.now() - startTime) / 1000).toFixed(2);

    // Summary
    console.log('\n═══════════════════════════════════════════════════');
    console.log('  ✅ MIGRATION COMPLETE!');
    console.log('═══════════════════════════════════════════════════');
    console.log(`  Total Migrated: ${totalMigrated}`);
    console.log(`  Total Skipped: ${totalSkipped}`);
    console.log(`  Total Errors: ${totalErrors}`);
    console.log(`  Duration: ${duration}s`);
    console.log('═══════════════════════════════════════════════════\n');

    if (totalErrors > 0) {
      console.log('⚠️  Some records failed to migrate. Check the logs above.\n');
    } else {
      console.log('🎉 All records migrated successfully!\n');
    }

  } catch (error) {
    console.error('\n❌ Migration failed:', error);
  } finally {
    await pool.end();
    console.log('Database connection closed.\n');
  }
}

// ===============================================
// RUN MIGRATION
// ===============================================

runMigration().catch(console.error);
