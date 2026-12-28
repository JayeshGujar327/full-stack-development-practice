# MongoDB field projection

## Problem
Retrieve only selected fields from student documents.

## Solution logic
Use deterministic upserts in a dedicated practice collection and a projection excluding _id.

## Run
Run mongosh --file projection.js against a local MongoDB instance.

## Expected result
Two documents contain only name and course.

Try modifying the input and predict the result before running it. This is AI-generated study material, not evidence of independently completed learner work.
