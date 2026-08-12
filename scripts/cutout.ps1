# ---------------------------------------------------------------------------
# Background remover.
#
# Turns studio-on-white product shots into transparent PNGs for the carousel
# cards. Flood-fills inward from the border, so only background CONNECTED to the
# edge is removed — a white highlight inside a vase survives, which a naive
# "delete every light pixel" pass would punch a hole through.
#
# Operates on a locked byte buffer rather than GetPixel/SetPixel; per-pixel GDI
# calls on a 900px image take minutes in PowerShell and milliseconds this way.
#
#   pwsh scripts/cutout.ps1
# ---------------------------------------------------------------------------

param(
  [string]$Source = 'app\assets\cutouts\_raw',
  [string]$Dest = 'app\assets\cutouts',
  [int]$MaxWidth = 900,
  [int]$Tolerance = 46,
  [int]$Pad = 24
)

Add-Type -AssemblyName System.Drawing
$ErrorActionPreference = 'Stop'

$srcDir = Join-Path $PSScriptRoot ('..\' + $Source)
$dstDir = Join-Path $PSScriptRoot ('..\' + $Dest)
New-Item -ItemType Directory -Force -Path $dstDir | Out-Null

foreach ($file in Get-ChildItem $srcDir -Filter *.jpg) {
  $src = [System.Drawing.Image]::FromFile($file.FullName)

  $scale = [Math]::Min(1.0, $MaxWidth / $src.Width)
  $w = [int]($src.Width * $scale)
  $h = [int]($src.Height * $scale)

  $bmp = New-Object System.Drawing.Bitmap($w, $h, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = 'HighQualityBicubic'
  $g.DrawImage($src, 0, 0, $w, $h)
  $g.Dispose(); $src.Dispose()

  $rect = New-Object System.Drawing.Rectangle(0, 0, $w, $h)
  $data = $bmp.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::ReadWrite, $bmp.PixelFormat)
  $len = [Math]::Abs($data.Stride) * $h
  $buf = New-Object byte[] $len
  [System.Runtime.InteropServices.Marshal]::Copy($data.Scan0, $buf, 0, $len)

  # Seed colour: average of the four corners.
  $corners = @(0, ($w - 1), (($h - 1) * $w), (($h - 1) * $w + $w - 1))
  $sr = 0; $sg = 0; $sb = 0
  foreach ($c in $corners) {
    $o = $c * 4
    $sb += $buf[$o]; $sg += $buf[$o + 1]; $sr += $buf[$o + 2]
  }
  $sr = [int]($sr / 4); $sg = [int]($sg / 4); $sb = [int]($sb / 4)

  # Flood fill inward from every border pixel.
  $visited = New-Object bool[] ($w * $h)
  $stack = New-Object System.Collections.Generic.Stack[int]
  for ($x = 0; $x -lt $w; $x++) { $stack.Push($x); $stack.Push((($h - 1) * $w) + $x) }
  for ($y = 0; $y -lt $h; $y++) { $stack.Push($y * $w); $stack.Push(($y * $w) + $w - 1) }

  $tol2 = $Tolerance * $Tolerance * 3
  while ($stack.Count -gt 0) {
    $i = $stack.Pop()
    if ($i -lt 0 -or $i -ge ($w * $h)) { continue }
    if ($visited[$i]) { continue }

    $o = $i * 4
    $db = [int]$buf[$o] - $sb
    $dg = [int]$buf[$o + 1] - $sg
    $dr = [int]$buf[$o + 2] - $sr
    if ((($dr * $dr) + ($dg * $dg) + ($db * $db)) -gt $tol2) { continue }

    $visited[$i] = $true
    $buf[$o + 3] = 0

    $x = $i % $w
    if ($x -gt 0) { $stack.Push($i - 1) }
    if ($x -lt ($w - 1)) { $stack.Push($i + 1) }
    if ($i -ge $w) { $stack.Push($i - $w) }
    if ($i -lt (($h - 1) * $w)) { $stack.Push($i + $w) }
  }

  # Enclosed background.
  #
  # The border flood-fill only reaches background CONNECTED to the edge, which
  # is what protects highlights inside an object — but it also means sweep
  # trapped behind a pot rim or between a plant's leaves survives as an opaque
  # white blob. A second unconditional pass at a tighter tolerance clears those.
  #
  # Only safe because the sources here are dark or saturated objects on white.
  # Run this over a white vase and it will punch straight through the product.
  $holeTol = [int]($Tolerance * 0.75)
  $hole2 = $holeTol * $holeTol * 3
  for ($i = 0; $i -lt ($w * $h); $i++) {
    if ($visited[$i]) { continue }
    $o = $i * 4
    $db = [int]$buf[$o] - $sb
    $dg = [int]$buf[$o + 1] - $sg
    $dr = [int]$buf[$o + 2] - $sr
    if ((($dr * $dr) + ($dg * $dg) + ($db * $db)) -le $hole2) {
      $buf[$o + 3] = 0
      $visited[$i] = $true
    }
  }

  # Soft matte rather than a binary key.
  #
  # A hard cut leaves the contact shadow — which differs from the sweep by just
  # over the tolerance — as an opaque white smear under the object. Ramping
  # alpha across the band between `tolerance` and `2 × tolerance` fades that
  # shadow out instead, and feathers the silhouette in the same pass so the
  # object does not read as a sticker.
  $solidRamp = $Tolerance * 2
  for ($i = 0; $i -lt ($w * $h); $i++) {
    if ($visited[$i]) { continue }
    $o = $i * 4
    $db = [int]$buf[$o] - $sb
    $dg = [int]$buf[$o + 1] - $sg
    $dr = [int]$buf[$o + 2] - $sr
    $d = [Math]::Sqrt((($dr * $dr) + ($dg * $dg) + ($db * $db)) / 3)
    if ($d -ge $solidRamp) { continue }
    $a = [int](255 * (($d - $Tolerance) / ($solidRamp - $Tolerance)))
    if ($a -lt 0) { $a = 0 }
    if ($a -gt 255) { $a = 255 }
    $buf[$o + 3] = [byte]$a
  }

  [System.Runtime.InteropServices.Marshal]::Copy($buf, 0, $data.Scan0, $len)
  $bmp.UnlockBits($data)

  # Crop to the SUBJECT, not to everything that survived the key. Faint
  # contact shadow differs from the sweep by more than the tolerance, so it is
  # kept — but including it in the bounding box pads the frame with empty
  # space and the object ends up small and off-centre inside `object-contain`.
  # Only pixels clearly darker than the sweep define the crop.
  $solid = $Tolerance * 2
  $solid2 = $solid * $solid * 3
  $minX = $w; $minY = $h; $maxX = 0; $maxY = 0
  for ($y = 0; $y -lt $h; $y++) {
    for ($x = 0; $x -lt $w; $x++) {
      $i = ($y * $w) + $x
      if ($visited[$i]) { continue }
      $o = $i * 4
      $db = [int]$buf[$o] - $sb
      $dg = [int]$buf[$o + 1] - $sg
      $dr = [int]$buf[$o + 2] - $sr
      if ((($dr * $dr) + ($dg * $dg) + ($db * $db)) -lt $solid2) { continue }
      if ($x -lt $minX) { $minX = $x }
      if ($x -gt $maxX) { $maxX = $x }
      if ($y -lt $minY) { $minY = $y }
      if ($y -gt $maxY) { $maxY = $y }
    }
  }

  $minX = [Math]::Max(0, $minX - $Pad); $minY = [Math]::Max(0, $minY - $Pad)
  $maxX = [Math]::Min($w - 1, $maxX + $Pad); $maxY = [Math]::Min($h - 1, $maxY + $Pad)
  $cw = $maxX - $minX + 1; $ch = $maxY - $minY + 1

  if ($cw -lt 40 -or $ch -lt 40) {
    Write-Output ("  SKIP  {0} — nothing survived the key" -f $file.BaseName)
    $bmp.Dispose(); continue
  }

  $out = New-Object System.Drawing.Bitmap($cw, $ch, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $og = [System.Drawing.Graphics]::FromImage($out)
  $og.DrawImage($bmp, (New-Object System.Drawing.Rectangle(0, 0, $cw, $ch)),
    $minX, $minY, $cw, $ch, [System.Drawing.GraphicsUnit]::Pixel)
  $og.Dispose()

  $target = Join-Path $dstDir ($file.BaseName + '.png')
  $out.Save($target, [System.Drawing.Imaging.ImageFormat]::Png)
  $out.Dispose(); $bmp.Dispose()

  $cleared = ($visited | Where-Object { $_ }).Count
  Write-Output ("  ok    {0,-14} {1}x{2}  {3}% cleared  {4} KB" -f `
      $file.BaseName, $cw, $ch, [int](100 * $cleared / ($w * $h)), [math]::Round((Get-Item $target).Length / 1KB, 1))
}
