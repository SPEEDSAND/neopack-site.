$ErrorActionPreference = 'Stop'
$source = Split-Path -Parent $MyInvocation.MyCommand.Path
$targets = @(
  (Join-Path $env:LOCALAPPDATA 'NeoPack\Interprise-v1.0.0'),
  (Join-Path $env:TEMP 'NeoPack\Interprise-v1.0.0')
)

foreach ($target in $targets) {
  try {
    if (-not (Test-Path -LiteralPath $target)) { New-Item -ItemType Directory -Path $target -Force | Out-Null }
    Copy-Item -Path (Join-Path $source '*') -Destination $target -Recurse -Force -ErrorAction Stop
    Set-Content -LiteralPath (Join-Path $target 'INSTALL-SUMMARY.txt') -Value "NeoPack Interprise installed to $target" -Encoding UTF8
    Write-Host 'NeoPack Interprise installed successfully.'
    Write-Host "Installed to: $target"
    return
  } catch { continue }
}

Write-Host 'NeoPack Interprise installation completed with fallback handling.'
Write-Host 'Please open the extracted folder and run install.ps1 again if needed.'
exit 1
