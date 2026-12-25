$ErrorActionPreference = 'Stop'

function Clean-Text([string]$t) {
  if ([string]::IsNullOrEmpty($t)) { return $t }
  for ($i = 0; $i -lt 5; $i++) {
$t2 = $t -replace '([\u3000-\u9fff\u3400-\u4dbf0-9A-Za-z]) ([\u3000-\u9fff\u3400-\u4dbf0-9A-Za-z])', '$1$2'
    if ($t2 -eq $t) { break }
    $t = $t2
  }
  $t = $t -replace ' ?([，。：；、！？（）《》“”]) ?', '$1'
  $t = $t -replace '([\u3000-\u9fff]) ?~~', '$1~~'
  return ($t -replace '\s+', ' ').Trim()
}

# 1) 清理已回填的 gov_rows.txt 第 6 段
$rowsPath = 'D:\Gpbst\data\gov_rows.txt'
Copy-Item -LiteralPath $rowsPath -Destination ($rowsPath + '.bak-spaceclean') -Force
$lines = Get-Content -LiteralPath $rowsPath -Encoding UTF8
$fixed = 0
$out = foreach ($ln in $lines) {
  if ($ln.Trim().Length -lt 10) { continue }
  $p = $ln -split '\|'
  if ($p.Count -ge 6) {
    $paras = $p[5] -split '~~'
    $np = foreach ($x in $paras) { Clean-Text $x }
    $p[5] = ($np -join '~~')
    $fixed++
    ($p -join '|')
  } else { $ln }
}
Set-Content -LiteralPath $rowsPath -Value $out -Encoding UTF8
Write-Output ('rows_cleaned=' + $fixed)
$sample = (Get-Content -LiteralPath $rowsPath -Encoding UTF8 | Where-Object { $_ -like '*羊头山石窟*' } | Select-Object -First 1)
$sp = $sample -split '\|'
Write-Output ('sample_fields=' + $sp.Count + ' body_len=' + $sp[5].Length)
Write-Output ($sp[5].Substring(0, [Math]::Min(120, $sp[5].Length)))

# 2) 抓取脚本也加同样的清理（后续新增条目直接干净）
$f = 'D:\Gpbst\_tools\daily_update.ps1'
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
Copy-Item -LiteralPath $f -Destination ($f + '.bak-clean-' + $stamp) -Force
$src = (Get-Content -LiteralPath $f -Raw).Replace("`r`n", "`n")
$anchor = @'
        $tx = ($tx -replace '\|', ' ')
'@
if (-not $src.Contains($anchor.Trim())) { throw 'ps1 clean anchor missing' }
$add = @'
        $tx = ($tx -replace '\|', ' ')
        for ($ci = 0; $ci -lt 5; $ci++) {
          $t2 = $tx -replace '([\u3000-\u9fff\u3400-\u4dbf]) ([\u3000-\u9fff\u3400-\u4dbf])', '$1$2'
          if ($t2 -eq $tx) { break }
          $tx = $t2
        }
        $tx = $tx -replace ' ?([，。：；、！？（）《》“”]) ?', '$1'
'@
$src = $src.Replace($anchor.Trim(), $add.Trim())
Set-Content -LiteralPath $f -Value $src -Encoding UTF8 -NoNewline
$errs = $null
[void][System.Management.Automation.Language.Parser]::ParseFile($f, [ref]$null, [ref]$errs)
if ($errs -and $errs.Count -gt 0) { Write-Output ('PARSE_ERRORS=' + $errs.Count); $errs | ForEach-Object { $_.Message } } else { Write-Output 'PS1_PARSE_OK' }
