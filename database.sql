CREATE DATABASE IF NOT EXISTS new_light_school
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE new_light_school;

CREATE TABLE IF NOT EXISTS portal_accounts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  phone VARCHAR(30),
  role ENUM('admin', 'teacher', 'parent', 'student') NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  student_name VARCHAR(120),
  class_name VARCHAR(30),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS admission_enquiries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  parent_name VARCHAR(120) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  student_name VARCHAR(120) NOT NULL,
  class_name VARCHAR(30) NOT NULL,
  date_of_birth DATE,
  email VARCHAR(150),
  status ENUM('new', 'contacted', 'admitted', 'closed') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  email VARCHAR(150),
  subject VARCHAR(80) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('new', 'read', 'replied', 'closed') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Demo portal accounts.
-- Password for both demo users is: ChangeMe123!
INSERT INTO portal_accounts
  (full_name, email, phone, role, password_hash, student_name, class_name)
VALUES
  ('Demo Parent', 'parent@example.com', '01300000000', 'parent', '$2a$10$qz9R2Nr4U9VdTH2VtDYyqu2SNfIWhPXWzrWcEsvjKAmjVgzfLhIdu', 'Demo Student', 'Class 5'),
  ('Demo Student', 'student@example.com', '01300000001', 'student', '$2a$10$qz9R2Nr4U9VdTH2VtDYyqu2SNfIWhPXWzrWcEsvjKAmjVgzfLhIdu', 'Demo Student', 'Class 5')
ON DUPLICATE KEY UPDATE email = email;

