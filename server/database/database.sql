DROP DATABASE IF EXISTS weightloss;

CREATE DATABASE IF NOT EXISTS weightloss;

USE weightloss;

-- Users
CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Workouts
CREATE TABLE workouts (
    workout_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    workout_name VARCHAR(100) NOT NULL,
    duration INT NOT NULL,
    workout_date DATE NOT NULL,
    description TEXT,

    FOREIGN KEY (user_id) REFERENCES users(user_id)
        ON DELETE CASCADE
);

-- Weight Entries
CREATE TABLE weight_entries (
    entry_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    weight DECIMAL(5,2) NOT NULL,
    entry_date DATE NOT NULL,

    FOREIGN KEY (user_id) REFERENCES users(user_id)
        ON DELETE CASCADE,

    UNIQUE (user_id, entry_date)
);

-- Endpoint Usage
CREATE TABLE IF NOT EXISTS endpoint_usage (
    usage_id INT AUTO_INCREMENT PRIMARY KEY,
    endpoint VARCHAR(255) NOT NULL,
    method VARCHAR(10) NOT NULL,
    status_code INT NOT NULL,
    response_time_ms FLOAT NOT NULL,
    request_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data
-- admin pass: admin123
INSERT INTO users (username, email, password_hash, role) VALUES
('admin', 'admin@example.com', '$argon2id$v=19$m=65536,t=3,p=4$BbLLjDTKOhwk44MFYQ+NfA$SrZzaBGbgqb4K6pkTbEofvghYfwUUlxfLBv7zLR4t4w', 'admin');

