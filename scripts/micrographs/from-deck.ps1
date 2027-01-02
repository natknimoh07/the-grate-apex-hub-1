# Micrograph drills: takes pictures straight out of a lecture deck in content/ (which is not in Git).
#   powershell -NoProfile -ExecutionPolicy Bypass -File scripts/micrographs/from-deck.ps1 [id ...]
# Reads deck-plan.json (crop = [left, top, right, bottom] in % of the picture) and writes
# public/figures/micrographs/<id>.jpg, at most 1000 px. Then run: node scripts/micrographs/sizes.mjs
param([Parameter(ValueFromRemainingArguments = $true)][string[]]$Only)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing, System.IO.Compression.FileSystem
$root = (Resolve-Path (Join-Path $PSScriptRoot '../..')).Path
$plan = Get-Content -Raw -Encoding UTF8 (Join-Path $PSScriptRoot 'deck-plan.json') | ConvertFrom-Json
$codec = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$quality = New-Object Drawing.Imaging.EncoderParameters 1
$quality.Param[0] = New-Object Drawing.Imaging.EncoderParameter ([Drawing.Imaging.Encoder]::Quality), ([long]86)
$zip = [IO.Compression.ZipFile]::OpenRead((Join-Path $root $plan.deck))
try {
  foreach ($p in $plan.pictures.PSObject.Properties) {
    if ($Only -and $Only -notcontains $p.Name) { continue }
    $stream = $zip.GetEntry("ppt/media/$($p.Value.media)").Open()
    $data = New-Object IO.MemoryStream; $stream.CopyTo($data); $stream.Dispose(); $data.Position = 0
    $image = [Drawing.Image]::FromStream($data)
    $c = if ($p.Value.crop) { $p.Value.crop } else { 0, 0, 100, 100 }
    $w = $image.Width * ($c[2] - $c[0]) / 100; $h = $image.Height * ($c[3] - $c[1]) / 100
    $k = [math]::Min(1.0, 1000.0 / [math]::Max($w, $h))
    # Small pictures are enlarged a little so they are not soft on a laptop; nothing is sharpened or drawn.
    if ([math]::Max($w, $h) -lt 520) { $k = [math]::Min(2.0, 520.0 / [math]::Max($w, $h)) }
    $out = New-Object Drawing.Bitmap ([int]($w * $k)), ([int]($h * $k))
    $g = [Drawing.Graphics]::FromImage($out); $g.Clear([Drawing.Color]::White)
    $g.InterpolationMode = 'HighQualityBicubic'; $g.PixelOffsetMode = 'HighQuality'
    $g.DrawImage($image, [single](-$image.Width * $c[0] / 100 * $k), [single](-$image.Height * $c[1] / 100 * $k), [single]($image.Width * $k), [single]($image.Height * $k))
    $out.Save((Join-Path $root "public/figures/micrographs/$($p.Name).jpg"), $codec, $quality)
    "$($p.Name) $($out.Width)x$($out.Height)"
    $g.Dispose(); $out.Dispose(); $image.Dispose(); $data.Dispose()
  }
} finally { $zip.Dispose() }
