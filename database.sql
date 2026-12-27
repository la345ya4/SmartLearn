CREATE DATABASE smartlearn;

USE smartlearn;

CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    course_name VARCHAR(100) NOT NULL,
    description TEXT
);

CREATE TABLE enrollments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT,
    course_id INT,
    UNIQUE(student_id, course_id),
    FOREIGN KEY (student_id) REFERENCES students(id),
    FOREIGN KEY (course_id) REFERENCES courses(id)
);

CREATE TABLE materials (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150),
    content TEXT,
    course_id INT,
    FOREIGN KEY (course_id) REFERENCES courses(id)
);

CREATE TABLE quiz_scores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT,
    score INT,
    total INT,
    FOREIGN KEY (student_id) REFERENCES students(id)
);

INSERT INTO courses (course_name, description) VALUES
('HTML', 'Learn webpage structure'),
('CSS', 'Learn webpage styling'),
('JavaScript', 'Learn programming'),
('Python', 'Learn Python basics');

INSERT INTO materials (title, content, course_id) VALUES
('HTML Basics', 'HTML creates webpage structure.', 1),
('CSS Basics', 'CSS styles webpages.', 2),
('JavaScript Basics', 'JavaScript adds interactivity.', 3),
('Python Basics', 'Python is a programming language.', 4);