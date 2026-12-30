-- MySQL 8. Tied leaders share rank 1. The next distinct score receives rank 2.
WITH scores AS (
  SELECT 'Java' AS topic, 'A' AS student, 90 AS marks
  UNION ALL SELECT 'Java','B',90
  UNION ALL SELECT 'Java','C',82
  UNION ALL SELECT 'SQL','C',75
)
SELECT topic, student, marks,
       DENSE_RANK() OVER (PARTITION BY topic ORDER BY marks DESC) AS place
FROM scores ORDER BY topic, place, student;
