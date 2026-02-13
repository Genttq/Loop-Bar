# Batch background remover using ImageMagick (PowerShell)
# Usage:
# 1. Install ImageMagick and ensure `magick` is in PATH.
#    https://imagemagick.org
# 2. Open PowerShell in the project root (loop-bar)
# 3. Run: `./scripts/remove_background_imagemagick.ps1`
# Outputs are written to `assets/processed/<folder>` as PNG with transparency.

$folders = @("Coffees","Drinks","Food","Desserts")
$srcRoot = "assets"
$dstRoot = "assets/processed"

# Fuzz tolerance: increase if backgrounds vary (e.g. 12%, 20%)
$fuzz = "12%"

foreach ($folder in $folders) {
    $inDir = Join-Path $srcRoot $folder
    if (-not (Test-Path $inDir)) {
        Write-Host "Skipping missing folder: $inDir"
        continue
    }

    $outDir = Join-Path $dstRoot $folder
    if (-not (Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir -Force | Out-Null }

    Get-ChildItem -Path $inDir -File -Include *.jpg,*.jpeg,*.png,*.webp,*.avif | ForEach-Object {
        $input = $_.FullName
        $base = [System.IO.Path]::GetFileNameWithoutExtension($_.Name)
        $output = Join-Path $outDir ($base + ".png")

        Write-Host "Processing: $input -> $output"

        # Command: set alpha channel, fuzz for color similarity, make white transparent
        # Note: tweak -fuzz value for better results
        & magick "$input" -alpha set -channel RGBA -fuzz $fuzz -transparent white "$output"

        if ($LASTEXITCODE -ne 0) {
            Write-Warning "ImageMagick failed for $input"
        }
    }
}

Write-Host "Done. Edited images written to assets/processed/"