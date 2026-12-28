# Resolve multiple beans with Qualifier

## Problem
Inject one of two implementations of an interface.

## Solution logic
Give @Bean methods distinct names and specify @Qualifier in the consumer factory method.

## Run
Run mvn compile exec:java -Dexec.mainClass=practice.QualifierDemo.

## Expected result
Email selected.

Try modifying the input and predict the result before running it. This is AI-generated study material, not evidence of independently completed learner work.
