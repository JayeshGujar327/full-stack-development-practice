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
# Give the detached tip a stable name before switching back.
git switch -q --detach
echo recovered >> note
git commit -qam "Extend detached draft"
git branch rescue HEAD
git switch -q main
test "$(git show rescue:note | tail -1)" = recovered
test "$(cat note)" = draft
