# Converts lecture pictures to web JPEGs: flattens transparency on white, longest side at most 960 px.
# Input: a text file whose lines are "<source path>|<destination .jpg path>[|x,y,width,height]". Used by build-deck-pictures.mjs.
param([string]$List)
Add-Type -AssemblyName System.Drawing
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$params = New-Object System.Drawing.Imaging.EncoderParameters(1)
$params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]86)
foreach ($line in Get-Content -LiteralPath $List) {
  if (-not $line.Trim()) { continue }
  $src, $dst, $crop = $line.Split('|')
  $img = [System.Drawing.Image]::FromFile($src)
  # Optional third part "x,y,width,height" (fractions): only that part of the picture is kept.
  $x, $y, $cw, $ch = 0, 0, 1, 1
  if ($crop) { $x, $y, $cw, $ch = $crop.Split(',') | ForEach-Object { [double]::Parse($_, [Globalization.CultureInfo]::InvariantCulture) } }
  $part = New-Object System.Drawing.RectangleF ($x * $img.Width), ($y * $img.Height), ($cw * $img.Width), ($ch * $img.Height)
  $scale = [math]::Min(1.0, 960.0 / [math]::Max($part.Width, $part.Height))
  $w = [int][math]::Round($part.Width * $scale); $h = [int][math]::Round($part.Height * $scale)
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.Clear([System.Drawing.Color]::White)
  $g.InterpolationMode = 'HighQualityBicubic'
  $g.DrawImage($img, (New-Object System.Drawing.RectangleF 0, 0, $w, $h), $part, [System.Drawing.GraphicsUnit]::Pixel)
  $g.Dispose(); $img.Dispose()
  New-Item -ItemType Directory -Force -Path (Split-Path $dst) | Out-Null
  $bmp.Save($dst, $codec, $params)
  $bmp.Dispose()
}
