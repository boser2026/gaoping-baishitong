$ErrorActionPreference = 'Continue'
$rowsPath = 'D:\Gpbst\data\gov_rows.txt'
$www = 'https://www.sxgp.gov.cn'
$xg = 'https://xxgk.sxgp.gov.cn'
$cap = 900

$rows = Get-Content -LiteralPath $rowsPath -Encoding UTF8 | Where-Object { $_.Trim().Length -gt 10 }
Write-Output ('rows=' + $rows.Count)

$res = $rows | ForEach-Object -Parallel {
  $line = $_
  $p = $line -split '\|'
  if ($p.Count -ge 6) { return [pscustomobject]@{ line = $line; filled = 2 } }
  if ($p.Count -lt 4) { return [pscustomobject]@{ line = $line; filled = 0 } }
  $code = $p[2].Substring(0, 1)
  $path = $p[2].Substring(1)
  $base = if ($code -eq 'x') { $using:xg } else { $using:www }
  $u = $base + $path
  $h = $null
  for ($k = 0; $k -lt 2; $k++) {
    try {
      $r = Invoke-WebRequest -Uri $u -UseBasicParsing -TimeoutSec 25
      $h = [Text.Encoding]::UTF8.GetString($r.RawContentStream.ToArray())
      break
    } catch { Start-Sleep 1 }
  }
  if ($null -eq $h) { return [pscustomobject]@{ line = $line; filled = -1 } }
  $m = [regex]::Match($h, '(?s)<div[^>]+class="[^"]*(?:content|article|TRS_Editor|view)[^"]*"[^>]*>(.*?)</div>')
  $parts = New-Object System.Collections.Generic.List[string]
  $len = 0
  $truncated = $false
  if ($m.Success) {
    foreach ($mm in [regex]::Matches($m.Groups[1].Value, '(?s)<p[^>]*>(.*?)</p>')) {
      $t = ($mm.Groups[1].Value -replace '<[^>]+>', '' -replace '&nbsp;', ' ' -replace '\s+', ' ').Trim()
      $t = ($t -replace '|', ' ')
      if ($t.Length -lt 8) { continue }
      if ($len + $t.Length -gt $using:cap) {
        $rest = $using:cap - $len
        if ($rest -gt 40) { $parts.Add($t.Substring(0, $rest) + '……') }
        $truncated = $true
        break
      }
      $parts.Add($t)
      $len += $t.Length
    }
  }
  if ($parts.Count -eq 0) { return [pscustomobject]@{ line = $line; filled = 0 } }
  if (-not $truncated) { $parts.Add('（全文完，出处原文含配图）') } else { $parts.Add('（后略，完整原文见下方出处链接）') }
  return [pscustomobject]@{ line = ($line + '|' + ($parts -join '~~')); filled = 1 }
} -ThrottleLimit 8

$ok = ($res | Where-Object { $_.filled -eq 1 }).Count
$skip = ($res | Where-Object { $_.filled -eq 2 }).Count
$fail = ($res | Where-Object { $_.filled -eq -1 }).Count
$empty = ($res | Where-Object { $_.filled -eq 0 }).Count
Write-Output ("filled=$ok already=$skip failed=$fail empty=$empty")

Copy-Item -LiteralPath $rowsPath -Destination ($rowsPath + '.bak-before-body') -Force
Set-Content -LiteralPath $rowsPath -Value ($res | ForEach-Object { $_.line }) -Encoding UTF8
Write-Output ('bytes=' + (Get-Item $rowsPath).Length)
