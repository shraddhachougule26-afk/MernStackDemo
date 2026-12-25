CREATE DATABASE Projectt;
USE projectt;

CREATE TABLE courses(course_id INT PRIMARY KEY,course_name VARCHAR(150),description TEXT,start_date DATE,end_date DATE,total_planned_hours decimal(8,2),status ENUM('ACTIVE','INACTIVE'));
CREATE TABLE modules(module_id INT PRIMARY KEY,course_id INT,description TEXT,planned_hours DECIMAL(8,2),module_name VARCHAR(150),status ENUM('ACTIVE','INACTIVE'),FOREIGN KEY (course_id) REFERENCES courses (course_id));
CREATE TABLE schedules(schedule_id INT PRIMARY KEY,course_id INT,module_id INT,staff_id INT,topic VARCHAR(255),schedule_date DATE,start_time TIME,end_time TIME,session_type ENUM('ONLINE','OFFLINE'),created_by INT,created_at TIMESTAMP,status ENUM('PENDING','COMPLETED','CANCELLED'),FOREIGN KEY (course_id) REFERENCES courses (course_id),FOREIGN KEY (module_id) REFERENCES modules (module_id),FOREIGN KEY (staff_id) REFERENCES users(user_id),FOREIGN KEY (created_by) REFERENCES users(user_id)); 
CREATE TABLE users(user_id INT PRIMARY KEY,name VARCHAR(100),email VARCHAR(100) UNIQUE,password VARCHAR(255),phone VARCHAR(15),designation VARCHAR(100),role ENUM('ADMIN','STAFF'),status ENUM('ACTIVE','INACTIVE'));
CREATE TABLE teaching_logs(log_id INT PRIMARY KEY,schedule_id INT,staff_id INT,topics_covered TEXT,actual_start_time TIME,actual_end_time TIME,hours_completed decimal(5,2),
remarks TEXT,status ENUM('PENDING','APPROVED','REJECTED'),reviewed_by INT,reviewed_at TIMESTAMP,rejection_reason TEXT,
submitted_at TIMESTAMP,updated_at TIMESTAMP,FOREIGN KEY (schedule_id) REFERENCES schedules(schedule_id),
FOREIGN KEY (staff_id) REFERENCES users(user_id),FOREIGN KEY (reviewed_by) REFERENCES users(user_id));

DESC courses;
DESC modules;
DESC schedules;
DESC users;
DESC teaching_logs;

SELECT * FROM courses;
SELECT * FROM modules;
SELECT * FROM schedules;
SELECT * FROM users;
SELECT * FROM teaching_logs;



