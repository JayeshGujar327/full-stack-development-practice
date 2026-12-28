#!/usr/bin/env bash
set -euo pipefail
dir=$(mktemp -d)
printf 'Temporary repository: %s\n' "$dir"
cd "$dir"
git init -q -b main
git config user.name "Local Practice"
git config user.email "practice@example.invalid"
printf 'ready\n' > note.txt
git add note.txt
git commit -qm 'Initialize local example'
printf 'work-in-progress\n' > note.txt
git stash push -m 'Local practice' >/dev/null
test "$(cat note.txt)" = ready
git stash pop >/dev/null
test "$(cat note.txt)" = work-in-progress
cat note.txt
