$ErrorActionPreference = 'Continue'
$full = Get-Content -LiteralPath 'D:\Gpbst\_tools\gp_full.json' -Raw -Encoding UTF8 | ConvertFrom-Json
$pageCols = @('历史人文','风物民俗','高平故事','地名故事','作品文苑','市政府文件','市政府办文件','政务动态','基层动态','视点观察')
$sel = $full | Where-Object { $pageCols -contains $_.c } | Sort-Object d -Descending

$sb = New-Object System.Text.StringBuilder
[void]$sb.AppendLine("  /* ===== 高平市人民政府网原文归档：栏目|日期|地址|标题|摘要 ===== */")
[void]$sb.AppendLine("  var GOVRAW=[")
$i = 0
foreach ($x in $sel) {
  $i++
  $hostCode = if ($x.u -match '^https://xxgk\.sxgp\.gov\.cn') { 'x' } else { 'w' }
  $path = $x.u -replace '^https?://[^/]+', ''
  $t = ($x.t -replace '[|\r\n]', ' ').Trim()
  $s = ($x.s -replace '[|\r\n]', ' ').Trim()
  if ($s.Length -gt 70) { $s = $s.Substring(0, 70) }
  $sep = if ($i -lt $sel.Count) { "," } else { "" }
  [void]$sb.AppendLine('    "' + $x.c + '|' + $x.d + '|' + $hostCode + $path + '|' + $t + '|' + $s + '"' + $sep)
}
[void]$sb.AppendLine("  ];")
Set-Content -LiteralPath 'D:\Gpbst\_tools\gov_snippet2.js' -Value $sb.ToString() -Encoding UTF8
Write-Output ("rows=" + $sel.Count + " snippetKB=" + [math]::Round((Get-Item 'D:\Gpbst\_tools\gov_snippet2.js').Length/1KB))

