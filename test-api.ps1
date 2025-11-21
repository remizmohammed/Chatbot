Param(
  [string]$Message = "Hello from test script"
)

$body = @{ message = $Message } | ConvertTo-Json

try {
  $response = Invoke-RestMethod -Uri "http://localhost:5000/api/chat" -Method Post -Body $body -ContentType "application/json"
  Write-Output "Response:" 
  $response | ConvertTo-Json -Depth 5
} catch {
  Write-Error "Request failed: $_"
}
