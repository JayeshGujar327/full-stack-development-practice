-- MySQL 8. Find the first attempt pushing each day over 60 minutes.
CREATE TEMPORARY TABLE d6_time (day_id INT, attempt INT, minutes_used INT);
INSERT INTO d6_time VALUES (1,1,40),(1,2,20),(1,3,5),(1,4,10),(2,1,50);

-- Partition to reset at midnight. The previous total excludes later breaches.
WITH running AS (
  SELECT day_id, attempt, minutes_used,
         SUM(minutes_used) OVER (PARTITION BY day_id ORDER BY attempt
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS total
  FROM d6_time
)
SELECT day_id, attempt, total FROM running
WHERE total > 60 AND total - minutes_used <= 60;
-- Expected: (1,3,65).
DROP TEMPORARY TABLE d6_time;
