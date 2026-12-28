# REST query string search

## Problem
Filter a list returned by GET /courses based on q.

## Solution logic
Parse URLSearchParams, normalize case and return JSON; unknown paths return 404.

## Run
Run node server.js then GET http://127.0.0.1:8091/courses?q=java.

## Expected result
JSON list contains Java and JavaScript.

Try modifying the input and predict the result before running it. This is AI-generated study material, not evidence of independently completed learner work.
