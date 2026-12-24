$ErrorActionPreference = 'Continue'
$ProgressPreference = 'SilentlyContinue'
$ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36'

$idx = Get-Content -LiteralPath 'D:\Gpbst\_tools\gp_index2.json' -Raw -Encoding UTF8 | ConvertFrom-Json
$keepCols = @('历史人文','风物民俗','高平故事','地名故事','作品文苑','政务动态','基层动态','市政府文件','市政府办文件','视点观察')
$items = $idx | Where-Object { $keepCols -contains $_.c }
Write-Output ("to-enrich=" + $items.Count)

$res = $items | ForEach-Object -Parallel {
  $it = $_
  $ua = $using:ua
  $s = ''
  try {
    $r = Invoke-WebRequest -Uri $it.u -UseBasicParsing -TimeoutSec 20 -Headers @{ 'User-Agent' = $ua }
    $h = [Text.Encoding]::UTF8.GetString($r.RawContentStream.ToArray())
    $m = [regex]::Match($h, '(?is)<meta[^>]+name="(?:description|Description)"[^>]+content="([^"]{20,400})"')
    if (-not $m.Success) { $m = [regex]::Match($h, '(?is)<meta[^>]+content="([^"]{20,400})"[^>]+name="(?:description|Description)"') }
    if ($m.Success) { $s = $m.Groups[1].Value }
    if ($s.Length -lt 20) {
      $body = [regex]::Match($h, '(?s)<div[^>]+class="[^"]*(?:content|article|TRS_Editor|view)[^"]*"[^>]*>(.*?)</div>')
      if ($body.Success) {
        $ps = [regex]::Matches($body.Groups[1].Value, '(?s)<p[^>]*>(.*?)</p>')
        $buf = ''
        foreach ($p in $ps) {
          $tx = ($p.Groups[1].Value -replace '<[^>]+>', '' -replace '&nbsp;', ' ' -replace '\s+', ' ').Trim()
          if ($tx.Length -gt 15) { $buf += $tx }
          if ($buf.Length -gt 160) { break }
        }
        $s = $buf
      }
    }
  } catch { }
  $s = ($s -replace '<[^>]+>', '' -replace '&nbsp;', ' ' -replace '&amp;', '&' -replace '&quot;', '"' -replace '\s+', ' ').Trim()
  if ($s.Length -gt 180) { $s = $s.Substring(0, 180) + '…' }
  [pscustomobject]@{ c = $it.c; t = $it.t; d = $it.d; u = $it.u; s = $s }
} -ThrottleLimit 8

$res | ConvertTo-Json -Depth 3 | Set-Content -LiteralPath 'D:\Gpbst\_tools\gp_full.json' -Encoding UTF8
$withS = ($res | Where-Object { $_.s.Length -gt 10 }).Count
Write-Output ("done=" + $res.Count + " withSummary=" + $withS)
