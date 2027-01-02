# Contact sheets for reviewing extracted lecture pictures by eye: 12 pictures per sheet (4 x 3), each
# labelled with its file name. Usage: powershell -File sheet.ps1 -Dir <folder with pictures> -Out <prefix>
param([string]$Dir, [string]$Out, [int]$Cols = 4, [int]$Rows = 3, [int]$Tile = 300)
Add-Type -AssemblyName System.Drawing
$files = Get-ChildItem -LiteralPath $Dir -File | Where-Object { $_.Extension -match '^\.(png|jpe?g|gif|bmp)$' } |
  Sort-Object { [int]($_.BaseName -replace '^s(\d+)-.*$', '$1') }, Name
$per = $Cols * $Rows
$font = New-Object System.Drawing.Font('Arial', 11, [System.Drawing.FontStyle]::Bold)
for ($p = 0; $p * $per -lt $files.Count; $p++) {
  $bmp = New-Object System.Drawing.Bitmap ($Cols * $Tile), ($Rows * ($Tile + 18))
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.Clear([System.Drawing.Color]::White)
  $g.InterpolationMode = 'HighQualityBicubic'
  for ($i = 0; $i -lt $per; $i++) {
    $k = $p * $per + $i
    if ($k -ge $files.Count) { break }
    $x = ($i % $Cols) * $Tile; $y = [math]::Floor($i / $Cols) * ($Tile + 18)
    try {
      $img = [System.Drawing.Image]::FromFile($files[$k].FullName)
      $s = [math]::Min(($Tile - 6) / $img.Width, ($Tile - 6) / $img.Height)
      $w = [int]($img.Width * $s); $h = [int]($img.Height * $s)
      $g.DrawImage($img, $x + 3 + [int](($Tile - 6 - $w) / 2), $y + 18 + [int](($Tile - 6 - $h) / 2), $w, $h)
      $img.Dispose()
    } catch {}
    $g.DrawString($files[$k].BaseName, $font, [System.Drawing.Brushes]::DarkRed, $x + 3, $y + 1)
    $g.DrawRectangle([System.Drawing.Pens]::LightGray, $x, $y, $Tile - 1, $Tile + 17)
  }
  $g.Dispose()
  $bmp.Save(("{0}-{1:d2}.jpg" -f $Out, ($p + 1)), [System.Drawing.Imaging.ImageFormat]::Jpeg)
  $bmp.Dispose()
}
Write-Output "$($files.Count) pictures, $([math]::Ceiling($files.Count / $per)) sheets"
