[CmdletBinding()]
param(
    [Parameter(Mandatory)][datetimeoffset]$Since,
    [Parameter(Mandatory)][datetimeoffset]$Until,
    [string]$ArchiveDirectory = (Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) 'ApexCurtains/commercial-baseline')
)
$ErrorActionPreference = 'Stop'
if ($Until -le $Since -or $Until -gt [datetimeoffset]::UtcNow) { throw 'Choose a completed reporting interval.' }
if ($Since.UtcDateTime.TimeOfDay.Ticks -ne 0 -or $Until.UtcDateTime.TimeOfDay.Ticks -ne 0) { throw 'Choose complete UTC days for this GMT baseline.' }
if ($Since -lt [datetimeoffset]'2026-11-28T00:00:00Z') { throw 'The customer baseline begins on 28 November; earlier counts include release QA.' }
. (Join-Path $PSScriptRoot 'commercial-baseline-validation.ps1')
$paths = @('guided-start', 'planner-start', 'guided-complete', 'planner-complete')
$countPaths = ($paths | ForEach-Object { "request_path eq '/api/enquiry-count/$_'" }) -join ' or '
$filter = "(($countPaths) and http_status eq 204 and request_method eq 'POST') or (request_path eq '/api/send-lead' and http_status eq 200 and request_method eq 'POST') or (request_path eq '/' and http_status eq 200 and request_method eq 'GET')"
$cli = if ($IsWindows -or $env:OS -eq 'Windows_NT') { 'vercel.cmd' } else { 'vercel' }
$run = Join-Path ([IO.Path]::GetFullPath($ArchiveDirectory)) ("{0}-{1}" -f [datetimeoffset]::UtcNow.ToString('yyyyMMddTHHmmssfffZ'), [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $run -Force | Out-Null
$manifest = [ordered]@{
    SchemaVersion = 1; CollectedAtUTC = [datetimeoffset]::UtcNow.ToString('o'); FromUTC = $Since.ToString('o'); ToUTC = $Until.ToString('o')
    Project = 'apexcurtains-43nc'; Scope = 'hamzas-projects-4ef62f35'; Environment = 'production'; Filter = $filter
    Definition = 'Optional action counts and raw successful shared endpoint responses; not unique enquiries or orders.'
    Status = 'collecting'; RawSHA256 = $null; Error = $null
}
try {
    $result = & $cli metrics vercel.request.count --project apexcurtains-43nc --scope hamzas-projects-4ef62f35 --prod --since $Since.UtcDateTime.ToString('o') --until $Until.UtcDateTime.ToString('o') --granularity 1d --group-by request_path --filter $filter --limit 6 --json 2> (Join-Path $run 'cli-stderr.txt')
    $exitCode = $LASTEXITCODE
    $raw = $result -join [Environment]::NewLine
    $rawPath = Join-Path $run 'metrics.json'
    [IO.File]::WriteAllText($rawPath, $raw)
    $manifest.RawSHA256 = (Get-FileHash -LiteralPath $rawPath -Algorithm SHA256).Hash
    if ($exitCode -ne 0) { throw 'Vercel could not retrieve this reporting interval.' }
    $counts = ConvertFrom-ApexBaselineMetrics -Metrics ($raw | ConvertFrom-Json) -Since $Since -Until $Until -Filter $filter
    $counts | Export-Csv -LiteralPath (Join-Path $run 'counts.csv') -NoTypeInformation -Encoding utf8
    $manifest.Status = 'verified'
} catch {
    $manifest.Status = 'failed'; $manifest.Error = $_.Exception.Message
    throw
} finally {
    $manifest | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath (Join-Path $run 'manifest.json') -Encoding utf8
}
Write-Verbose "Baseline evidence saved to $run"
$counts
