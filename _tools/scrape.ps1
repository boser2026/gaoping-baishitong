$ErrorActionPreference = 'Continue'
$ProgressPreference = 'SilentlyContinue'
$cols = @(
  @{p='xwzx_358/zwdt_362'; n='政务动态'}, @{p='xwzx_358/jcdt_363'; n='基层动态'},
  @{p='xwzx_358/jcdt_366'; n='晋城动态'}, @{p='xwzx_358/sxdt_365'; n='山西动态'},
  @{p='xwzx_358/gwyyw_364'; n='国务院要闻'}, @{p='xwzx_358/bdsp_367'; n='本地视频'},
  @{p='xwzx_358/wjsd_1324'; n='视点观察'}, @{p='xwzx_358/gwywj_1326'; n='国务院文件'},
  @{p='xwzx_358/szfwj_1327'; n='市政府文件'},
  @{p='xxgk/gsgg_382'; n='公示公告'}, @{p='xxgk/rsxx_383'; n='人事信息'},
  @{p='xxgk/zcjd_384'; n='政策解读'}, @{p='xxgk/zxgk_1325'; n='最新公开'},
  @{p='zjgp/lsrw_426'; n='历史人文'}, @{p='zjgp/fjms_425'; n='风物民俗'},
  @{p='zjgp/gpgs_427'; n='高平故事'}, @{p='zjgp/dmgp_423'; n='地名故事'},
  @{p='zjgp/zpwy_424'; n='作品文苑'}, @{p='zjgp/dlgk_420'; n='地理概况'},
  @{p='zjgp/xzqh_422'; n='行政区划'}, @{p='zjgp/zrzy_421'; n='自然资源'}
)
$base = 'https://www.sxgp.gov.cn/'
$out = New-Object System.Collections.ArrayList
$seen = @{}
$pages = 10

foreach ($c in $cols) {
  for ($i = 0; $i -lt $pages; $i++) {
    $suffix = if ($i -eq 0) { 'index.shtml' } else { "index_$i.shtml" }
    $url = $base + $c.p + '/' + $suffix
    try {
      $r = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 25
      if ($r.StatusCode -ne 200) { continue }
      $h = [Text.Encoding]::UTF8.GetString($r.RawContentStream.ToArray())
    } catch { continue }
    $blocks = [regex]::Matches($h, '(?s)<li[^>]*>(.*?)</li>')
    $found = 0
    foreach ($b in $blocks) {
      $t = $b.Groups[1].Value
      $m = [regex]::Match($t, 'href="(\.?/?\d{6}/t(\d{4})(\d{2})(\d{2})_(\d+)\.shtml)"[^>]*?(?:title="([^"]*)")?[^>]*>(.*?)</a>')
      if (-not $m.Success) { continue }
      $href = $m.Groups[1].Value -replace '^\./', ''
      $title = $m.Groups[6].Value
      if ([string]::IsNullOrWhiteSpace($title)) { $title = ($m.Groups[7].Value -replace '<[^>]+>', '') }
      $title = ($title -replace '\s+', ' ').Trim()
      if ($title.Length -lt 4) { continue }
      $date = "$($m.Groups[2].Value)-$($m.Groups[3].Value)-$($m.Groups[4].Value)"
      $full = $base + $c.p + '/' + $href
      if ($seen.ContainsKey($full)) { continue }
      $seen[$full] = 1
      [void]$out.Add([pscustomobject]@{ c = $c.n; t = $title; d = $date; u = $full })
      $found++
    }
    if ($found -eq 0) { break }
  }
  Write-Output ("{0} done, total={1}" -f $c.n, $out.Count)
}
$out | ConvertTo-Json -Depth 3 | Set-Content -LiteralPath 'D:\Gpbst\_tools\gp_index.json' -Encoding UTF8
Write-Output ("TOTAL=" + $out.Count)
