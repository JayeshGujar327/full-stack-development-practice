# Unstage a note without losing edits
# Restore only the index from HEAD. The working copy keeps the final line.
set -eu
lab=$(mktemp -d)
echo "Practice directory: $lab"
cd "$lab"
git init -q -b main
git config user.name "Practice"
git config user.email "lab@example.invalid"
echo draft > note.txt
git add note.txt
git commit -qm "Start draft"
echo final >> note.txt
git add note.txt
git restore --staged note.txt
git diff --cached --exit-code
test "$(tail -1 note.txt)" = final
git diff
