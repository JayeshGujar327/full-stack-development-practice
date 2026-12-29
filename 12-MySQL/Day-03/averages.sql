-- Challenge: Find only above-average attempts within each subject.
-- Run in a fresh MySQL 8 session with a database selected. The correlated subquery recalculates the relevant mean.
WITH attempts AS (
  SELECT 'Mira' AS student, 'Java' AS subject, 90 AS score
  UNION ALL SELECT 'Ari','Java',70
  UNION ALL SELECT 'Sam','SQL',60
  UNION ALL SELECT 'Dev','SQL',50
)
SELECT a.student, a.subject, a.score
FROM attempts AS a
WHERE a.score > (SELECT AVG(b.score) FROM attempts AS b WHERE b.subject = a.subject)
ORDER BY a.subject;
-- Mira and Sam
