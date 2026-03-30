CREATE DATABASE IF NOT EXISTS feedback_db;
USE feedback_db;

CREATE TABLE feedbacks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  message TEXT
);