# MongoDB aggregate totals

## Problem
Group inventory by category and sum quantities.

## Solution logic
Use a pipeline with $match, $group, $sum and $sort on isolated practice data.

## Run
Run mongosh --file totals.js against a local MongoDB instance.

## Expected result
books total 5, stationery total 4.

Try modifying the input and predict the result before running it. This is AI-generated study material, not evidence of independently completed learner work.
