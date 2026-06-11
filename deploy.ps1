# Shadow Builder Studio - Deploy to GitHub Pages
# First run: gh auth login

$ErrorActionPreference = "Stop"
$env:Path = "C:\Program Files\Git\bin;C:\Program Files\Git\cmd;C:\Program Files\GitHub CLI;" + $env:Path

Set-Location $PSScriptRoot

Write-Host "Checking GitHub login..." -ForegroundColor Cyan
gh auth status
if ($LASTEXITCODE -ne 0) {
    Write-Host "Please run: gh auth login" -ForegroundColor Yellow
    exit 1
}

$repoName = "shadow-builder-studio"
$owner = gh api user -q .login

if (-not (git remote get-url origin 2>$null)) {
    Write-Host "Creating repo $repoName ..." -ForegroundColor Cyan
    gh repo create $repoName --public --source=. --remote=origin --description "Shadow Builder Studio portfolio"
}

Write-Host "Pushing to GitHub..." -ForegroundColor Cyan
git push -u origin main

Write-Host "Enabling GitHub Pages..." -ForegroundColor Cyan
gh api "repos/$owner/$repoName/pages" -X POST -f build_type=workflow 2>$null
if ($LASTEXITCODE -ne 0) {
    gh api "repos/$owner/$repoName/pages" -X PUT -f build_type=workflow | Out-Null
}

$siteUrl = "https://$owner.github.io/$repoName/"
$actionsUrl = "https://github.com/$owner/$repoName/actions"

Write-Host ""
Write-Host "Deploy triggered. First publish takes 1-3 minutes." -ForegroundColor Green
Write-Host "Site URL: $siteUrl" -ForegroundColor Green
Write-Host "Actions: $actionsUrl" -ForegroundColor Gray
