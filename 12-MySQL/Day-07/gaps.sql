-- LAG compares adjacent stored revisions without generating all numbers.
CREATE TEMPORARY TABLE edits(note INT, rev INT, PRIMARY KEY(note, rev));
INSERT INTO edits VALUES (1,1),(1,4),(2,1),(2,2);
WITH history AS (
  SELECT note, rev, LAG(rev) OVER (PARTITION BY note ORDER BY rev) AS prior_rev
  FROM edits
)
SELECT note, prior_rev + 1 AS first_missing, rev - 1 AS last_missing
FROM history WHERE rev > prior_rev + 1; -- note 1 lacks 2 through 3
DROP TEMPORARY TABLE edits;
