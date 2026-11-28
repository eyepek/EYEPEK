-- Run once in the EYEPEK MySQL database (the same database used by EYEPEK Learning).
CREATE TABLE IF NOT EXISTS website_enquiries (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  service VARCHAR(160) NULL,
  course VARCHAR(160) NULL,
  message TEXT NULL,
  source VARCHAR(60) NOT NULL DEFAULT 'website',
  status VARCHAR(30) NOT NULL DEFAULT 'new',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_website_enquiries_status_created (status, created_at),
  INDEX idx_website_enquiries_phone (phone)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
