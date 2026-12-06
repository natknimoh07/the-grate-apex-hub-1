param([string]$Deck, [string]$OutDir, [int]$Width = 1600)
# Export every slide of a lecture deck as PNG (PowerPoint in the background, no window) and
# record where its pictures sit, in exported pixels: <OutDir>/s<N>.png and <OutDir>/shapes.json.
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null
$pp = New-Object -ComObject PowerPoint.Application
$pres = $pp.Presentations.Open((Resolve-Path -LiteralPath $Deck).Path, $true, $false, $false)
$sw = $pres.PageSetup.SlideWidth; $sh = $pres.PageSetup.SlideHeight
$height = [int][Math]::Round($Width * $sh / $sw)
$k = $Width / $sw
$slides = @()
foreach ($slide in $pres.Slides) {
  $n = $slide.SlideIndex
  $slide.Export((Join-Path $OutDir "s$n.png"), 'PNG', $Width, $height)
  $pics = @()
  foreach ($shape in $slide.Shapes) {
    # 13 = picture, 11 = linked picture; 14 = placeholder holding a picture
    $isPic = ($shape.Type -eq 13 -or $shape.Type -eq 11) -or ($shape.Type -eq 14 -and $shape.PlaceholderFormat.ContainedType -eq 13)
    if ($isPic -and $shape.Width * $shape.Height -gt 0.04 * $sw * $sh) {
      $pics += ,@([Math]::Round($shape.Left * $k), [Math]::Round($shape.Top * $k), [Math]::Round($shape.Width * $k), [Math]::Round($shape.Height * $k))
    }
  }
  $slides += [pscustomobject]@{ slide = $n; width = $Width; height = $height; pictures = $pics }
}
$pres.Close()
$pp.Quit()
$slides | ConvertTo-Json -Depth 4 | Out-File -LiteralPath (Join-Path $OutDir 'shapes.json') -Encoding utf8
Write-Output "$($slides.Count) slides -> $OutDir"
