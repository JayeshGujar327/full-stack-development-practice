# REST method handling

## Problem
Distinguish unknown resources from unsupported HTTP methods.

## Solution logic
Use 404 for unknown paths and 405 plus the Allow header for an existing path with an unsupported method.

## Run
Run node server.js then GET http://127.0.0.1:8092/status; try POST to the same path.

## Expected result
GET returns 200; POST returns 405 and Allow: GET.

Try modifying the input and predict the result before running it. This is AI-generated study material, not evidence of independently completed learner work.
