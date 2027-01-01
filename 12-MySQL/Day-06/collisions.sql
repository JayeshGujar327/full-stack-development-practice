-- MySQL 8. Find overlaps, counting each pair once and allowing adjacency.
CREATE TEMPORARY TABLE d6_slots (id INT PRIMARY KEY, room CHAR(1), start_min INT, finish_min INT);
INSERT INTO d6_slots VALUES (1,'A',10,20),(2,'A',15,20),(3,'A',20,30),(4,'B',12,18);

-- Smaller ID first prevents mirrored pairs. Strict comparisons allow touching.
SELECT a.id AS first_id, b.id AS second_id
FROM d6_slots a JOIN d6_slots b
  ON a.room = b.room AND a.id < b.id
 AND a.start_min < b.finish_min AND b.start_min < a.finish_min;
-- Expected: (1,2) only.
DROP TEMPORARY TABLE d6_slots;
