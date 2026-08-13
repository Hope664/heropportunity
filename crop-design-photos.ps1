$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$src = 'C:\Users\HP\Downloads\Heropportunity'
$out = Join-Path $PSScriptRoot 'public\assets'
New-Item -ItemType Directory -Force -Path $out | Out-Null

function Crop($file, $x, $y, $w, $h, $name) {
  $img = [System.Drawing.Image]::FromFile((Join-Path $src $file))
  $rect = New-Object System.Drawing.Rectangle($x, $y, $w, $h)
  $bmp = New-Object System.Drawing.Bitmap($w, $h)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.DrawImage($img, (New-Object System.Drawing.Rectangle(0, 0, $w, $h)), $rect, [System.Drawing.GraphicsUnit]::Pixel)
  $g.Dispose()
  $dest = Join-Path $out $name
  if ($name -like '*.png') {
    $bmp.Save($dest, [System.Drawing.Imaging.ImageFormat]::Png)
  } else {
    $enc = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
    $p = New-Object System.Drawing.Imaging.EncoderParameters(1)
    $p.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]90)
    $bmp.Save($dest, $enc, $p)
  }
  $bmp.Dispose(); $img.Dispose()
  Write-Host "$name  ${w}x${h}"
}

# Landing hero photo card
Crop 'Landing Page (1).png' 660 166 525 660 'hero.jpg'
# Nav logo mark
Crop 'Landing Page (1).png' 49 20 38 40 'logo.png'
# Opportunity card photos (start below the baked-in Verified badge)
Crop 'Opportunities.png' 95 478 336 136 'opp1.jpg'
Crop 'Opportunities.png' 471 478 336 136 'opp2.jpg'
Crop 'Opportunities.png' 848 478 336 136 'opp3.jpg'
# Opportunity detail lab photo
Crop 'View opportunity.png' 90 465 1128 458 'detail1.jpg'
# Auth side panels (without baked overlay text)
Crop 'login (1).png' 0 0 640 770 'login-side.jpg'
Crop 'signup.png' 0 0 640 1120 'signup-side.jpg'
# Auth logo box
Crop 'login (1).png' 719 185 66 64 'logo-box.png'
# AI match result thumbnails
Crop 'AI matching.png' 497 497 63 63 'match1.jpg'
Crop 'AI matching.png' 497 904 63 63 'match2.jpg'
# Insights map
Crop 'AI Result.png' 132 1002 650 310 'map.png'
