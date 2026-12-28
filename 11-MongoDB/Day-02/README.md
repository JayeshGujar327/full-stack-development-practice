# Day 02 — MongoDB

## Exercise 1: Update and query

**Task:** Update a practice book by ID and find it afterward.

**Solution and logic:** Use upsert with $set, updateOne and findOne.

**Expected result:** Quantity: 3

## Exercise 2: Filter and sort

**Task:** Find affordable practice products ordered by ascending price.

**Solution and logic:** Use $lte, projection and sort, working on two deterministic records.

**Expected result:** Notebook before Pen set.

## Run locally

Use a local practice MongoDB instance and `mongosh --file update.js`, then `mongosh --file sort.js`. These scripts write only to their named practice database.

Try the exercises independently before reading the solution. Runtime verification is reported in the daily progress log.
