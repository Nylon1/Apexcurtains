$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'commercial-baseline-validation.ps1')
$since = [datetimeoffset]'2026-11-28T00:00:00Z'; $until = $since.AddDays(1)
$filter = 'test baseline filter'
function New-Fixture {
    [pscustomobject]@{
        query = [pscustomobject]@{metric='vercel.request.count';aggregation='sum';groupBy=@('request_path');granularity=@{days=1};startTime=$since.ToString('o');endTime=$until.ToString('o');filter="($filter) and (environment eq 'production')"}
        summary = @([pscustomobject]@{request_path='/';vercel_request_count_sum=100},[pscustomobject]@{request_path='/api/send-lead';vercel_request_count_sum=3})
        data = @([pscustomobject]@{timestamp=$since.ToString('o');request_path='/';vercel_request_count_sum=100},[pscustomobject]@{timestamp=$since.ToString('o');request_path='/api/send-lead';vercel_request_count_sum=3})
    }
}
function Read-Fixture($value) { ConvertFrom-ApexBaselineMetrics -Metrics $value -Since $since -Until $until -Filter $filter }
function Reject($label, $value) {
    $rejected = $false
    try { Read-Fixture $value | Out-Null } catch { $rejected = $true }
    if (-not $rejected) { throw "Failed: $label was accepted" }
    Write-Output "PASS $label"
}
$good = Read-Fixture (New-Fixture)
if ($good.AcceptedSubmissions -ne 3 -or $good.GuidedStarts -ne 0) { throw 'Valid count or absent-event zero handling failed.' }
Write-Output 'PASS valid complete interval and absent-event zero'
$x=New-Fixture; $x.query.filter='preview'; Reject 'wrong environment/filter' $x
$x=New-Fixture; $x.query.endTime=$until.AddDays(1).ToString('o'); Reject 'wrong reporting interval' $x
$x=New-Fixture; $x.summary[1].vercel_request_count_sum=4; Reject 'detail/summary mismatch' $x
$x=New-Fixture; $x.summary[1].vercel_request_count_sum=-3; Reject 'negative count' $x
$x=New-Fixture; $x.summary[1].vercel_request_count_sum='3'; Reject 'string count' $x
$x=New-Fixture; $x.summary[1].vercel_request_count_sum=$null; Reject 'null count' $x
$x=New-Fixture; $x.summary+= $x.summary[0]; Reject 'duplicate summary' $x
$x=New-Fixture; $x.data+= $x.data[0]; Reject 'duplicate daily bucket' $x
$x=New-Fixture; $x.summary[0].vercel_request_count_sum=0; $x.data[0].vercel_request_count_sum=0; Reject 'missing positive coverage' $x
$x=New-Fixture; $x.query.metric='analytics_pageview.count'; Reject 'wrong metric' $x
$x=New-Fixture; $x.summary[1].request_path='/api/other'; Reject 'unexpected path' $x
$x=New-Fixture; $x.data=$null; Reject 'missing detail' $x
$x=New-Fixture; $x | Add-Member NoteProperty error @{code='query_timeout'}; Reject 'provider error' $x
