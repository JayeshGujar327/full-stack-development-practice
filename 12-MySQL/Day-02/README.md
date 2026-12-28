# Day 02 — MySQL

## Exercise 1: Filter and order products

**Task:** Query products under a budget.

**Solution and logic:** Use WHERE and ORDER BY on a practice table; repeatable upserts set known data.

**Expected result:** Notebook followed by Pen.

## Exercise 2: Aggregate order totals

**Task:** Group sales rows by customer.

**Solution and logic:** SUM multiplies quantity by unit price per row and GROUP BY combines each customer.

**Expected result:** Asha: 250; Jay: 120.

## Run locally

Run `mysql -u root -p` in a local practice instance and use `source products.sql` and `source totals.sql` from the MySQL prompt. No production data is needed.

Try the exercises independently before reading the solution. Runtime verification is reported in the daily progress log.
