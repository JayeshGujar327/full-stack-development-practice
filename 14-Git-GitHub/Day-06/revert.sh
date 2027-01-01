#!/usr/bin/env bash
# bash revert.sh: undo a bad edit while keeping both commits in history.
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
printf 'Wrong topic\n' > note.txt
git commit -qam 'Accidental edit'
bad=$(git rev-parse HEAD)
# Revert applies an inverse patch. The old commit remains an ancestor.
git revert --no-edit "$bad"
git merge-base --is-ancestor "$bad" HEAD
git diff --exit-code HEAD~2 HEAD -- note.txt
test "$(git rev-list --count HEAD)" = 3
git log --oneline
