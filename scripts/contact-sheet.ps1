# Builds a single contact sheet from a folder of candidates so art direction
# can be reviewed in one look instead of one file at a time.
param(
  [Parameter(Mandatory = $true)][string]$Source,
  [Parameter(Mandatory = $true)][string]$Out,
  [int]$Cols = 5,
  [int]$Cell = 300
)

Add-Type -AssemblyName System.Drawing
$files = Get-ChildItem $Source -Filter *.jpg | Sort-Object Name
if (-not $files) { Write-Output 'no files'; exit }

$rows = [math]::Ceiling($files.Count / $Cols)
$labelH = 22
$bmp = New-Object System.Drawing.Bitmap(($Cols * $Cell), ($rows * ($Cell + $labelH)))
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.Clear([System.Drawing.Color]::FromArgb(5, 31, 32))
$g.InterpolationMode = 'HighQualityBicubic'
$font = New-Object System.Drawing.Font('Segoe UI', 11)
$brush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(218, 241, 222))

for ($i = 0; $i -lt $files.Count; $i++) {
  $img = [System.Drawing.Image]::FromFile($files[$i].FullName)
  $col = $i % $Cols
  $row = [math]::Floor($i / $Cols)
  $x = $col * $Cell
  $y = $row * ($Cell + $labelH)

  # cover-fit into the cell
  $scale = [math]::Max($Cell / $img.Width, $Cell / $img.Height)
  $w = [int]($img.Width * $scale)
  $h = [int]($img.Height * $scale)
  $g.SetClip((New-Object System.Drawing.Rectangle($x, $y, $Cell, $Cell)))
  $g.DrawImage($img, ($x - ($w - $Cell) / 2), ($y - ($h - $Cell) / 2), $w, $h)
  $g.ResetClip()
  $g.DrawString($files[$i].BaseName, $font, $brush, $x + 4, $y + $Cell + 3)
  $img.Dispose()
}

$bmp.Save($Out, [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $bmp.Dispose()
Write-Output "sheet: $Out  ($($files.Count) images)"
