#!/usr/bin/env bash
set -euo pipefail
work=$(mktemp -d)
# Leave the temporary repository available for inspection.
echo "Practice repository: $work"
cd "$work"
git init -q -b main
git config user.name Practice
git config user.email practice@example.invalid
echo draft > note
git add note
git commit -qm "Start notes"
# git archive reads the committed tree, even with a dirty working copy.
echo private >> note
echo scratch > local.txt
git archive --format=tar HEAD > release.tar
test "$(tar -tf release.tar)" = note
test "$(tar -xOf release.tar note)" = draft
grep -q private note
