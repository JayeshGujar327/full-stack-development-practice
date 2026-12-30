#!/usr/bin/env bash
set -eu
lab=$(mktemp -d)
echo "Disposable local lab: $lab"
cd "$lab"
git init -q -b main
git config user.name "Local exercise"
git config user.email "local@example.invalid"
# check-ignore -v shows the rule that prevented staging. Track a template instead.
printf '%s\n' '.env*' '!.env.example' > .gitignore
touch .env .env.example
git check-ignore -v .env
git add .
test "$(git ls-files -- '.env*')" = .env.example
git status --short
