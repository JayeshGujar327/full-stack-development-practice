# Test asynchronous outcomes

## Problem
Test a Promise-based parser with successful and rejected inputs.

## Solution logic
Await successful result; use assert.rejects for invalid JSON so both async paths are tested.

## Run
Run node --test parser.test.cjs.

## Expected result
Two tests pass.

Try modifying the input and predict the result before running it. This is AI-generated study material, not evidence of independently completed learner work.
