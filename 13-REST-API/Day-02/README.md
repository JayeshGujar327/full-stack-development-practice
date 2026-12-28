# Day 02 — REST API

## Exercise 1: GET and HTTP status

**Task:** Create a tiny local resource API returning 200 or 404.

**Solution and logic:** Match the URL path and return a JSON body with status code.

**Expected result:** GET /books/1 is 200; /books/9 is 404.

## Exercise 2: POST JSON validation

**Task:** Accept POST /echo and validate title; reject invalid payloads.

**Solution and logic:** Parse request JSON, return 201 for a valid title, 400 otherwise; enforce payload limit.

**Expected result:** Valid JSON creates a response; missing title returns 400.

## Run locally

Run `node get-api.js` and `node post-api.js` in separate terminals. GET `http://127.0.0.1:8081/books/1`; PowerShell: `Invoke-RestMethod -Method Post -Uri http://127.0.0.1:8082/echo -ContentType 'application/json' -Body '{"title":"Java"}'`.

Try the exercises independently before reading the solution. Runtime verification is reported in the daily progress log.
