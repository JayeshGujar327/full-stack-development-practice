CREATE DATABASE IF NOT EXISTS fullstack_bonus_20261228;
USE fullstack_bonus_20261228;
CREATE TABLE IF NOT EXISTS join_courses(id INT PRIMARY KEY, name VARCHAR(40) NOT NULL);
CREATE TABLE IF NOT EXISTS join_students(id INT PRIMARY KEY, name VARCHAR(40) NOT NULL, course_id INT);
INSERT INTO join_courses VALUES(1,'Java'),(2,'React') ON DUPLICATE KEY UPDATE name=VALUES(name);
INSERT INTO join_students VALUES(1,'Jay',1),(2,'Asha',2),(3,'No course',NULL) ON DUPLICATE KEY UPDATE name=VALUES(name),course_id=VALUES(course_id);
SELECT s.name AS student,c.name AS course FROM join_students s INNER JOIN join_courses c ON s.course_id=c.id WHERE s.id IN(1,2,3) ORDER BY s.id;
