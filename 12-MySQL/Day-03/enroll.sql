-- Challenge: Prevent duplicate enrollments and invalid completion percentages.
-- Run in a selected MySQL 8.0.16+ database. The composite key allows the same user in another course.
CREATE TEMPORARY TABLE enrollment (
  student_id INT NOT NULL,
  course_id INT NOT NULL,
  progress INT NOT NULL CHECK (progress BETWEEN 0 AND 100),
  PRIMARY KEY (student_id, course_id)
);
INSERT INTO enrollment VALUES (1,10,0), (1,11,45);
-- Try separately before DROP. Expect a duplicate key, then a CHECK violation.
-- INSERT INTO enrollment VALUES (1,10,30);
-- INSERT INTO enrollment VALUES (2,11,101);
SELECT * FROM enrollment ORDER BY course_id;
DROP TEMPORARY TABLE enrollment;
