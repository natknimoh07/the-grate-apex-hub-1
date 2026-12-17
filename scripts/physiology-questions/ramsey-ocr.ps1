$tess = "C:\Program Files\Tesseract-OCR\tesseract.exe"
$pp = "C:\Users\User\AppData\Local\Microsoft\WinGet\Packages\oschwartz10612.Poppler_Microsoft.Winget.Source_8wekyb3d8bbwe\poppler-26.09.0\Library\bin\pdftoppm.exe"
$src = "C:\Users\User\GRATEAPEX\content\GrAte Apex Past Questions\new"
$out = "C:\Users\User\GRATEAPEX\content\GrAte Apex Past Questions\ramsey-pages"
$files = @{
 "f1-digestive-renal-5"   = "Digestive and Renal Physiology by Ramsey (5).pdf"
 "f2-renal-digestive-6"   = "Renal and Digestive by Ramsey (6).pdf"
 "f3-git-renal-2025"      = "Ramsey's Physiology GIT and Renal 2025 .pdf"
 "f5-passco-2026-solid"   = "Ramsey's Renal and digestive passco 2026 solid.pdf"
 "f6-passco-4"            = "Ramsey's renal and digestive passco 4.pdf"
 "f7-biochem-midsem-202425" = "Ramsey's BIOCHEMISTRY HB2 MIDSEM 202425.pdf"
 "f8-biochem-trials"      = "Ramsey's Biochem .pdf"
}
foreach ($k in $files.Keys) {
  $dir = Join-Path $out $k
  New-Item -ItemType Directory -Force $dir | Out-Null
  & $pp -r 200 -png (Join-Path $src $files[$k]) (Join-Path $dir "p")
  Get-ChildItem $dir -Filter "p-*.png" | ForEach-Object {
    $base = Join-Path $dir $_.BaseName
    if (-not (Test-Path "$base.txt")) { & $tess $_.FullName $base -l eng --psm 6 2>$null | Out-Null }
  }
  "$k done: " + (Get-ChildItem $dir -Filter "p-*.png").Count + " pages"
}
"ALL DONE"
