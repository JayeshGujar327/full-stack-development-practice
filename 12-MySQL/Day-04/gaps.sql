-- MySQL 8. Expect only B. NOT EXISTS avoids the NULL trap of NOT IN.
WITH students AS (SELECT 'A' AS student UNION ALL SELECT 'B'),
uploads AS (SELECT 'A' AS author UNION ALL SELECT NULL)
SELECT student FROM students s
WHERE NOT EXISTS (SELECT 1 FROM uploads u WHERE u.author = s.student);
