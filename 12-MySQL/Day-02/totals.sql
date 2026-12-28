CREATE DATABASE IF NOT EXISTS fullstack_practice_day02;
USE fullstack_practice_day02;
CREATE TABLE IF NOT EXISTS practice_orders (id INT PRIMARY KEY, customer VARCHAR(50) NOT NULL, quantity INT NOT NULL, unit_price DECIMAL(10,2) NOT NULL);
INSERT INTO practice_orders VALUES (1,'Asha',2,100),(2,'Asha',1,50),(3,'Jay',3,40) ON DUPLICATE KEY UPDATE customer=VALUES(customer),quantity=VALUES(quantity),unit_price=VALUES(unit_price);
SELECT customer,SUM(quantity*unit_price) AS total FROM practice_orders WHERE id IN (1,2,3) GROUP BY customer ORDER BY customer;
