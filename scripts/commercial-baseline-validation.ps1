function ConvertFrom-ApexBaselineMetrics {
    [CmdletBinding()]
    param([Parameter(Mandatory)]$Metrics, [Parameter(Mandatory)][datetimeoffset]$Since, [Parameter(Mandatory)][datetimeoffset]$Until, [Parameter(Mandatory)][string]$Filter)
    $expected = @('/', '/api/send-lead', '/api/enquiry-count/guided-start', '/api/enquiry-count/planner-start', '/api/enquiry-count/guided-complete', '/api/enquiry-count/planner-complete')
    if ($Metrics.error -or -not $Metrics.query -or $null -eq $Metrics.summary -or $null -eq $Metrics.data) { throw 'Incomplete or failed metrics response. Counts remain unavailable.' }
    $query = $Metrics.query
    if ($query.metric -ne 'vercel.request.count' -or $query.aggregation -ne 'sum' -or @($query.groupBy).Count -ne 1 -or $query.groupBy[0] -ne 'request_path' -or $query.granularity.days -ne 1) { throw 'Unexpected metrics definition.' }
    if ([datetimeoffset]$query.startTime -ne $Since -or [datetimeoffset]$query.endTime -ne $Until) { throw 'Metrics interval does not match the requested interval.' }
    if ($query.filter -ne "($Filter) and (environment eq 'production')") { throw 'Metrics filter does not match the production baseline definition.' }
    $totals = @{}; $detailTotals = @{}; $seen = @{}; $coverage = @{}
    foreach ($row in $Metrics.summary) {
        if ($row.request_path -notin $expected -or $totals.ContainsKey($row.request_path)) { throw 'Unexpected or duplicate summary path.' }
        $value = $row.vercel_request_count_sum
        if ($null -eq $value -or $value -is [string] -or $value -is [bool] -or $value -lt 0 -or $value -ne [math]::Floor($value)) { throw 'Invalid summary count.' }
        $totals[$row.request_path] = [long]$value
    }
    foreach ($row in $Metrics.data) {
        $stamp = [datetimeoffset]$row.timestamp
        $key = "$($stamp.UtcDateTime.ToString('o'))|$($row.request_path)"
        if ($row.request_path -notin $expected -or $stamp -lt $Since -or $stamp -ge $Until -or $stamp.UtcDateTime.TimeOfDay.Ticks -ne 0 -or $seen.ContainsKey($key)) { throw 'Unexpected or duplicate daily bucket.' }
        $seen[$key] = $true
        $value = $row.vercel_request_count_sum
        if ($null -eq $value -or $value -is [string] -or $value -is [bool] -or $value -lt 0 -or $value -ne [math]::Floor($value)) { throw 'Invalid daily count.' }
        $detailTotals[$row.request_path] += [long]$value
        if ($row.request_path -eq '/' -and $value -gt 0) { $coverage[$stamp.UtcDateTime.ToString('yyyy-MM-dd')] = $true }
    }
    foreach ($path in $expected) {
        if ([long]$totals[$path] -ne [long]$detailTotals[$path]) { throw 'Summary and daily totals disagree.' }
    }
    for ($day = $Since; $day -lt $Until; $day = $day.AddDays(1)) {
        if (-not $coverage.ContainsKey($day.UtcDateTime.ToString('yyyy-MM-dd'))) { throw 'Missing successful homepage coverage for a requested day. Counts remain unavailable.' }
    }
    [pscustomobject]@{
        FromUTC = $Since.UtcDateTime.ToString('u'); ToUTC = $Until.UtcDateTime.ToString('u')
        GuidedStarts = [long]$totals['/api/enquiry-count/guided-start']
        PlannerStarts = [long]$totals['/api/enquiry-count/planner-start']
        GuidedConsentedCompletions = [long]$totals['/api/enquiry-count/guided-complete']
        PlannerConsentedCompletions = [long]$totals['/api/enquiry-count/planner-complete']
        AcceptedSubmissions = [long]$totals['/api/send-lead']
    }
}
