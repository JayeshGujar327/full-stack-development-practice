# Read-only static site bind mount

## Problem
Serve a local HTML file in nginx without baking it into an image.

## Solution logic
Use a Compose bind mount with read_only to mount only the project site directory; map a loopback port.

## Run
Run docker compose up -d, visit http://127.0.0.1:8093, then docker compose down.

## Expected result
The page reads Full-stack deployment practice.

Try modifying the input and predict the result before running it. This is AI-generated study material, not evidence of independently completed learner work.
