param([string]$Url='http://localhost:8080')
$r=Invoke-WebRequest -Uri $Url -UseBasicParsing; if($r.StatusCode -ne 200){throw 'Health check failed'}; Write-Output 'HTTP 200'
