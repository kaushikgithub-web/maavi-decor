# ---------------------------------------------------------------------------
# Asset fetcher — Core tier only.
#
# Pulls licensed Pexels stills into app/assets/. These are Core-tier stand-ins
# per §6.2 of the architecture: they let every section ship on schedule while
# the commissioned shoots (P0–P3 in §6.1) are produced. Replace them, don't
# extend them.
#
#   pwsh scripts/fetch-assets.ps1 -Manifest scripts/manifest/collections.psd1
# ---------------------------------------------------------------------------

param(
  [Parameter(Mandatory = $true)][string]$Manifest,
  [int]$Width = 2000
)

$ErrorActionPreference = 'Stop'
$spec = Import-PowerShellDataFile (Resolve-Path $Manifest)
$dest = Join-Path $PSScriptRoot ('..\' + $spec.Dest)
New-Item -ItemType Directory -Force -Path $dest | Out-Null

foreach ($item in $spec.Items) {
  $out = Join-Path $dest ($item.File + '.jpg')
  if (Test-Path $out) { Write-Output ("  skip  {0}" -f $item.File); continue }

  $url = "https://images.pexels.com/photos/$($item.Id)/pexels-photo-$($item.Id).jpeg?auto=compress&cs=tinysrgb&w=$Width"
  try {
    Invoke-WebRequest -Uri $url -OutFile $out -MaximumRedirection 5 -TimeoutSec 90 -UseBasicParsing
    Write-Output ("  ok    {0,-26} {1} KB" -f $item.File, [math]::Round((Get-Item $out).Length / 1KB, 1))
  }
  catch {
    Write-Output ("  FAIL  {0}  {1}" -f $item.File, $_.Exception.Message)
  }
}
