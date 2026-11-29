-- EYEPEK Learning registration profile details migration
-- Run once in the selected EYEPEK Learning MySQL database after learning-schema.sql.
ALTER TABLE learning_users
  ADD COLUMN profile_details JSON NULL;
