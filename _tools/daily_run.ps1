$ErrorActionPreference = 'Continue'
$root = 'D:\Gpbst'
$log = Join-Path $root 'data\update-log.txt'
$stamp = Get-Date -Format 'yyyy-MM-dd HH:mm'

$pull = (git pull --rebase origin main 2>&1 | Out-String).Trim()
Add-Content -LiteralPath $log -Value ('pull: ' + $pull) -Encoding UTF8
$out = & pwsh -NoProfile -File (Join-Path $root '_tools\daily_update.ps1')
$txt = ($out | Out-String)
Add-Content -LiteralPath $log -Value ("===== $stamp =====") -Encoding UTF8
Add-Content -LiteralPath $log -Value $txt.Trim() -Encoding UTF8
Write-Output $txt.Trim()

if ($txt -match 'FETCH_FAIL') {
  Add-Content -LiteralPath $log -Value 'FETCH_FAIL -> abort, no publish, no commit' -Encoding UTF8
  Write-Output 'DAILY_ABORT_FETCH_FAIL'
  exit 2
}
if ($txt -match 'NO_NEW') {
  Add-Content -LiteralPath $log -Value 'no new items, skip publish' -Encoding UTF8
  exit 0
}

# 1) 重建离线版与 Pages 入口（平台托管媒体 → assets）
$htmlPath = Join-Path $root '高平百事通.html'
$h = Get-Content -LiteralPath $htmlPath -Raw
$map = @{
 'V23nbKGTyo7O4kxsqlTcKNQMnBe'='tiefosi.jpg';'MyVvbEkBKoYbqzxcOyPcA0vLnGe'='kaihua.jpg';
 'QSTqbrDlmooR3CxwC9kcEkJvnue'='yangtou.jpg';'B7XCbvZrcoqPYIxmj5XcILPvnhb'='chongming.jpg';
 'WwqsbhS0CoBYpYxTI4hckWXGnab'='erlang.jpg';'V4s0buvlrojAIgxKwadc6ZiLncg'='changping.jpg';
 'TKPcbDVM9osYmDxsWmFcihzwnbe'='lianghu.jpg';'WNy0bc4diobnGwxSkNecYq2bnoc'='bangzi.jpg';
 'ULsqboP4Nok4bbxQpqqcbKTInNc'='gbmap.jpg';'GkakbEx9Xogta3xIJI1cMFbUnOb'='shiwan.jpg';
 'RlYvb7QMToNNTWxOsVbcjxtjnxd'='fangyan_lite.wav';'TyIYb5HcWoy4jjxa6LWcZbYwnIg'='yangtou_audio_lite.wav';
 'FtzUbWvq2o4zwCx0nnKc2kxQnJe'='changping_audio_lite.wav'}
$o = $h
foreach ($k in $map.Keys) { $o = $o.Replace("https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/$k", "assets/$($map[$k])") }
Set-Content -LiteralPath (Join-Path $root '高平百事通-离线版.html') -Value $o -Encoding UTF8 -NoNewline
Copy-Item -LiteralPath (Join-Path $root '高平百事通-离线版.html') -Destination (Join-Path $root 'index.html') -Force

# 2) 发布在线版
Set-Location -LiteralPath $root
$dep = lark-cli apps +deploy --file-path './高平百事通.html' --app-id app_17mm0fj7y5x | Out-String
Add-Content -LiteralPath $log -Value $dep.Trim() -Encoding UTF8
$rid = ''
if ($dep -match '"release_id":\s*"([0-9]+)"') { $rid = $Matches[1] }
if ($rid -ne '') {
  for ($i = 1; $i -le 10; $i++) {
    Start-Sleep 8
    $rg = (lark-cli apps +release-get --app-id app_17mm0fj7y5x --release-id $rid | Out-String)
    $st = if ($rg -match '"status":\s*"([a-z]+)"') { $Matches[1] } else { 'unknown' }
    Add-Content -LiteralPath $log -Value ('release ' + $rid + ' poll ' + $i + ': ' + $st) -Encoding UTF8
    if ($st -eq 'finished' -or $st -eq 'failed') { break }
  }
}


# 3) 提交推送
git add -A
git -c user.name='boser2026' -c user.email='373066662+boser2026@users.noreply.github.com' commit -m ("chore: 政府网每日增量 " + (Get-Date -Format 'yyyy-MM-dd')) | Out-Null
for ($i = 1; $i -le 3; $i++) {
  git push origin main 2>$null
  if ($LASTEXITCODE -eq 0) { Add-Content -LiteralPath $log -Value 'push ok' -Encoding UTF8; break }
  Start-Sleep 6
}
Write-Output 'DAILY_DONE'
