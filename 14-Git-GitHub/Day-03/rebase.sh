#!/usr/bin/env bash
# Challenge: Replay a local lesson commit on top of an independent upstream edit.
# Run bash rebase.sh with Git 2.28+. Verify the new parent and both files in a disposable repository.
set -euo pipefail
lab=$(mktemp -d)
trap 'rm -rf "$lab"' EXIT
cd "$lab"
git init -q -b main
git config user.name "Local practice"
git config user.email "practice@example.invalid"
git config commit.gpgsign false
echo start > plan
git add plan
git commit -qm "Start plan"
git switch -qc topic
echo Java > lesson
git add lesson
git commit -qm "Add Java lesson"
old=$(git rev-parse HEAD)
git switch -q main
echo next >> plan
git commit -qam "Extend plan"
git switch -q topic
git rebase main
test "$(git rev-parse HEAD^)" = "$(git rev-parse main)"
test "$old" != "$(git rev-parse HEAD)"
grep -qx next plan
grep -qx Java lesson
git log --oneline --graph
