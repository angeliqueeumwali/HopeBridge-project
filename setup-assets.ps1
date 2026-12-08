# Makes the app icons and green placeholder pictures from your logo.
# Run it by double-clicking setup-assets.bat
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$dir = Join-Path $PSScriptRoot 'public\images'
if (-not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Path $dir | Out-Null }

# 1. Find the logo (accepts logo.png, logo.jpg, logo.png.png, and similar names)
$found = Get-ChildItem -LiteralPath $dir -File |
  Where-Object { $_.Name -like 'logo*' -and $_.Extension -match '^\.(png|jpg|jpeg|bmp|gif)$' } |
  Select-Object -First 1

if (-not $found) {
  Write-Host ''
  Write-Host 'Logo not found.' -ForegroundColor Red
  Write-Host 'Copy your logo into this folder and name it logo.png:'
  Write-Host "  $dir"
  Write-Host 'Tip: in File Explorer open View > Show > File name extensions, so you can see the real file name.'
  Write-Host ''
  Write-Host 'Files in that folder right now:'
  Get-ChildItem -LiteralPath $dir | ForEach-Object { Write-Host "  $($_.Name)" }
  exit 1
}

# 2. Load the logo into memory (so the file is not locked)
$src  = [System.Drawing.Image]::FromFile($found.FullName)
$logo = New-Object System.Drawing.Bitmap($src)
$src.Dispose()

if ($found.Name -ne 'logo.png') {
  $logo.Save((Join-Path $dir 'logo.png'), [System.Drawing.Imaging.ImageFormat]::Png)
  Write-Host "Saved a copy of $($found.Name) as logo.png"
}

# 3. Make the icons
$cream = [System.Drawing.ColorTranslator]::FromHtml('#faf6ec')

function New-Icon($logoImg, $folder, $bg, $size, $scale, $name) {
  $bmp = New-Object System.Drawing.Bitmap $size, $size
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = 'HighQuality'
  $g.InterpolationMode = 'HighQualityBicubic'
  $g.Clear($bg)
  $r = [Math]::Min(($size * $scale) / $logoImg.Width, ($size * $scale) / $logoImg.Height)
  $w = $logoImg.Width * $r
  $h = $logoImg.Height * $r
  $g.DrawImage($logoImg, ($size - $w) / 2, ($size - $h) / 2, $w, $h)
  $bmp.Save((Join-Path $folder $name), [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose()
  $bmp.Dispose()
  Write-Host "Created $name"
}

New-Icon $logo $dir $cream 512 0.80 'icon.png'
New-Icon $logo $dir $cream 192 0.80 'icon-192.png'
New-Icon $logo $dir $cream 512 0.80 'icon-512.png'
New-Icon $logo $dir $cream 512 0.60 'icon-maskable-512.png'
New-Icon $logo $dir $cream 180 0.80 'apple-touch-icon.png'
$logo.Dispose()

# 4. Green placeholder pictures (only if you have not added your own photos yet)
$c1 = [System.Drawing.ColorTranslator]::FromHtml('#17451f')
$c2 = [System.Drawing.ColorTranslator]::FromHtml('#2c7c27')
foreach ($i in 1..4) {
  foreach ($n in @("hero-$i.jpg", "service-$i.jpg")) {
    $p = Join-Path $dir $n
    if (-not (Test-Path -LiteralPath $p)) {
      $bmp = New-Object System.Drawing.Bitmap 1200, 800
      $g = [System.Drawing.Graphics]::FromImage($bmp)
      $rect = New-Object System.Drawing.Rectangle 0, 0, 1200, 800
      $br = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rect, $c1, $c2, 45.0)
      $g.FillRectangle($br, $rect)
      $bmp.Save($p, [System.Drawing.Imaging.ImageFormat]::Jpeg)
      $br.Dispose()
      $g.Dispose()
      $bmp.Dispose()
      Write-Host "Created placeholder $n"
    }
  }
}

Write-Host ''
Write-Host 'All done. Now double-click run-site.bat' -ForegroundColor Green
