-- Quiz Application Database Structure
CREATE DATABASE IF NOT EXISTS QuizAppDB;
USE QuizAppDB;

-- 1. Users Table: To store player information
CREATE TABLE IF NOT EXISTS Users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    total_score INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Categories Table: Python, DSA, Web Tech
CREATE TABLE IF NOT EXISTS Categories (
    category_id INT AUTO_INCREMENT PRIMARY KEY,
    category_name VARCHAR(50) NOT NULL
);

-- 3. Questions Table: Linked to Categories
CREATE TABLE IF NOT EXISTS Questions (
    question_id INT AUTO_INCREMENT PRIMARY KEY,
    category_id INT,
    question_text TEXT NOT NULL,
    option_a VARCHAR(255) NOT NULL,
    option_b VARCHAR(255) NOT NULL,
    option_c VARCHAR(255) NOT NULL,
    option_d VARCHAR(255) NOT NULL,
    correct_option CHAR(1) NOT NULL,
    FOREIGN KEY (category_id) REFERENCES Categories(category_id)
);

-- 4. Initial Data Insertion
INSERT INTO Categories (category_name) VALUES ('Python'), ('DSA'), ('Web Tech');

-- Sample Question for Python
INSERT INTO Questions (category_id, question_text, option_a, option_b, option_c, option_d, correct_option)
VALUES (1, 'Which keyword is used to create a function in Python?', 'func', 'define', 'def', 'function', 'C');

-- Sample Question for DSA
INSERT INTO Questions (category_id, question_text, option_a, option_b, option_c, option_d, correct_option)
VALUES (2, 'Which data structure follows LIFO?', 'Queue', 'Stack', 'Array', 'Linked List', 'B');