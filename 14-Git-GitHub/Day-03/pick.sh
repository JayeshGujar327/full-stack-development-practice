#!/usr/bin/env bash
# Challenge: Bring a single change to main without taking the draft feature.
# Run bash pick.sh with Git 2.28+. The selected commit touches only plan, so draft stays on topic.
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
echo unfinished > draft
git add draft
git commit -qm "Draft feature"
echo reviewed >> plan
git commit -qam "Mark plan reviewed"
fix=$(git rev-parse HEAD)
git switch -q main
git cherry-pick "$fix"
grep -qx reviewed plan
test ! -e draft
git log --oneline --all --graph
