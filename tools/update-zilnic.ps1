# Baleiaza zilnic sursele si actualizeaza listele de pe https://ilincescu.github.io/de-cumparat/
# Rulat de Task Scheduler: "de-cumparat update". Oprire: schtasks /Delete /TN "de-cumparat update" /F
#
# O data pe zi, la 8:00; Task Scheduler o porneste imediat ce laptopul e pornit
# daca a ratat ora (StartWhenAvailable). Mihai, 2026-10-27: nu vrea rulare la
# pranz, "e ok zilnic candva daca este rapid". Daca azi a mers deja tot
# (tools/ultima-rulare.json), iese fara sa faca nimic - pornita de mana a doua
# oara nu reface treaba. Ce a picat ieri se recupereaza la rularea urmatoare:
# prompt-ul primeste lista si face intai pasii aceia.

# -Forta: ruleaza chiar daca azi a mers deja tot (folosit de tools\update-acum.bat).
param([switch]$Forta)

$repo = 'C:\Visma\case-sibiu'
$log  = Join-Path $repo 'tools\jurnal-update.txt'
$stare = Join-Path $repo 'tools\ultima-rulare.json'
$azi = Get-Date -Format 'yyyy-MM-dd'

Set-Location $repo

if (Test-Path $stare) {
  $s = Get-Content $stare -Raw | ConvertFrom-Json
  if (-not $Forta -and $s.data -eq $azi -and $s.esuate.Count -eq 0 -and $s.lipsa_browser.Count -eq 0) {
    "=== $(Get-Date -Format 'yyyy-MM-dd HH:mm') : azi a mers tot la $($s.ora), nu reiau ===" | Out-File -Append -Encoding utf8 $log
    exit 0
  }
}

"=== $(Get-Date -Format 'yyyy-MM-dd HH:mm') : pornit ===" | Out-File -Append -Encoding utf8 $log

# porneste de la ultima versiune, ca sa nu suprascrie ce ai editat de pe telefon.
# Explicit pe origin/main: ramura locala urmarea origin/update-13-sep-2026 (oprita
# pe 26 oct), iar un "git pull --rebase" simplu a rejucat 87 de commituri peste
# ea si a lasat repo-ul in conflict; update.js n-a mai putut publica (2026-11-10).
if (Test-Path (Join-Path $repo '.git\rebase-merge')) { git rebase --abort 2>&1 | Out-File -Append -Encoding utf8 $log }
git fetch --quiet origin 2>&1 | Out-File -Append -Encoding utf8 $log
git rebase --quiet origin/main 2>&1 | Out-File -Append -Encoding utf8 $log
if ($LASTEXITCODE -ne 0) {
  git rebase --abort 2>&1 | Out-File -Append -Encoding utf8 $log
  # Un commit de date nepublicat ("Completare <zi>" / "Update <zi>") intra in
  # conflict cu ce a publicat cloud-ul; update.js il reface din tools/externe/
  # (care nu e in git), deci se poate arunca. 2026-11-24 si 2026-11-25: completarea
  # de pe laptop nu s-a putut publica doua zile la rand din cauza unui astfel de commit.
  $locale = @(git log origin/main..HEAD --format=%s)
  $modificate = git status --porcelain --untracked-files=no
  $doarDate = $locale.Count -gt 0 -and -not $modificate -and -not ($locale | Where-Object { $_ -notmatch '^(Completare|Update) \d{4}-\d{2}-\d{2}' })
  if ($doarDate) {
    git reset --hard origin/main 2>&1 | Out-File -Append -Encoding utf8 $log
    "rebase pe origin/main a dat conflict; commiturile locale erau doar de date ($($locale -join ' / ')), le-am aruncat si am pornit de la origin/main" | Out-File -Append -Encoding utf8 $log
  } else {
    "rebase pe origin/main a dat conflict, l-am anulat; push-ul din update.js va fi respins" | Out-File -Append -Encoding utf8 $log
  }
}

$prompt = Get-Content (Join-Path $repo 'tools\prompt-zilnic.txt') -Raw -Encoding UTF8
# Mihai, 2026-11-22: dimineata ruleaza sarcina din cloud, care publica "Update <azi>"
# pe main. Din cloud imobiliare.ro si Facebook sunt blocate, deci daca cloud-ul a
# publicat azi si laptopul n-a rulat inca azi, laptopul face doar pasii din browser.
$laptopAzi = (Test-Path $stare) -and ($s.data -eq $azi)
$cloudAzi = git log origin/main -n 30 --format=%s | Select-String -Pattern "^Update $azi"
if ($cloudAzi -and -not $laptopAzi) {
  "cloud-ul a publicat deja azi, fac doar pasii din browser" | Out-File -Append -Encoding utf8 $log
  $prompt = "DOAR BROWSER: cloud-ul a publicat deja azi. Urmeaza sectiunea DOAR BROWSER de mai jos.`n`n" + $prompt
} elseif ((Test-Path $stare) -and ($s.esuate.Count -gt 0 -or $s.lipsa_browser.Count -gt 0)) {
  $prompt = "RELUARE: rularea din $($s.data) $($s.ora) nu a mers complet. Au esuat: $($s.esuate -join ', '). Fisiere din browser lipsa: $($s.lipsa_browser -join ', '). Nu sari peste pasii astia azi.`n`n" + $prompt
}

# Prompt-ul merge pe stdin, nu ca argument: Windows PowerShell 5.1 rupe
# argumentul la primele ghilimele din el, iar Claude primea doar ~25 de randuri
# din prompt-zilnic.txt (2026-11-02: s-a oprit si a cerut restul).
$OutputEncoding = New-Object System.Text.UTF8Encoding $false
$prompt | claude -p --permission-mode acceptEdits 2>&1 | Out-File -Append -Encoding utf8 $log

"=== $(Get-Date -Format 'yyyy-MM-dd HH:mm') : terminat ===" | Out-File -Append -Encoding utf8 $log
