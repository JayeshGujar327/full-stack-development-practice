# Externalized configuration

## Problem
Read a configurable greeting prefix from application properties.

## Solution logic
Inject the property with @Value; configuration can change without editing Java code.

## Run
Run mvn spring-boot:run, then GET http://localhost:8080/greet.

## Expected result
JSON message: Welcome, learner.

Try modifying the input and predict the result before running it. This is AI-generated study material, not evidence of independently completed learner work.
