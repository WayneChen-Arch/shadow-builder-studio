# Shadow Builder Studio · 筑影工作室

建筑视觉作品集网站。记录未成之筑，拍摄未现之影。

## 在线访问

部署后访问：**https://\<你的用户名\>.github.io/shadow-builder-studio/**

## 本地预览

```bash
py -m http.server 3456
```

浏览器打开 `http://localhost:3456`

手机预览页：`http://localhost:3456/mobile-preview.html`

## 项目结构

```
├── index.html          # 主站入口
├── portfolio.html      # 单文件版本（需保留 assets 文件夹）
├── mobile-preview.html # 手机预览工具
├── css/style.css
├── js/data.js          # 工作室与项目数据
├── js/app.js           # 页面逻辑
└── assets/images/      # 项目图片
```

## 更新作品

编辑 `js/data.js` 中的 `PORTFOLIO` 对象，将新图片放入 `assets/images/` 后提交并推送至 GitHub，网站会自动更新。

## 部署

本项目使用 GitHub Actions 自动部署至 GitHub Pages。推送至 `main` 分支即可触发发布。
