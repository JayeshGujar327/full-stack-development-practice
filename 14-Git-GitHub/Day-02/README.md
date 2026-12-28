# Day 02 — Git GitHub

## Exercise 1: Inspect changes safely

**Task:** Create a throwaway repository and see unstaged versus staged differences.

**Solution and logic:** git diff shows unstaged work; git diff --cached shows staged changes.

**Expected result:** Both commands show the expected difference at their respective stages.

## Exercise 2: Merge a feature branch

**Task:** Practice merging a feature via no-fast-forward in a temporary repo.

**Solution and logic:** Create commits in isolated repo, merge on main, review graph.

**Expected result:** Graph includes a feature merge.

## Run locally

Run `./diff.ps1` and `./merge.ps1` in PowerShell with Git installed. Each script creates an isolated temporary repository; nothing is pushed to GitHub.

Try the exercises independently before reading the solution. Runtime verification is reported in the daily progress log.
