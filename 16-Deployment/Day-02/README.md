# Day 02 — Deployment

## Exercise 1: Docker environment configuration

**Task:** Build a Node HTTP container with runtime PORT.

**Solution and logic:** Read PORT from environment; bind to all interfaces inside container; map host port.

**Expected result:** GET /health returns {"status":"UP"} on port 8083.

## Exercise 2: Compose health check

**Task:** Run the same service through Docker Compose with a HTTP healthcheck.

**Solution and logic:** Healthcheck requests the service internally; compose maps host port 8084.

**Expected result:** Service becomes healthy and endpoint responds.

## Run locally

Exercise 1: `docker build -t fs-practice-day2 .` then `docker run --rm -p 127.0.0.1:8083:3000 -e PORT=3000 fs-practice-day2`. Exercise 2: `docker compose up --build -d`; `docker compose ps`; test `http://localhost:8084/health`, then `docker compose down`.

Try the exercises independently before reading the solution. Runtime verification is reported in the daily progress log.
