param([Parameter(Mandatory=$true)][string]$RepoPath)
git -C $RepoPath switch -c practice-feature; git -C $RepoPath branch --show-current
