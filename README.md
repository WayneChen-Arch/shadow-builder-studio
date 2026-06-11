# Shadow Builder Studio · 筑影工作室

建筑视觉作品集网站。

> 凡所有相，皆是虚妄。筑影者，记录未成之筑，拍摄未现之影。

## 在线访问

**https://waynechen-arch.github.io/shadow-builder-studio/**

GitHub 仓库：https://github.com/WayneChen-Arch/shadow-builder-studio

## 本地预览

```powershell
py -m http.server 3456
```

- 主站：http://localhost:3456
- 手机预览：http://localhost:3456/mobile-preview.html

## 项目结构

| 文件 / 目录 | 说明 |
|-------------|------|
| `index.html` | 主站入口（GitHub Pages 默认首页） |
| `portfolio.html` | 单文件版本 |
| `js/data.js` | 工作室介绍与项目数据 |
| `js/app.js` | 页面逻辑 |
| `css/style.css` | 样式 |
| `assets/images/` | 项目图片 |
| `.github/workflows/pages.yml` | 自动部署配置 |

## 更新作品

1. 将图片放入 `assets/images/`
2. 编辑 `js/data.js`
3. 提交并推送到 GitHub，`main` 分支会自动重新发布

## 部署到 GitHub Pages

### 首次部署（三步）

**1. 登录 GitHub**

```powershell
gh auth login
```

按提示在浏览器中完成授权。

**2. 一键部署**

在项目文件夹运行：

```powershell
.\deploy.ps1
```

**3. 等待发布**

打开 GitHub → 仓库 → **Actions**，等待绿色 ✓（约 1–3 分钟）。

### 手动部署

```powershell
gh repo create shadow-builder-studio --public --source=. --remote=origin
git push -u origin main
```

然后在 GitHub 仓库 **Settings → Pages → Build and deployment** 中选择 **GitHub Actions**。

## 技术说明

- 纯静态网站，无需服务器
- 通过 GitHub Actions 自动部署至 GitHub Pages
- 支持桌面与手机响应式布局
