$ErrorActionPreference = 'Stop'
$f = 'D:\Gpbst\_tools\daily_update.ps1'
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
Copy-Item -LiteralPath $f -Destination ($f + '.bak-' + $stamp) -Force
$c = Get-Content -LiteralPath $f -Raw

$old1 = @'
-Uri ($bp + $path + '/' + $suffix)
'@
$new1 = @'
-Uri ($bp.TrimEnd('/') + '/' + $path.TrimStart('/') + '/' + $suffix)
'@
if (-not $c.Contains($old1.Trim())) { throw 'anchor1 not found' }
$c = $c.Replace($old1.Trim(), $new1.Trim())

$old2 = @'
catch { continue }
'@
$new2 = @'
catch { $script:badPages++; Write-Output ('  FETCH_ERR ' + $name + '/' + $suffix + ' ' + $_.Exception.Message); continue }
'@
if (-not $c.Contains($old2.Trim())) { throw 'anchor2 not found' }
$c = $c.Replace($old2.Trim(), $new2.Trim())

$anchor3 = 'function Scrape-New($bp, $path, $name, $pages, $known) {'
if (-not $c.Contains($anchor3)) { throw 'anchor3 not found' }
$c = $c.Replace($anchor3, ('$script:badPages = 0' + "`r`n`r`n" + $anchor3))

$anchor4 = 'if ($newRows.Count -eq 0) {'
if (-not $c.Contains($anchor4)) { throw 'anchor4 not found' }
$guard = @'
if ($script:badPages -ge 10) { Write-Output 'FETCH_FAIL all columns unreachable'; exit 2 }
if ($script:badPages -gt 0) { Write-Output ('WARN_PARTIAL failed_cols=' + $script:badPages) }

'@
$c = $c.Replace($anchor4, $guard.Replace("`r`n", "`n").Replace("`n", "`r`n") + $anchor4)

Set-Content -LiteralPath $f -Value $c -Encoding UTF8 -NoNewline
Write-Output 'PATCHED'
Select-String -LiteralPath $f -Pattern 'TrimEnd|FETCH_ERR|FETCH_FAIL|WARN_PARTIAL' | ForEach-Object { $_.LineNumber.ToString() + ': ' + $_.Line.Trim() }
