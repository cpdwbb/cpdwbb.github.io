# Personal Site

基于 `React + Vite` 的静态个人网站，可直接部署到 GitHub Pages。

## 特点

- 中英文切换
- 简历数据与网站文案分离
- 纯静态构建，适合 GitHub Pages
- 项目页支持图片与视频展示

## 目录说明

- `src/resume_zh.json`：中文简历数据
- `src/resume_en.json`：英文简历数据
- `src/config.js`：网站文案、导航、页面标题、按钮与 UI 标签
- `src/assets/`：站点图片、封面与视频资源

## 开发

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

## 部署

仓库内已包含 GitHub Pages Workflow。将当前目录作为仓库根目录后，推送到 `main` 分支即可触发构建部署。
