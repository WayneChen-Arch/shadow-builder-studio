# Shadow Builder Studio — 一键部署到 GitHub Pages
# 首次使用请先运行: gh auth login

$ErrorActionPreference = "Stop"
$env:Path = "C:\Program Files\Git\bin;C:\Program Files\Git\cmd;C:\Program Files\GitHub CLI;" + $env:Path

Set-Location $PSScriptRoot

Write-Host "检查 GitHub 登录状态..." -ForegroundColor Cyan
gh auth status
if ($LASTEXITCODE -ne 0) {
    Write-Host "请先登录 GitHub: gh auth login" -ForegroundColor Yellow
    exit 1
}

$repoName = "shadow-builder-studio"

if (-not (git remote get-url origin 2>$null)) {
    Write-Host "创建 GitHub 仓库 $repoName ..." -ForegroundColor Cyan
    gh repo create $repoName --public --source=. --remote=origin --description "Shadow Builder Studio · 筑影工作室作品集"
}

Write-Host "推送代码到 GitHub..." -ForegroundColor Cyan
git push -u origin main

Write-Host "启用 GitHub Pages..." -ForegroundColor Cyan
gh api repos/{owner}/$repoName/pages -X POST -f build_type=workflow 2>$null
if ($LASTEXITCODE -ne 0) {
    gh api repos/{owner}/$repoName/pages -X PUT -f build_type=workflow | Out-Null
}

$owner = gh api user -q .login
$siteUrl = "https://$owner.github.io/$repoName/"

Write-Host ""
Write-Host "部署已触发！首次发布约需 1–3 分钟。" -ForegroundColor Green
Write-Host "网站地址: $siteUrl" -ForegroundColor Green
Write-Host "查看部署进度: https://github.com/$owner/$repoName/actions" -ForegroundColor Gray
