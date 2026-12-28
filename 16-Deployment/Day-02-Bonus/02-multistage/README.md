# Multi-stage Docker build

## Problem
Generate a static HTML page in one image stage and serve it with nginx in another.

## Solution logic
The Node build stage creates an artifact; only the generated output is copied to the lightweight server stage.

## Run
Run docker build -t bonus-multistage . then docker run --rm -p 127.0.0.1:8094:80 bonus-multistage.

## Expected result
Web server serves Generated learning page; Node runtime is not needed in the final stage.

Try modifying the input and predict the result before running it. This is AI-generated study material, not evidence of independently completed learner work.
