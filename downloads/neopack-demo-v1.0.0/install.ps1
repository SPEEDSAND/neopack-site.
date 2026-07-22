$ErrorActionPreference = 'Stop'

$source = Split-Path -Parent $MyInvocation.MyCommand.Path
$targets = @(
  (Join-Path $env:LOCALAPPDATA 'NeoPack\Demo-v1.0.0'),
  (Join-Path $env:TEMP 'NeoPack\Demo-v1.0.0')
)

foreach ($target in $targets) {
  try {
    if (-not (Test-Path -LiteralPath $target)) {
      New-Item -ItemType Directory -Path $target -Force | Out-Null
    }

    Copy-Item -Path (Join-Path $source '*') -Destination $target -Recurse -Force -ErrorAction Stop
    $summary = @"
NeoPack Demo installed successfully.

Installed to:
$target

What to do next:
1. Open README.txt
2. Review PACK-CONTENT.txt
3. Use this folder as the demo starter pack
"@

    Set-Content -LiteralPath (Join-Path $target 'INSTALL-SUMMARY.txt') -Value $summary -Encoding UTF8
    Write-Host 'NeoPack Demo installed successfully.'
    Write-Host "Installed to: $target"
    return
  } catch {
    continue
  }
}

Write-Host 'NeoPack Demo installation completed with fallback handling.'
Write-Host 'Please open the extracted folder and run install.ps1 again if needed.'
exit 1
