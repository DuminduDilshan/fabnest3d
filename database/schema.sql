-- ===============================================
-- FABNEST 3D - PostgreSQL Database Schema
-- ===============================================
-- Created: October 2025
-- For: Production deployment on cloud hosting
-- Database: fabnest3d_production
-- ===============================================

-- Drop tables if they exist (for clean install)
DROP TABLE IF EXISTS email_verifications CASCADE;
DROP TABLE IF EXISTS password_resets CASCADE;
DROP TABLE IF EXISTS marketplace_items CASCADE;
DROP TABLE IF EXISTS gallery_items CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS pricing CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- ===============================================
-- USERS Table
-- ===============================================
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(50),
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
    
    -- Address Information
    address TEXT,
    city VARCHAR(100),
    postal_code VARCHAR(20),
    country VARCHAR(100) DEFAULT 'Sri Lanka',
    
    -- Email Verification
    email_verified BOOLEAN DEFAULT FALSE,
    
    -- Customer Statistics
    total_orders INTEGER DEFAULT 0,
    total_spent DECIMAL(10, 2) DEFAULT 0.00,
    last_order_date TIMESTAMP,
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Indexes
    CONSTRAINT email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$')
);

-- Create index on email for faster lookups
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_email_verified ON users(email_verified);

-- ===============================================
-- ORDERS Table
-- ===============================================
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- Order Details
    service_type VARCHAR(100) NOT NULL,
    file_url TEXT,
    notes TEXT,
    
    -- Financial
    total_amount DECIMAL(10, 2) DEFAULT 0.00,
    
    -- Status
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'cancelled', 'on-hold')),
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for orders
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);

-- ===============================================
-- PRICING Table
-- ===============================================
CREATE TABLE pricing (
    id SERIAL PRIMARY KEY,
    service_name VARCHAR(255) NOT NULL,
    description TEXT,
    base_price DECIMAL(10, 2) NOT NULL,
    
    -- Pricing Details
    unit VARCHAR(50) DEFAULT 'per item',
    is_active BOOLEAN DEFAULT TRUE,
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ===============================================
-- GALLERY Table
-- ===============================================
CREATE TABLE gallery_items (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    image_url TEXT NOT NULL,
    category VARCHAR(100),
    
    -- Display Settings
    featured BOOLEAN DEFAULT FALSE,
    display_order INTEGER DEFAULT 0,
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index on category and featured
CREATE INDEX idx_gallery_category ON gallery_items(category);
CREATE INDEX idx_gallery_featured ON gallery_items(featured);

-- ===============================================
-- MARKETPLACE Table
-- ===============================================
CREATE TABLE marketplace_items (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    image_url TEXT,
    
    -- Product Details
    category VARCHAR(100),
    stock_quantity INTEGER DEFAULT 0,
    is_available BOOLEAN DEFAULT TRUE,
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for marketplace
CREATE INDEX idx_marketplace_category ON marketplace_items(category);
CREATE INDEX idx_marketplace_available ON marketplace_items(is_available);

-- ===============================================
-- PASSWORD RESETS Table
-- ===============================================
CREATE TABLE password_resets (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    token TEXT NOT NULL UNIQUE,
    
    -- Expiry Management
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NOT NULL,
    used BOOLEAN DEFAULT FALSE,
    
    -- Foreign key (soft reference, no constraint to allow deleted users)
    CONSTRAINT fk_password_reset_email FOREIGN KEY (email) 
        REFERENCES users(email) ON DELETE CASCADE
);

-- Create indexes for password resets
CREATE INDEX idx_password_resets_email ON password_resets(email);
CREATE INDEX idx_password_resets_token ON password_resets(token);
CREATE INDEX idx_password_resets_expires_at ON password_resets(expires_at);

-- ===============================================
-- EMAIL VERIFICATIONS Table
-- ===============================================
CREATE TABLE email_verifications (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    token TEXT NOT NULL UNIQUE,
    
    -- Expiry Management
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NOT NULL,
    verified BOOLEAN DEFAULT FALSE,
    
    -- Foreign key
    CONSTRAINT fk_email_verification_email FOREIGN KEY (email) 
        REFERENCES users(email) ON DELETE CASCADE
);

-- Create indexes for email verifications
CREATE INDEX idx_email_verifications_email ON email_verifications(email);
CREATE INDEX idx_email_verifications_token ON email_verifications(token);
CREATE INDEX idx_email_verifications_expires_at ON email_verifications(expires_at);

-- ===============================================
-- TRIGGERS - Auto-update updated_at timestamp
-- ===============================================

-- Function to update updated_at column
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply trigger to all tables with updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_pricing_updated_at BEFORE UPDATE ON pricing
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_gallery_updated_at BEFORE UPDATE ON gallery_items
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_marketplace_updated_at BEFORE UPDATE ON marketplace_items
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ===============================================
-- INITIAL DATA - Admin User
-- ===============================================
-- Password: admin123 (hashed with bcrypt, cost factor 10)
INSERT INTO users (name, email, phone, password, role, email_verified, created_at, updated_at) 
VALUES (
    'Admin User',
    'admin@fabnest3d.com',
    '+94123456789',
    '$2a$10$YourHashedPasswordHere', -- Replace with actual bcrypt hash
    'admin',
    TRUE,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
);

-- ===============================================
-- SAMPLE PRICING DATA
-- ===============================================
INSERT INTO pricing (service_name, description, base_price, unit, is_active) VALUES
('3D Printing - PLA', 'Standard PLA material printing', 500.00, 'per 100g', TRUE),
('3D Printing - ABS', 'High-strength ABS material printing', 650.00, 'per 100g', TRUE),
('3D Printing - PETG', 'Durable PETG material printing', 700.00, 'per 100g', TRUE),
('3D Design - Basic', 'Basic 3D modeling and design', 2500.00, 'per hour', TRUE),
('3D Design - Advanced', 'Complex 3D modeling and CAD design', 5000.00, 'per hour', TRUE),
('Consultation', 'Technical consultation and project planning', 1500.00, 'per hour', TRUE);

-- ===============================================
-- DATABASE INFORMATION
-- ===============================================

COMMENT ON TABLE users IS 'User accounts (customers and admins)';
COMMENT ON TABLE orders IS 'Customer orders for 3D printing services';
COMMENT ON TABLE pricing IS 'Service pricing information';
COMMENT ON TABLE gallery_items IS 'Gallery showcase items';
COMMENT ON TABLE marketplace_items IS 'Marketplace product listings';
COMMENT ON TABLE password_resets IS 'Password reset tokens and tracking';
COMMENT ON TABLE email_verifications IS 'Email verification tokens and status';

-- ===============================================
-- VIEWS - Useful queries
-- ===============================================

-- Active customers with order statistics
CREATE VIEW customer_statistics AS
SELECT 
    u.id,
    u.name,
    u.email,
    u.email_verified,
    u.total_orders,
    u.total_spent,
    u.last_order_date,
    COUNT(o.id) as actual_order_count,
    SUM(o.total_amount) as actual_total_spent,
    MAX(o.created_at) as last_actual_order_date
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
WHERE u.role = 'customer'
GROUP BY u.id, u.name, u.email, u.email_verified, u.total_orders, u.total_spent, u.last_order_date;

-- Recent orders with user details
CREATE VIEW recent_orders AS
SELECT 
    o.id as order_id,
    o.service_type,
    o.total_amount,
    o.status,
    o.created_at as order_date,
    u.id as user_id,
    u.name as customer_name,
    u.email as customer_email,
    u.phone as customer_phone
FROM orders o
JOIN users u ON o.user_id = u.id
ORDER BY o.created_at DESC;

-- ===============================================
-- GRANTS - Set permissions (adjust as needed)
-- ===============================================

-- Create application user (for Node.js connection)
-- CREATE USER fabnest3d_app WITH PASSWORD 'your_secure_password';

-- Grant permissions to application user
-- GRANT CONNECT ON DATABASE fabnest3d_production TO fabnest3d_app;
-- GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO fabnest3d_app;
-- GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO fabnest3d_app;

-- ===============================================
-- CLEANUP - Remove expired tokens (run periodically)
-- ===============================================

-- Function to clean expired tokens
CREATE OR REPLACE FUNCTION cleanup_expired_tokens()
RETURNS void AS $$
BEGIN
    DELETE FROM password_resets WHERE expires_at < CURRENT_TIMESTAMP;
    DELETE FROM email_verifications WHERE expires_at < CURRENT_TIMESTAMP AND verified = FALSE;
END;
$$ LANGUAGE plpgsql;

-- To run cleanup manually:
-- SELECT cleanup_expired_tokens();

-- To schedule automatic cleanup (requires pg_cron extension):
-- SELECT cron.schedule('cleanup-tokens', '0 2 * * *', 'SELECT cleanup_expired_tokens()');

-- ===============================================
-- END OF SCHEMA
-- ===============================================

-- Show all tables
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;
