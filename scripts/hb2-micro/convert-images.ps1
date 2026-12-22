# Converts lecture pictures to web JPEGs: flattens transparency on white, longest side at most 960 px.
# Input: a text file whose lines are "<source path>|<destination .jpg path>". Used by build-deck-pictures.mjs.
param([string]$List)
Add-Type -AssemblyName System.Drawing
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$params = New-Object System.Drawing.Imaging.EncoderParameters(1)
$params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]86)
foreach ($line in Get-Content -LiteralPath $List) {
  if (-not $line.Trim()) { continue }
  $src, $dst = $line.Split('|')
  $img = [System.Drawing.Image]::FromFile($src)
  $scale = [math]::Min(1.0, 960.0 / [math]::Max($img.Width, $img.Height))
  $w = [int][math]::Round($img.Width * $scale); $h = [int][math]::Round($img.Height * $scale)
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.Clear([System.Drawing.Color]::White)
  $g.InterpolationMode = 'HighQualityBicubic'
  $g.DrawImage($img, 0, 0, $w, $h)
  $g.Dispose(); $img.Dispose()
  New-Item -ItemType Directory -Force -Path (Split-Path $dst) | Out-Null
  $bmp.Save($dst, $codec, $params)
  $bmp.Dispose()
}
