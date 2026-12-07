-- New database name avoids interfering with your earlier finance_db.
CREATE DATABASE IF NOT EXISTS finance_marketing_db CHARACTER SET utf8mb4;
USE finance_marketing_db;

CREATE TABLE IF NOT EXISTS transactions (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  description VARCHAR(120) NOT NULL,
  amount DECIMAL(12,2) NOT NULL CHECK (amount > 0),
  type ENUM('Income','Expense') NOT NULL,
  date DATE NOT NULL
);

CREATE TABLE IF NOT EXISTS invoices (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  customer VARCHAR(100) NOT NULL,
  amount DECIMAL(12,2) NOT NULL CHECK (amount > 0),
  status ENUM('Pending','Paid') NOT NULL DEFAULT 'Pending'
);

-- Sample records from the supplied HTML. Re-running does not overwrite existing IDs.
INSERT IGNORE INTO transactions (id,description,amount,type,date) VALUES
(1,'Client Payment',45000,'Income','2026-11-23'),
(2,'Office Rent',18000,'Expense','2026-11-22'),
(3,'Software Subscription',3500,'Expense','2026-11-21');
INSERT IGNORE INTO invoices (id,customer,amount,status) VALUES
(1,'Client A',25000,'Pending'),
(2,'Client B',12000,'Paid');

-- Settings: expense categories from the supplied HTML.
CREATE TABLE IF NOT EXISTS categories (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(60) NOT NULL UNIQUE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT IGNORE INTO categories (name) VALUES
('Office Rent'), ('Software'), ('Other');
