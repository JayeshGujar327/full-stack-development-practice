# Interface and optional field

## Problem
Format a profile that may or may not have a website.

## Solution logic
TypeScript interfaces define required fields; use nullish fallback for an optional property.

## Run
Run npx tsc --strict --noEmit profile.ts; execute with Node 24+ using node profile.ts or compile with tsc.

## Expected result
Jayesh: no website; Asha: example.test.

Try modifying the input and predict the result before running it. This is AI-generated study material, not evidence of independently completed learner work.
