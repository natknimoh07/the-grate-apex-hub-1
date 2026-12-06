param([string]$ListFile, [string]$Out, [double]$Scale = 2.0)
# Windows OCR (built into Windows 10/11) on each image in the list: every text line with its
# box, in the ORIGINAL image's pixels. Small images are enlarged first so small labels read.
Add-Type -AssemblyName System.Runtime.WindowsRuntime
Add-Type -AssemblyName System.Drawing
$asTaskGeneric = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
function Await($op, [Type]$type) { $t = $asTaskGeneric.MakeGenericMethod($type).Invoke($null, @($op)); $t.Wait(-1) | Out-Null; $t.Result }
[void][Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
[void][Windows.Media.Ocr.OcrEngine, Windows.Foundation, ContentType = WindowsRuntime]
[void][Windows.Graphics.Imaging.BitmapDecoder, Windows.Graphics, ContentType = WindowsRuntime]
$engine = [Windows.Media.Ocr.OcrEngine]::TryCreateFromUserProfileLanguages()
$tmp = Join-Path $env:TEMP 'ga-ocr-tmp.png'
$results = @()
foreach ($path in (Get-Content -LiteralPath $ListFile | Where-Object { $_ -ne '' })) {
  $img = [System.Drawing.Image]::FromFile($path)
  $w = $img.Width; $h = $img.Height
  $s = [Math]::Min($Scale, 4000 / [Math]::Max($w, $h))
  $big = New-Object System.Drawing.Bitmap ([int]($w * $s)), ([int]($h * $s))
  $g = [System.Drawing.Graphics]::FromImage($big)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.DrawImage($img, 0, 0, $big.Width, $big.Height)
  $big.Save($tmp, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose(); $big.Dispose(); $img.Dispose()
  $file = Await ([Windows.Storage.StorageFile]::GetFileFromPathAsync($tmp)) ([Windows.Storage.StorageFile])
  $stream = Await ($file.OpenAsync([Windows.Storage.FileAccessMode]::Read)) ([Windows.Storage.Streams.IRandomAccessStream])
  $decoder = Await ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($stream)) ([Windows.Graphics.Imaging.BitmapDecoder])
  $bitmap = Await ($decoder.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
  $ocr = Await ($engine.RecognizeAsync($bitmap)) ([Windows.Media.Ocr.OcrResult])
  $lines = @()
  foreach ($line in $ocr.Lines) {
    $x1 = 1e9; $y1 = 1e9; $x2 = 0; $y2 = 0
    foreach ($word in $line.Words) {
      $r = $word.BoundingRect
      $x1 = [Math]::Min($x1, $r.X); $y1 = [Math]::Min($y1, $r.Y)
      $x2 = [Math]::Max($x2, $r.X + $r.Width); $y2 = [Math]::Max($y2, $r.Y + $r.Height)
    }
    $lines += [pscustomobject]@{ text = $line.Text; x = [Math]::Round($x1 / $s); y = [Math]::Round($y1 / $s); w = [Math]::Round(($x2 - $x1) / $s); h = [Math]::Round(($y2 - $y1) / $s) }
  }
  $stream.Dispose()
  $results += [pscustomobject]@{ path = [string]$path; width = $w; height = $h; lines = $lines }
}
$results | ConvertTo-Json -Depth 5 | Out-File -LiteralPath $Out -Encoding utf8
Write-Output "$($results.Count) images read -> $Out"
