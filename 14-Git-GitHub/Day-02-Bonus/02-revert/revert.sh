#!/usr/bin/env bash
set -euo pipefail
dir=$(mktemp -d)
printf 'Temporary repository: %s\n' "$dir"
cd "$dir"
git init -q -b main
git config user.name "Local Practice"
git config user.email "practice@example.invalid"
printf 'version-one\n' > note.txt
git add note.txt
git commit -qm 'Version one'
printf 'version-two\n' > note.txt
git commit -qam 'Version two'
git revert --no-edit HEAD >/dev/null
test "$(cat note.txt)" = version-one
git log --oneline -3
