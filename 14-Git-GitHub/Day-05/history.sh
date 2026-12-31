# Trace the commit that introduced a word
# The -S search finds commits changing occurrence counts even after the line was edited.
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
echo Java >> note.txt
git commit -qam "Introduce Java"
echo 'Java practice' > note.txt
git commit -qam "Expand note"
test "$(git log -SJava --format=%s -- note.txt)" = "Introduce Java"
git log -SJava --oneline -- note.txt
