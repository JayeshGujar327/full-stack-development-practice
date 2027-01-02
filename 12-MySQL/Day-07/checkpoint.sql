-- Run in a fresh practice session. Retain good work before a bad import.
CREATE TEMPORARY TABLE drafts(id INT PRIMARY KEY, title VARCHAR(40)) ENGINE=InnoDB;
START TRANSACTION;
INSERT INTO drafts VALUES (1, 'Java');
SAVEPOINT before_import;
INSERT INTO drafts VALUES (2, 'Wrong file');
ROLLBACK TO SAVEPOINT before_import;
INSERT INTO drafts VALUES (3, 'REST');
COMMIT;
SELECT id FROM drafts ORDER BY id; -- 1, 3
DROP TEMPORARY TABLE drafts;
