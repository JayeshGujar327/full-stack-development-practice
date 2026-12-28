CREATE DATABASE IF NOT EXISTS fullstack_bonus_20261228;
USE fullstack_bonus_20261228;
CREATE TABLE IF NOT EXISTS grouped_products(id INT PRIMARY KEY, category VARCHAR(40) NOT NULL);
INSERT INTO grouped_products VALUES(1,'books'),(2,'books'),(3,'stationery') ON DUPLICATE KEY UPDATE category=VALUES(category);
SELECT category,COUNT(*) AS products FROM grouped_products WHERE id IN(1,2,3) GROUP BY category HAVING COUNT(*)>=2 ORDER BY category;
