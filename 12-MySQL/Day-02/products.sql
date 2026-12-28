CREATE DATABASE IF NOT EXISTS fullstack_practice_day02;
USE fullstack_practice_day02;
CREATE TABLE IF NOT EXISTS practice_products (id INT PRIMARY KEY, name VARCHAR(50) NOT NULL, price DECIMAL(10,2) NOT NULL);
INSERT INTO practice_products VALUES (1,'Notebook',40),(2,'Pen',60),(3,'Bag',250) ON DUPLICATE KEY UPDATE name=VALUES(name),price=VALUES(price);
SELECT name,price FROM practice_products WHERE id IN (1,2,3) AND price <= 100 ORDER BY price;
