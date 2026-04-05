# Connects tenacea.com + www to Cloudflare Pages (tenacea.pages.dev)
# Usage:
#   Option A (full automation): set an API token with Zone:DNS:Edit + Zone:Zone:Read for tenacea.com
#     $env:CLOUDFLARE_API_TOKEN = "your_token"
#     .\scripts\setup-tenacea-domain.ps1
#   Option B: run without token — script opens your DNS page and prints records to add manually.

$ErrorActionPreference = "Stop"
$AccountId = "350d8763f77912136a0288917bc99c91"
$ProjectName = "tenacea"
$ZoneName = "tenacea.com"
$PagesTarget = "tenacea.pages.dev"

function Get-WranglerToken {
  $out = & wrangler auth token 2>$null
  if ($LASTEXITCODE -ne 0) { throw "wrangler auth token failed. Run: wrangler login" }
  return ($out | Select-Object -Last 1).Trim()
}

function Invoke-CF {
  param([string]$Method, [string]$Uri, [hashtable]$Headers, [string]$Body = $null)
  $params = @{ Uri = $Uri; Method = $Method; Headers = $Headers }
  if ($Body) { $params.Body = $Body; $params.ContentType = "application/json" }
  return Invoke-RestMethod @params
}

Write-Host "=== TENACEA custom domain setup ===" -ForegroundColor Cyan

# --- Pages: ensure custom domains exist (Wrangler OAuth has pages:write) ---
$wt = Get-WranglerToken
$wHeaders = @{ Authorization = "Bearer $wt"; "Content-Type" = "application/json" }

foreach ($name in @("tenacea.com", "www.tenacea.com")) {
  try {
    $r = Invoke-CF -Method Post -Uri "https://api.cloudflare.com/client/v4/accounts/$AccountId/pages/projects/$ProjectName/domains" -Headers $wHeaders -Body "{`"name`":`"$name`"}"
    if ($r.success) { Write-Host "[Pages] Added $name -> $($r.result.status)" -ForegroundColor Green }
  } catch {
    $raw = $_.ErrorDetails.Message
    if ($raw -match "already exists|duplicate|409") {
      Write-Host "[Pages] $name already on project" -ForegroundColor Yellow
    } else {
      Write-Host "[Pages] $name : $raw" -ForegroundColor Yellow
    }
  }
}

$doms = Invoke-CF -Method Get -Uri "https://api.cloudflare.com/client/v4/accounts/$AccountId/pages/projects/$ProjectName/domains" -Headers $wHeaders
Write-Host "`n[Pages] Custom domains:" -ForegroundColor Cyan
$doms.result | ForEach-Object { Write-Host "  $($_.name)  $($_.status)  $($_.verification_data.error_message)" }

# --- DNS (requires API token — OAuth cannot edit DNS) ---
$apiToken = $env:CLOUDFLARE_API_TOKEN
if (-not $apiToken) {
  Write-Host "`n[!] CLOUDFLARE_API_TOKEN not set. Wrangler cannot edit DNS." -ForegroundColor Yellow
  Write-Host "    Create a token: Zone > DNS > Edit + Zone > Zone > Read (for zone tenacea.com)" -ForegroundColor Gray
  Write-Host "    https://dash.cloudflare.com/profile/api-tokens" -ForegroundColor Gray
  Write-Host "`nAdd these DNS records manually (Proxied / orange cloud ON):`n" -ForegroundColor White
  Write-Host "  Type CNAME  Name @   Target $PagesTarget"
  Write-Host "  Type CNAME  Name www Target $PagesTarget"
  $dnsUrl = "https://dash.cloudflare.com/$AccountId/$ZoneName/dns/records"
  Write-Host "`nOpening DNS dashboard: $dnsUrl" -ForegroundColor Cyan
  Start-Process $dnsUrl
  exit 0
}

$tHeaders = @{ Authorization = "Bearer $apiToken"; "Content-Type" = "application/json" }
$zone = Invoke-CF -Method Get -Uri "https://api.cloudflare.com/client/v4/zones?name=$ZoneName" -Headers $tHeaders
if (-not $zone.success -or $zone.result.Count -lt 1) { throw "Zone $ZoneName not found or token lacks zone read." }
$zoneId = $zone.result[0].id
Write-Host "`n[DNS] Zone ID: $zoneId" -ForegroundColor Cyan

function Ensure-CNAME {
  param([string]$RecordName, [string]$Content)
  $list = Invoke-CF -Method Get -Uri "https://api.cloudflare.com/client/v4/zones/$zoneId/dns_records?type=CNAME&name=$RecordName" -Headers $tHeaders
  $existing = $list.result | Where-Object { $_.name -eq $RecordName -and $_.type -eq "CNAME" }
  if ($existing) {
    $rec = $existing[0]
    if ($rec.content -eq $Content -and $rec.proxied -eq $true) {
      Write-Host "[DNS] OK: $RecordName -> $Content (proxied)" -ForegroundColor Green
      return
    }
    $patch = "{`"type`":`"CNAME`",`"name`":`"$RecordName`",`"content`":`"$Content`",`"proxied`":true,`"ttl`":1}"
    $up = Invoke-CF -Method Patch -Uri "https://api.cloudflare.com/client/v4/zones/$zoneId/dns_records/$($rec.id)" -Headers $tHeaders -Body $patch
    if ($up.success) { Write-Host "[DNS] Updated: $RecordName -> $Content" -ForegroundColor Green }
    return
  }
  $create = "{`"type`":`"CNAME`",`"name`":`"$RecordName`",`"content`":`"$Content`",`"proxied`":true,`"ttl`":1}"
  $cr = Invoke-CF -Method Post -Uri "https://api.cloudflare.com/client/v4/zones/$zoneId/dns_records" -Headers $tHeaders -Body $create
  if ($cr.success) { Write-Host "[DNS] Created: $RecordName -> $Content" -ForegroundColor Green }
}

# Apex: name is zone name (tenacea.com) for CNAME
Ensure-CNAME -RecordName "tenacea.com" -Content $PagesTarget
Ensure-CNAME -RecordName "www.tenacea.com" -Content $PagesTarget

Write-Host "`nDone. Wait 2-15 minutes for SSL on Custom domains (Pages dashboard)." -ForegroundColor Cyan
Write-Host 'Preview URLs on *.tenacea.pages.dev keep working alongside the custom domain.' -ForegroundColor Gray
