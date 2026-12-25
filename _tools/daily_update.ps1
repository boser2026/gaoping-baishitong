$ErrorActionPreference = 'Continue'
$root = 'D:\Gpbst'
$rowsFile = Join-Path $root 'data\gov_rows.txt'

# 若无行文件，则由已抓取的 gp_full.json 初始化
if (-not (Test-Path $rowsFile)) {
  $full = Get-Content -LiteralPath (Join-Path $root '_tools\gp_full.json') -Raw -Encoding UTF8 | ConvertFrom-Json
  $cols = @('历史人文','风物民俗','高平故事','地名故事','作品文苑','市政府文件','市政府办文件','政务动态','基层动态','视点观察')
  $lines = foreach ($x in ($full | Where-Object { $cols -contains $_.c })) {
    $hostCode = if ($x.u -match '^https://xxgk\.sxgp\.gov\.cn') { 'x' } else { 'w' }
    $path = $x.u -replace '^https?://[^/]+', ''
    $t = ($x.t -replace '[|\r\n]', ' ').Trim()
    $s = ($x.s -replace '[|\r\n]', ' ').Trim()
    if ($s.Length -gt 70) { $s = $s.Substring(0, 70) }
    "$($x.c)|$($x.d)|$hostCode$path|$t|$s"
  }
  Set-Content -LiteralPath $rowsFile -Value ($lines -join "`n") -Encoding UTF8 -NoNewline
  Write-Output ("init rows=" + $lines.Count)
}

$script:badPages = 0

function Scrape-New($bp, $path, $name, $pages, $known) {
  $found = @()
  for ($i = 0; $i -lt $pages; $i++) {
    $suffix = if ($i -eq 0) { 'index.shtml' } else { "index_$i.shtml" }
    try {
      $r = Invoke-WebRequest -Uri ($bp.TrimEnd('/') + '/' + $path.TrimStart('/') + '/' + $suffix) -UseBasicParsing -TimeoutSec 25
      $h = [Text.Encoding]::UTF8.GetString($r.RawContentStream.ToArray())
    } catch { $script:badPages++; Write-Output ('  FETCH_ERR ' + $name + '/' + $suffix + ' ' + $_.Exception.Message); continue }
    $ms = [regex]::Matches($h, 'href="([^"]*?)(\d{6})/t(\d{4})(\d{2})(\d{2})_(\d+)\.shtml"[^>]*>([^<]{4,80})')
    $f = 0
    foreach ($m in $ms) {
      $code = if ($bp -match 'xxgk') { 'x' } else { 'w' }
      $p = '/' + $path.TrimStart('/') + '/' + $m.Groups[2].Value + '/t' + $m.Groups[3].Value + $m.Groups[4].Value + $m.Groups[5].Value + '_' + $m.Groups[6].Value + '.shtml'
      if ($known.ContainsKey($p)) { continue }
      $title = ($m.Groups[7].Value -replace '<[^>]+>', '' -replace '&nbsp;', ' ' -replace '\s+', ' ').Trim()
      if ($title.Length -lt 4) { continue }
      $found += [pscustomobject]@{ c = $name; d = "$($m.Groups[3].Value)-$($m.Groups[4].Value)-$($m.Groups[5].Value)"; key = $p; t = $title; host = $code }
      $f++
    }
    if ($f -eq 0) { break }
  }
  return $found
}

function Get-Summary($url) {
  try {
    $r = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 20
    $h = [Text.Encoding]::UTF8.GetString($r.RawContentStream.ToArray())
    $m = [regex]::Match($h, '(?is)<meta[^>]+name="(?:description|Description)"[^>]+content="([^"]{20,400})"')
    if (-not $m.Success) { $m = [regex]::Match($h, '(?is)<meta[^>]+content="([^"]{20,400})"[^>]+name="(?:description|Description)"') }
    $s = ''
    if ($m.Success) { $s = $m.Groups[1].Value }
    if ($s.Length -lt 20) {
      $body = [regex]::Match($h, '(?s)<div[^>]+class="[^"]*(?:content|article|TRS_Editor|view)[^"]*"[^>]*>(.*?)</div>')
      if ($body.Success) {
        $ps = [regex]::Matches($body.Groups[1].Value, '(?s)<p[^>]*>(.*?)</p>')
        $buf = ''
        foreach ($p in $ps) {
          $tx = ($p.Groups[1].Value -replace '<[^>]+>', '' -replace '&nbsp;', ' ' -replace '\s+', ' ').Trim()
          if ($tx.Length -gt 15) { $buf += $tx }
          if ($buf.Length -gt 90) { break }
        }
        $s = $buf
      }
    }
    $s = ($s -replace '<[^>]+>', '' -replace '&nbsp;', ' ' -replace '\s+', ' ').Trim()
    if ($s.Length -gt 70) { $s = $s.Substring(0, 70) }
    $bd = ''
    $bm = [regex]::Match($h, '(?s)<div[^>]+class="[^"]*(?:content|article|TRS_Editor|view)[^"]*"[^>]*>(.*?)</div>')
    if ($bm.Success) {
      $pl = @(); $blen = 0; $btr = $false
      foreach ($pm in [regex]::Matches($bm.Groups[1].Value, '(?s)<p[^>]*>(.*?)</p>')) {
        $tx = ($pm.Groups[1].Value -replace '<[^>]+>', '' -replace '&nbsp;', ' ' -replace '\s+', ' ').Trim()
        $tx = ($tx -replace '\|', ' ')
        for ($ci = 0; $ci -lt 5; $ci++) {
          $t2 = $tx -replace '([\u3000-\u9fff\u3400-\u4dbf]) ([\u3000-\u9fff\u3400-\u4dbf])', '$1$2'
          if ($t2 -eq $tx) { break }
          $tx = $t2
        }
        $tx = $tx -replace ' ?([，。：；、！？（）《》“”]) ?', '$1'
        for ($ci = 0; $ci -lt 5; $ci++) {
          $t2 = $tx -replace '([\u3000-\u9fff\u3400-\u4dbf0-9A-Za-z]) ([\u3000-\u9fff\u3400-\u4dbf0-9A-Za-z])', '$1$2'
          if ($t2 -eq $tx) { break }
          $tx = $t2
        }
        $tx = $tx -replace ' ?([，。：；、！？（）《》“”]) ?', '$1'
        if ($tx.Length -lt 8) { continue }
        if ($blen + $tx.Length -gt 900) { $r2 = 900 - $blen; if ($r2 -gt 40) { $pl += ($tx.Substring(0, $r2) + '……') }; $btr = $true; break }
        $pl += $tx; $blen += $tx.Length
      }
      if ($pl.Count -gt 0) {
        if (-not $btr) { $pl += '（全文完，出处原文含配图）' } else { $pl += '（后略，完整原文见下方出处链接）' }
        $bd = ($pl -join '~~')
      }
    }
    return [pscustomobject]@{ s = $s; b = $bd }
  } catch { return [pscustomobject]@{ s = ''; b = '' } }
}

$existing = Get-Content -LiteralPath $rowsFile -Raw -Encoding UTF8
$rowList = $existing -split "`n"
$known = @{}
foreach ($ln in $rowList) {
  $parts = $ln -split '\|'
  if ($parts.Count -ge 3) { $known[$parts[2].Substring(1)] = 1 }
}
Write-Output ("known=" + $known.Count)

$www = 'https://www.sxgp.gov.cn'
$xg = 'https://xxgk.sxgp.gov.cn'
$cols = @(
  @($www, 'xwzx_358/zwdt_362', '政务动态'), @($www, 'xwzx_358/jcdt_363', '基层动态'),
  @($www, 'xwzx_358/wjsd_1324', '视点观察'), @($www, 'xwzx_358/szfwj_1327', '市政府文件'),
  @($www, 'zjgp/lsrw_426', '历史人文'), @($www, 'zjgp/fjms_425', '风物民俗'),
  @($www, 'zjgp/gpgs_427', '高平故事'), @($www, 'zjgp/dmgp_423', '地名故事'),
  @($www, 'zjgp/zpwy_424', '作品文苑'),
  @($xg, '/gpsrmzf/fdzdgknr/fgwj/szfbdswj_gp', '市政府办文件')
)

$newRows = @()
foreach ($c in $cols) {
  $items = Scrape-New $c[0] $c[1] $c[2] 2 $known
  foreach ($it in $items) {
    $known[$it.key] = 1
    $url = $(if ($it.host -eq 'x') { $xg } else { $www }) + $it.key
    $sb = Get-Summary $url
    $s = $sb.s; $bd = $sb.b
    $newRows += "$($it.c)|$($it.d)|$($it.host)$($it.key)|$($it.t)|$s|$bd"
  }
}

if ($script:badPages -ge 10) { Write-Output 'FETCH_FAIL all columns unreachable'; exit 2 }
if ($script:badPages -gt 0) { Write-Output ('WARN_PARTIAL failed_cols=' + $script:badPages) }
if ($newRows.Count -eq 0) {
  Write-Output 'NO_NEW'
} else {
  Add-Content -LiteralPath $rowsFile -Value ("`n" + ($newRows -join "`n")) -Encoding UTF8
  Write-Output ("NEW=" + $newRows.Count)
  $newRows | ForEach-Object { "  " + ($_ -split '\|')[3] }
}

# 重建页面内嵌 GOVRAW（按日期倒序）
$all = (Get-Content -LiteralPath $rowsFile -Raw -Encoding UTF8) -split "`n" | Where-Object { $_.Trim().Length -gt 10 }
$sorted = $all | Sort-Object { ($_ -split '\|')[1] } -Descending
$sb = New-Object System.Text.StringBuilder
[void]$sb.AppendLine("  /* ===== 高平市人民政府网原文归档：栏目|日期|地址|标题|摘要 ===== */")
[void]$sb.AppendLine("  var GOVRAW=[")
for ($i = 0; $i -lt $sorted.Count; $i++) {
  $l = $sorted[$i].Replace('\', '\\').Replace('"', '\"').Trim()
  $sep = if ($i -lt $sorted.Count - 1) { ',' } else { '' }
  [void]$sb.AppendLine('    "' + $l + '"' + $sep)
}
[void]$sb.AppendLine("  ];")

$htmlPath = Join-Path $root '高平百事通.html'
$h = Get-Content -LiteralPath $htmlPath -Raw
$startMarker = '  /* ===== 高平市人民政府网原文归档：栏目|日期|地址|标题|摘要 ===== */'
$endMarker = '  var GOVHOST'
$si = $h.IndexOf($startMarker); $ei = $h.IndexOf($endMarker)
if ($si -lt 0 -or $ei -lt 0) { Write-Output 'MARKER_MISSING'; exit 1 }
$h2 = $h.Substring(0, $si) + $sb.ToString() + "`r`n" + $h.Substring($ei)
Set-Content -LiteralPath $htmlPath -Value $h2 -Encoding UTF8 -NoNewline
Write-Output ("rows_total=" + $sorted.Count + " htmlKB=" + [math]::Round((Get-Item $htmlPath).Length / 1KB))

