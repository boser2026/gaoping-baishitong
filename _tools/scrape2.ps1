$ErrorActionPreference = 'Continue'
$ProgressPreference = 'SilentlyContinue'
$ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36'

function Get-Html($url) {
  try {
    $r = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 25 -Headers @{ 'User-Agent' = $ua }
    if ($r.StatusCode -ne 200) { return $null }
    return [Text.Encoding]::UTF8.GetString($r.RawContentStream.ToArray())
  } catch { return $null }
}

$out = New-Object System.Collections.ArrayList
$seen = @{}

function Crawl($hst, $path, $name, $pages) {
  for ($i = 0; $i -lt $pages; $i++) {
    $suffix = if ($i -eq 0) { 'index.shtml' } else { "index_$i.shtml" }
    $h = Get-Html ($hst + $path + '/' + $suffix)
    if (-not $h) { continue }
    $ms = [regex]::Matches($h, 'href="([^"]*?)(\d{6})/t(\d{4})(\d{2})(\d{2})_(\d+)\.shtml"[^>]*>([^<]{4,80})')
    $f = 0
    foreach ($m in $ms) {
      $u = $hst + $path + '/' + $m.Groups[2].Value + '/t' + $m.Groups[3].Value + $m.Groups[4].Value + $m.Groups[5].Value + '_' + $m.Groups[6].Value + '.shtml'
      if ($seen.ContainsKey($u)) { continue }
      $title = ($m.Groups[7].Value -replace '<[^>]+>', '' -replace '&nbsp;', ' ' -replace '\s+', ' ').Trim()
      if ($title.Length -lt 4) { continue }
      $seen[$u] = 1
      [void]$out.Add([pscustomobject]@{ c = $name; t = $title; d = "$($m.Groups[3].Value)-$($m.Groups[4].Value)-$($m.Groups[5].Value)"; u = $u })
      $f++
    }
    if ($f -eq 0) { break }
  }
  Write-Output ("{0}: total={1}" -f $name, $out.Count)
}

$www = 'https://www.sxgp.gov.cn'
$cols = @(
  @('xwzx_358/zwdt_362', '政务动态'), @('xwzx_358/jcdt_363', '基层动态'),
  @('xwzx_358/jcdt_366', '晋城动态'), @('xwzx_358/sxdt_365', '山西动态'),
  @('xwzx_358/wjsd_1324', '视点观察'), @('xwzx_358/szfwj_1327', '市政府文件'),
  @('xwzx_358/gwywj_1326', '国务院文件'), @('xwzx_358/bdsp_367', '本地视频'),
  @('zjgp/lsrw_426', '历史人文'), @('zjgp/fjms_425', '风物民俗'),
  @('zjgp/gpgs_427', '高平故事'), @('zjgp/dmgp_423', '地名故事'),
  @('zjgp/zpwy_424', '作品文苑')
)
foreach ($c in $cols) { Crawl $www ('/' + $c[0]) $c[1] 12 }

$xg = 'https://xxgk.sxgp.gov.cn'
$xcols = @(
  @('/gpsrmzf/fdzdgknr/fgwj/szfbdswj_gp', '市政府办文件'),
  @('/gpsrmzf/fdzdgknr/fgwj/zfwj_gp', '市政府文件'),
  @('/gpsrmzf/fdzdgknr/ghjh/zxgh_gp', '专项规划'),
  @('/gpsrmzf/fdzdgknr/tjxx/tjgb_gp', '统计公报'),
  @('/gpsrmzf/fdzdgknr/rsxx/rsrm_gp', '人事任免'),
  @('/gpsrmzf/fdzdgknr/zcjd_gp', '政策解读')
)
foreach ($c in $xcols) { Crawl $xg $c[0] $c[1] 8 }

$out | ConvertTo-Json -Depth 3 | Set-Content -LiteralPath 'D:\Gpbst\_tools\gp_index2.json' -Encoding UTF8
Write-Output ("TOTAL=" + $out.Count)

