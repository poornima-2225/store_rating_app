-- Create database
CREATE DATABASE IF NOT EXISTS store_rating_app;
USE store_rating_app;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  address VARCHAR(255),
  role ENUM('user', 'store_owner', 'admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Stores table
CREATE TABLE IF NOT EXISTS stores (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  email VARCHAR(100) UNIQUE,
  address VARCHAR(255),
  owner_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Ratings table
CREATE TABLE IF NOT EXISTS ratings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  store_id INT NOT NULL,
  rating INT CHECK (rating BETWEEN 1 AND 5),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_user_store (user_id, store_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE
);

-- Insert default admin user (password = 'Admin@123')
INSERT INTO users (name, email, password, role) 
VALUES (
  'Admin User',
  'admin@example.com',
  '$2a$10$8yBEl1W1LjvE6wK5sZVh/OyBtvpFxy4J3dX8QUlcgCNxU/6VX0mZ6', -- bcrypt hash of 'Admin@123'
  'admin'
);
INSERT INTO stores (name, email, address, owner_id) 
VALUES 
('SuperMart', 'supermart@example.com', '123 Main Street, City', 1),
('TechZone', 'techzone@example.com', '45 Silicon Avenue, City', 1),
('FreshFoods', 'freshfoods@example.com', '78 Market Road, City', 1);
INSERT INTO users (name, email, password, address, role) 
VALUES ('Store Owner', 'owner@example.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Owner Address', 'store_owner');
SELECT s.*, COALESCE(AVG(r.rating), 0) AS average_rating
FROM stores s
LEFT JOIN ratings r ON s.id = r.store_id
GROUP BY s.id;
