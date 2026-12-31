-- Find missing titles after trimming
-- NULLIF maps empty text to NULL so one predicate catches both cases. Expect ids 1 and 2.
CREATE TEMPORARY TABLE d5_titles (id INT PRIMARY KEY, title VARCHAR(60));
INSERT INTO d5_titles VALUES (1, NULL), (2, '   '), (3, ' Java ');
SELECT id FROM d5_titles WHERE NULLIF(TRIM(title), '') IS NULL ORDER BY id;
DROP TABLE d5_titles;
