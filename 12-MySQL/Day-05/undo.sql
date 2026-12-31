-- Roll back a single edit
-- A savepoint protects the first edit. Expect 75 after undoing the second change.
CREATE TEMPORARY TABLE d5_marks (id INT PRIMARY KEY, score INT);
BEGIN;
INSERT INTO d5_marks VALUES (1, 75);
SAVEPOINT accepted;
UPDATE d5_marks SET score = 0 WHERE id = 1;
ROLLBACK TO SAVEPOINT accepted;
COMMIT;
SELECT score FROM d5_marks WHERE id = 1;
DROP TABLE d5_marks;
