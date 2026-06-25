-- Create Database
CREATE DATABASE IF NOT EXISTS employee_management;
USE employee_management;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(100) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'manager', 'user') DEFAULT 'user',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_username (username)
);

-- Employees Table
CREATE TABLE IF NOT EXISTS employees (
  id INT PRIMARY KEY AUTO_INCREMENT,
  firstName VARCHAR(100) NOT NULL,
  lastName VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  phone VARCHAR(20) NOT NULL,
  department VARCHAR(100) NOT NULL,
  position VARCHAR(100) NOT NULL,
  salary DECIMAL(10, 2),
  joinDate DATE NOT NULL,
  status ENUM('Active', 'Inactive', 'On Leave') DEFAULT 'Active',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_department (department),
  INDEX idx_status (status),
  INDEX idx_firstName (firstName),
  INDEX idx_lastName (lastName)
);

-- Insert Demo Admin User
INSERT INTO users (username, email, password, role) VALUES 
('admin', 'admin@test.com', '$2a$10$YjAb9vl6g5r5v3K3K3K3KuX3K3K3K3K3K3K3K3K3K3K3K3K3K3K3K', 'admin');
-- Password: password123

-- Insert Sample Employees
INSERT INTO employees (firstName, lastName, email, phone, department, position, salary, joinDate, status) VALUES 
('John', 'Smith', 'john.smith@example.com', '9876543210', 'IT', 'Senior Developer', 85000, '2022-01-15', 'Active'),
('Sarah', 'Johnson', 'sarah.johnson@example.com', '9876543211', 'HR', 'HR Manager', 65000, '2021-06-20', 'Active'),
('Mike', 'Williams', 'mike.williams@example.com', '9876543212', 'Finance', 'Financial Analyst', 70000, '2022-03-10', 'Active'),
('Emily', 'Brown', 'emily.brown@example.com', '9876543213', 'Marketing', 'Marketing Manager', 75000, '2021-11-05', 'On Leave'),
('David', 'Lee', 'david.lee@example.com', '9876543214', 'IT', 'QA Engineer', 60000, '2022-05-18', 'Active'),
('Lisa', 'Taylor', 'lisa.taylor@example.com', '9876543215', 'Sales', 'Sales Executive', 55000, '2022-08-22', 'Active'),
('Robert', 'Anderson', 'robert.anderson@example.com', '9876543216', 'Operations', 'Operations Lead', 72000, '2021-09-12', 'Active'),
('Jessica', 'Martinez', 'jessica.martinez@example.com', '9876543217', 'Finance', 'Accountant', 58000, '2022-02-28', 'Active');
