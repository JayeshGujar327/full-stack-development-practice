# Day 02 — TypeScript

## Exercise 1: Typed status

**Task:** Use a union type to restrict allowed status values.

**Solution and logic:** A switch converts each allowed status to user-friendly text.

**Expected result:** Task: In progress

## Exercise 2: Generic first element

**Task:** Return the first element of a typed array safely.

**Solution and logic:** Generics preserve the item type; an empty array returns undefined.

**Expected result:** Java and undefined.

## Run locally

With TypeScript installed locally, run `tsc --strict --noEmit status.ts first.ts`, then `tsc --strict status.ts first.ts` and `node status.js`, `node first.js`.

Try the exercises independently before reading the solution. Runtime verification is reported in the daily progress log.
