$ErrorActionPreference = 'Stop'
$zipPath = Join-Path $PSScriptRoot 'pragyabakery-site.zip'
Push-Location (Join-Path $PSScriptRoot 'pragyabakery')
try {
    npm ci
    if ($LASTEXITCODE -ne 0) { throw "Dependency installation failed." }
    npm run build
    if ($LASTEXITCODE -ne 0) { throw "Angular build failed." }
    Compress-Archive -Path 'dist/dessert-trail/browser/*' -DestinationPath $zipPath -Force
    Write-Host "Packaging complete. Output: $zipPath"
} finally {
    Pop-Location
}
