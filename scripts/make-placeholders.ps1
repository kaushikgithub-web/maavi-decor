# ---------------------------------------------------------------------------
# Placeholder media generator — DEVELOPMENT ONLY.
#
# Paints tonal stand-ins in the Maavi palette so the hero composition can be
# evaluated before the photo shoot. These are NOT design assets. Replace every
# one of them with real photography per public/README-ASSETS.md.
#
#   pwsh scripts/make-placeholders.ps1
# ---------------------------------------------------------------------------

Add-Type -AssemblyName System.Drawing

$out = Join-Path $PSScriptRoot '..\public\media\hero'
New-Item -ItemType Directory -Force -Path $out | Out-Null

$ink  = [System.Drawing.ColorTranslator]::FromHtml('#051F20')
$pine = [System.Drawing.ColorTranslator]::FromHtml('#0B2B26')
$moss = [System.Drawing.ColorTranslator]::FromHtml('#163832')
$fern = [System.Drawing.ColorTranslator]::FromHtml('#235347')
$sage = [System.Drawing.ColorTranslator]::FromHtml('#8EB69B')
$mist = [System.Drawing.ColorTranslator]::FromHtml('#DAF1DE')

$jpeg = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
  Where-Object { $_.MimeType -eq 'image/jpeg' }
$params = New-Object System.Drawing.Imaging.EncoderParameters 1
$params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter(
  [System.Drawing.Imaging.Encoder]::Quality, 84L)

function New-Plate {
  param(
    [string]$Name,
    [int]$W,
    [int]$H,
    [System.Drawing.Color]$From,
    [System.Drawing.Color]$To,
    [string]$Label,
    [double]$LightX = 0.72,
    [double]$LightY = 0.24
  )

  $bmp = New-Object System.Drawing.Bitmap($W, $H)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = 'AntiAlias'
  $g.TextRenderingHint = 'ClearTypeGridFit'

  # base: diagonal tonal fall-off, dark bottom-left to lighter top-right
  $rect = New-Object System.Drawing.Rectangle(0, 0, $W, $H)
  $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    $rect, $From, $To, 45.0)
  $blend = New-Object System.Drawing.Drawing2D.ColorBlend 4
  $blend.Colors = @($From, $From, $To, $To)
  $blend.Positions = @(0.0, 0.34, 0.86, 1.0)
  $brush.InterpolationColors = $blend
  $g.FillRectangle($brush, $rect)

  # a low sun: soft radial bloom, warm-neutral, never a lens flare
  $r = [int]([Math]::Max($W, $H) * 0.62)
  $cx = [int]($W * $LightX)
  $cy = [int]($H * $LightY)
  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $path.AddEllipse($cx - $r, $cy - $r, $r * 2, $r * 2)
  $glow = New-Object System.Drawing.Drawing2D.PathGradientBrush($path)
  $glow.CenterColor = [System.Drawing.Color]::FromArgb(120, $mist)
  $glow.SurroundColors = @([System.Drawing.Color]::FromArgb(0, $mist))
  $g.FillPath($glow, $path)

  # grain — the same material idea as the CSS overlay
  $rand = New-Object System.Random(($Name.GetHashCode()))
  for ($i = 0; $i -lt ($W * $H / 90); $i++) {
    $x = $rand.Next(0, $W); $y = $rand.Next(0, $H)
    $a = $rand.Next(4, 16)
    $bmp.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(
      255,
      [Math]::Min(255, $bmp.GetPixel($x, $y).R + $a),
      [Math]::Min(255, $bmp.GetPixel($x, $y).G + $a),
      [Math]::Min(255, $bmp.GetPixel($x, $y).B + $a)))
  }

  # hairline frame + label, so nobody mistakes these for finished art
  $pen = New-Object System.Drawing.Pen(
    [System.Drawing.Color]::FromArgb(50, $sage), 1)
  $g.DrawRectangle($pen, 8, 8, $W - 17, $H - 17)

  $size = [Math]::Max(9, [int]($W / 34))
  $font = New-Object System.Drawing.Font('Segoe UI', $size,
    [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $fmt = New-Object System.Drawing.StringFormat
  $fmt.Alignment = 'Center'
  $fmt.LineAlignment = 'Center'
  $text = New-Object System.Drawing.SolidBrush(
    [System.Drawing.Color]::FromArgb(150, $mist))
  $g.DrawString($Label.ToUpper(), $font, $text,
    (New-Object System.Drawing.RectangleF(0, 0, $W, $H)), $fmt)

  $file = Join-Path $out $Name
  $bmp.Save($file, $jpeg, $params)

  $g.Dispose(); $bmp.Dispose(); $brush.Dispose(); $glow.Dispose()
  Write-Output ("  {0,-30} {1}x{2}" -f $Name, $W, $H)
}

Write-Output 'Painting placeholders -> public/media/hero/'

New-Plate 'hero-poster.jpg'          2400 1350 $ink  $fern 'placeholder  ·  hero room' 0.74 0.22
New-Plate 'hero-poster-mobile.jpg'   1080 1620 $ink  $fern 'placeholder  ·  hero room' 0.68 0.18
New-Plate 'editorial-room.jpg'       1200 1500 $pine $sage 'editorial'                 0.66 0.20
New-Plate 'decor-vase.jpg'            480  600 $moss $sage 'vase'                      0.70 0.26
New-Plate 'decor-bowl.jpg'            480  600 $ink  $fern 'bowl'                      0.62 0.30
New-Plate 'decor-lamp.jpg'            480  600 $pine $sage 'lamp'                      0.76 0.22
New-Plate 'collection-ceramics.jpg'   560  700 $moss $sage 'ceramics'                  0.70 0.24
New-Plate 'collection-lighting.jpg'   560  700 $pine $fern 'lighting'                  0.72 0.20
New-Plate 'collection-mirrors.jpg'    560  700 $ink  $sage 'mirrors'                   0.66 0.28

Write-Output 'Done. Replace all of these before launch.'
