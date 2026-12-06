param([string]$Jobs)
# Picture jobs for the practical figures (see build.mjs). Each job in the JSON list:
#   { "src": "...", "out": "...", "crop": [x,y,w,h] | null, "maxSide": 1200,
#     "check": true|false, "spots": [{ "n": 1, "box": [x,y,w,h], "pin": [x,y] }] }
# check=false: write the (cropped, shrunk) JPEG used by the app.
# check=true: draw the numbered pins and label boxes over it, to look at before publishing.
Add-Type -AssemblyName System.Drawing
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$params = New-Object System.Drawing.Imaging.EncoderParameters 1
$params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 85L
foreach ($job in (Get-Content -LiteralPath $Jobs -Raw | ConvertFrom-Json)) {
  $img = [System.Drawing.Image]::FromFile($job.src)
  $crop = if ($job.crop) { $job.crop } else { @(0, 0, $img.Width, $img.Height) }
  $scale = [Math]::Min(1.0, $job.maxSide / [Math]::Max($crop[2], $crop[3]))
  $w = [int][Math]::Round($crop[2] * $scale); $h = [int][Math]::Round($crop[3] * $scale)
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.DrawImage($img, (New-Object System.Drawing.Rectangle 0, 0, $w, $h), (New-Object System.Drawing.Rectangle $crop[0], $crop[1], $crop[2], $crop[3]), [System.Drawing.GraphicsUnit]::Pixel)
  if ($job.check) {
    $pen = New-Object System.Drawing.Pen ([System.Drawing.Color]::Red), 2
    $font = New-Object System.Drawing.Font 'Arial', 11, ([System.Drawing.FontStyle]::Bold)
    foreach ($spot in $job.spots) {
      $bx = ($spot.box[0] - $crop[0]) * $scale; $by = ($spot.box[1] - $crop[1]) * $scale
      $g.DrawRectangle($pen, [float]$bx, [float]$by, [float]($spot.box[2] * $scale), [float]($spot.box[3] * $scale))
      $px = ($spot.pin[0] - $crop[0]) * $scale; $py = ($spot.pin[1] - $crop[1]) * $scale
      $g.FillEllipse([System.Drawing.Brushes]::Blue, [float]($px - 6), [float]($py - 6), 12, 12)
      $g.FillRectangle([System.Drawing.Brushes]::Yellow, [float]($px + 5), [float]($py - 9), 22, 17)
      $g.DrawString([string]$spot.n, $font, [System.Drawing.Brushes]::Black, [float]($px + 5), [float]($py - 9))
    }
  }
  $dir = Split-Path -Parent $job.out
  if (-not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
  $bmp.Save($job.out, $codec, $params)
  $g.Dispose(); $bmp.Dispose(); $img.Dispose()
}
Write-Output 'done'
