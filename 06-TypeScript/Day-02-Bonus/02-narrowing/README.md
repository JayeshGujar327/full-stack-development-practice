# Type narrowing

## Problem
Convert a number or string score to a readable label safely.

## Solution logic
typeof narrows the union inside each branch so number-specific methods are safe.

## Run
Run npx tsc --strict --noEmit score.ts; execute with Node 24+ using node score.ts or compile with tsc.

## Expected result
Score: 8.5; Pending.

Try modifying the input and predict the result before running it. This is AI-generated study material, not evidence of independently completed learner work.
