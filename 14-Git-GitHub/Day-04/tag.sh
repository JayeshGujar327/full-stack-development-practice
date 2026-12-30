#!/usr/bin/env bash
set -eu
lab=$(mktemp -d)
echo "Disposable local lab: $lab"
cd "$lab"
git init -q -b main
git config user.name "Local exercise"
git config user.email "local@example.invalid"
# A tag keeps pointing at the release even as main advances.
echo v1 > version
git add version
git commit -qm 'Prepare release'
git tag -a v1 -m 'Release one'
echo v2 > version
git commit -qam 'Start next version'
test "$(git show v1:version)" = v1
test "$(git show HEAD:version)" = v2
git diff v1 HEAD -- version
