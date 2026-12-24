$ErrorActionPreference = 'Continue'
$full = Get-Content -LiteralPath 'D:\Gpbst\_tools\gp_full.json' -Raw -Encoding UTF8 | ConvertFrom-Json
New-Item -ItemType Directory -Force -Path 'D:\Gpbst\data' | Out-Null

# 1) 全量 CSV（含摘要）
$rows = foreach ($i in $full) {
  [pscustomobject]@{ 栏目 = $i.c; 日期 = $i.d; 标题 = $i.t; 链接 = $i.u; 摘要 = $i.s }
}
$rows | Sort-Object 栏目, 日期 -Descending | Export-Csv -LiteralPath 'D:\Gpbst\data\高平政府网归档-全量.csv' -NoTypeInformation -Encoding UTF8
Write-Output ("csv rows=" + $rows.Count)

# 2) 页面用内嵌索引（标题级，按栏目挑选，最新在前）
$pageCols = @('历史人文','风物民俗','高平故事','地名故事','作品文苑','市政府文件','市政府办文件','政务动态','基层动态','视点观察')
$sel = $full | Where-Object { $pageCols -contains $_.c }
$lines = foreach ($i in ($sel | Sort-Object d -Descending)) {
  $hostCode = if ($i.u -match '^https://xxgk\.sxgp\.gov\.cn') { 'x' } else { 'w' }
  $path = $i.u -replace '^https?://[^/]+', ''
  $t = $i.t -replace '[|\r\n]', ' '
  "{0}|{1}|{2}{3}|{4}" -f $i.c, $i.d, $hostCode, $path, $t
}
$raw = $lines -join "`n"
Set-Content -LiteralPath 'D:\Gpbst\_tools\govraw.txt' -Value $raw -Encoding UTF8 -NoNewline
$bytes = (Get-Item 'D:\Gpbst\_tools\govraw.txt').Length
Write-Output ("rows=" + $lines.Count + " bytes=" + $bytes)
