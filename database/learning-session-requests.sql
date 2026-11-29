-- EYEPEK Learning session requests workflow
CREATE TABLE IF NOT EXISTS learning_session_requests (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  student_id BIGINT UNSIGNED NOT NULL,
  tutor_id BIGINT UNSIGNED NULL,
  subject VARCHAR(160) NOT NULL,
  message TEXT NULL,
  preferred_start DATETIME NOT NULL,
  duration_minutes SMALLINT UNSIGNED NOT NULL DEFAULT 60,
  status ENUM('requested','assigned','scheduled','live','completed','cancelled','rejected') NOT NULL DEFAULT 'requested',
  classroom_url VARCHAR(500) NULL,
  admin_note VARCHAR(1000) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_session_req_student(student_id),
  KEY idx_session_req_tutor(tutor_id),
  KEY idx_session_req_status(status),
  CONSTRAINT fk_session_req_student FOREIGN KEY(student_id) REFERENCES learning_users(id),
  CONSTRAINT fk_session_req_tutor FOREIGN KEY(tutor_id) REFERENCES learning_users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
