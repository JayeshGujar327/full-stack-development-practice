$ErrorActionPreference = 'Stop'
$dir = Join-Path ([IO.Path]::GetTempPath()) ("fs-merge-" + [guid]::NewGuid())
New-Item -ItemType Directory $dir | Out-Null
Push-Location $dir
try {
  git init -b main
  git config user.name "Practice learner"
  git config user.email "practice@example.invalid"
  Set-Content README.md "# Practice"
  git add README.md
  git commit -m "Initial file"
  git switch -c feature
  Set-Content feature.txt "New feature"
  git add feature.txt
  git commit -m "Add feature"
  git switch main
  git merge --no-ff feature -m "Merge feature"
  git log --oneline --graph --all
} finally { Pop-Location }
Write-Host "Practice repository: $dir"
