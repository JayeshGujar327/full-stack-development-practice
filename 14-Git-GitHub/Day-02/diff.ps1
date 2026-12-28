$ErrorActionPreference = 'Stop'
$dir = Join-Path ([IO.Path]::GetTempPath()) ("fs-diff-" + [guid]::NewGuid())
New-Item -ItemType Directory $dir | Out-Null
Push-Location $dir
try {
  git init -b main
  git config user.name "Practice learner"
  git config user.email "practice@example.invalid"
  Set-Content note.txt "First line"
  git add note.txt
  git commit -m "Initial note"
  Add-Content note.txt "Second line"
  git diff
  git add note.txt
  git diff --cached
} finally { Pop-Location }
Write-Host "Practice repository: $dir"
