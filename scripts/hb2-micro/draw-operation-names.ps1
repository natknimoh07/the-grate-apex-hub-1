# Draws public/figures/general-anatomy/operation-names.png: our own picture of the four endings used to
# name operations (-ectomy, -otomy, -ostomy, -plasty) with examples from the General Anatomy lesson.
Add-Type -AssemblyName System.Drawing
$root = Resolve-Path (Join-Path $PSScriptRoot '..\..')
$dir = Join-Path $root 'public\figures\general-anatomy'
New-Item -ItemType Directory -Force $dir | Out-Null
$W = 1000; $H = 600
$bmp = New-Object System.Drawing.Bitmap $W, $H
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = 'AntiAlias'; $g.TextRenderingHint = 'AntiAlias'
$g.Clear([System.Drawing.Color]::White)
function Brush($hex) { New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml($hex)) }
$ink = Brush '#1f2933'
$title = New-Object System.Drawing.Font('Arial', 26, [System.Drawing.FontStyle]::Bold)
$big = New-Object System.Drawing.Font('Arial', 30, [System.Drawing.FontStyle]::Bold)
$mid = New-Object System.Drawing.Font('Arial', 20, [System.Drawing.FontStyle]::Bold)
$small = New-Object System.Drawing.Font('Arial', 17)
$g.DrawString('Operation name = organ + ending', $title, $ink, 30, 18)
$cards = @(
  @{ x = 30;  y = 80;  c = '#fde2e2'; e = '#c0392b'; end = '-ectomy'; mean = 'cut OUT: removal'; ex = @('appendic-ectomy: removes the appendix', 'hyster-ectomy: removes the uterus', 'oophor-ectomy: removes an ovary', 'cholecyst-ectomy: removes gallbladder') },
  @{ x = 510; y = 80;  c = '#e3effd'; e = '#1f6fb2'; end = '-otomy'; mean = 'cut INTO: an incision'; ex = @('thorac-otomy: opens the chest wall', 'lapar-otomy: opens the abdomen', 'crani-otomy: opens the skull') },
  @{ x = 30;  y = 340; c = '#e4f5e6'; e = '#2e7d32'; end = '-ostomy'; mean = 'make an OPENING'; ex = @('trache-ostomy: opening in the trachea', 'col-ostomy: colon opened onto the skin') },
  @{ x = 510; y = 340; c = '#fff1d6'; e = '#b9770e'; end = '-plasty'; mean = 'REPAIR or reshape'; ex = @('rhino-plasty: reshapes the nose', 'Inflammations end in -itis:', 'arthr-itis, col-itis, hepat-itis') }
)
foreach ($k in $cards) {
  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $r = 18; $w = 460; $h = 240
  $path.AddArc($k.x, $k.y, $r, $r, 180, 90); $path.AddArc($k.x + $w - $r, $k.y, $r, $r, 270, 90)
  $path.AddArc($k.x + $w - $r, $k.y + $h - $r, $r, $r, 0, 90); $path.AddArc($k.x, $k.y + $h - $r, $r, $r, 90, 90); $path.CloseFigure()
  $g.FillPath((Brush $k.c), $path)
  $g.FillRectangle((Brush $k.e), $k.x, $k.y + 16, 8, $h - 32)
  $g.DrawString($k.end, $big, (Brush $k.e), $k.x + 24, $k.y + 12)
  $g.DrawString($k.mean, $mid, $ink, $k.x + 24, $k.y + 62)
  $yy = $k.y + 108
  foreach ($line in $k.ex) { $g.DrawString($line, $small, $ink, $k.x + 24, $yy); $yy += 30 }
}
$bmp.Save((Join-Path $dir 'operation-names.png'), [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $bmp.Dispose()
Write-Output "saved $dir\operation-names.png"
