param([switch] $Rebuild, [switch] $Offline)

$ErrorActionPreference = 'Stop'
$repository = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '../../../..')).Path
$output = Join-Path $repository 'target/validation/ui-overhaul-20261128/native'
$binary = Join-Path $output 'ShakeMon-South-Bay.exe'
if ($Rebuild -or !(Test-Path -LiteralPath $binary -PathType Leaf)) {
    $manifest = Join-Path $PSScriptRoot 'Cargo.toml'
    $targetDir = Join-Path $output 'build'
    $arguments = @('build', '--locked', '--manifest-path', $manifest, '--target-dir', $targetDir)
    if ($Offline) { $arguments += '--offline' }
    Push-Location -LiteralPath $repository
    try {
        & cargo @arguments
        if ($LASTEXITCODE -ne 0) { throw "Cargo build failed with status $LASTEXITCODE" }
    } finally {
        Pop-Location
    }
    Copy-Item -LiteralPath (Join-Path $targetDir 'debug/shakemon-map-sketch.exe') -Destination $binary
}
Start-Process -FilePath $binary -WorkingDirectory $output
