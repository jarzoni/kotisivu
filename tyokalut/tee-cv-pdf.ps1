# Tekee sivuston tulostetyyleistä PDF-ansioluettelot:
#   sivusto\Kari-Matti_Pelto_CV.pdf     (suomi,   sivusto\index.html)
#   sivusto\Kari-Matti_Pelto_CV_EN.pdf  (englanti, sivusto\en\index.html)
# Ajetaan automaattisesti paivita.ps1:n alussa, joten PDF:t ovat aina samassa tilassa kuin sivu.
$ErrorActionPreference = 'Stop'
$site = 'G:\Kotisivu\sivusto'

$edge = (Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\msedge.exe' -ErrorAction SilentlyContinue).'(default)'
if (-not $edge -or -not (Test-Path $edge)) { throw 'Microsoft Edgeä ei löytynyt – PDF:ää ei voitu tehdä.' }

# Erillinen väliaikainen profiili, ettei avoinna oleva Edge häiritse
$profDir = Join-Path $env:TEMP 'kotisivu-pdf-profiili'

$jobs = @(
    @{ Html = 'index.html';    Pdf = 'Kari-Matti_Pelto_CV.pdf' },
    @{ Html = 'en\index.html'; Pdf = 'Kari-Matti_Pelto_CV_EN.pdf' }
)
foreach ($job in $jobs) {
    $src = Join-Path $site $job.Html
    if (-not (Test-Path $src)) { continue }
    $pdf    = Join-Path $site $job.Pdf
    $tmpPdf = Join-Path $env:TEMP "kotisivu-$($job.Pdf)"
    Remove-Item $tmpPdf -ErrorAction SilentlyContinue
    $url = ([Uri]$src).AbsoluteUri

    $edgeArgs = @('--headless=new', '--disable-gpu', '--no-first-run', '--no-pdf-header-footer',
                  "--user-data-dir=`"$profDir`"", "--print-to-pdf=`"$tmpPdf`"", $url)
    Start-Process -FilePath $edge -ArgumentList $edgeArgs -Wait -WindowStyle Hidden

    if (-not (Test-Path $tmpPdf) -or (Get-Item $tmpPdf).Length -lt 10000) { throw "PDF:n $($job.Pdf) luonti epäonnistui." }
    Move-Item $tmpPdf $pdf -Force
    Write-Host "  $($job.Pdf) päivitetty ($([math]::Round((Get-Item $pdf).Length / 1KB)) kt)."
}
Remove-Item $profDir -Recurse -Force -ErrorAction SilentlyContinue
