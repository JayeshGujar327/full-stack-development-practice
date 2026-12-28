# RestControllerAdvice exception mapping

## Problem
Return a structured 404 when a product ID is unknown.

## Solution logic
Throw a custom exception and translate it to a JSON response with @ExceptionHandler.

## Run
Run mvn spring-boot:run. GET http://localhost:8080/items/1 and /items/8.

## Expected result
ID 1 returns 200; ID 8 returns 404 with an error message.

Try modifying the input and predict the result before running it. This is AI-generated study material, not evidence of independently completed learner work.
