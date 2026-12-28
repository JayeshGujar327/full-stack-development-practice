# Day 02 — Spring Boot

## Exercise 1: Path variable endpoint

**Task:** Return a greeting based on a URL path variable.

**Solution and logic:** Spring binds the named path variable to the method argument; record serializes as JSON.

**Expected result:** GET /hello/Jayesh -> {"message":"Hello Jayesh"}

## Exercise 2: Query parameter endpoint

**Task:** Accept optional page and size inputs and validate bounds.

**Solution and logic:** Use RequestParam defaults and return 400 for invalid page/size.

**Expected result:** GET /courses?page=2&size=5 -> page 2, size 5

## Run locally

Run `mvn spring-boot:run`, then open `http://localhost:8080/hello/Jayesh` and `http://localhost:8080/courses?page=2&size=5`. Test invalid `size=0` (HTTP 400).

Try the exercises independently before reading the solution. Runtime verification is reported in the daily progress log.
