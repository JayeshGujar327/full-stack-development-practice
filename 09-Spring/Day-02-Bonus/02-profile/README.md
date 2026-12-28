# Profile-specific beans

## Problem
Select the active implementation for a development or default environment.

## Solution logic
Use @Profile to register alternative beans based on active profile before refreshing the context.

## Run
Run mvn compile exec:java -Dexec.mainClass=practice.ProfileDemo.

## Expected result
development and default.

Try modifying the input and predict the result before running it. This is AI-generated study material, not evidence of independently completed learner work.
