#!/usr/bin/env bash
# bash stash.sh: keep a separate note visible while shelving tracked edits.
set -euo pipefail
lab=$(mktemp -d)
trap 'rm -rf -- "${lab:?}"' EXIT
git init -q -b main "$lab"
cd "$lab"
git config user.name 'Local Lesson'
git config user.email 'lesson@example.invalid'
printf 'Draft\n' > note.txt
git add note.txt
git commit -qm 'Start draft'
printf 'Review\n' >> note.txt
printf 'Do not shelve\n' > plan.txt
# The pathspec narrows the stash to one tracked file.
git stash push -q -m 'Finish later' -- note.txt
git diff --quiet -- note.txt
test -f plan.txt
git stash pop -q
grep -Fx 'Review' note.txt
git status --short
