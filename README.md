# 翼龙中国官网（临时页）

这是 <https://pterodactyl.top> 的临时入口页。官网正在重新整理，当前页面只做两件事：说明站点状态，并把访问者导向 <https://docs.pterodactyl.top>。

## 当前内容

- 官网状态：说明官网重新整理中，本站为临时入口页。
- 文档入口：文档首页，以及 Panel 2.0、Docker 部署、Wings 2.0、Panel 1.x、社区指南的常用链接。
- 社区入口：QQ 频道、社区论坛、GitHub 组织与汉化项目捐助。
- 免责声明：说明“翼龙中国”为第三方汉化分支，非官方版本。

文档站是项目信息的来源；本页不维护版本动态、安装命令或功能介绍。

## 本地预览

直接用浏览器打开 `index.html` 即可；或在目录内启动任意静态文件服务器，例如：

```bash
python3 -m http.server 8000
```

然后访问 <http://localhost:8000>。

## 部署

本仓库为纯静态文件，`index.html` 与 `assets/` 位于仓库根目录，可直接作为 GitHub Pages 的源分支使用（Settings → Pages → Deploy from a branch → 选择对应分支与 `/ (root)`），并绑定自定义域名 `pterodactyl.top`。

当前仍在测试，发布前请确认 Pages 使用的分支与域名解析。本站只有根路径页面，访问未知子路径会显示 `404.html`，不会回退到首页。

## 文件说明

- `index.html` — 单文件临时页，样式内联，不依赖 JavaScript。
- `404.html` — 未知子路径的自定义 404 页，与临时页同风格，提供返回首页和前往文档的入口。
- `assets/pterodactyl-china.svg` — 与文档站页头一致的 Pterodactyl-China 字标。
- `assets/favicon.svg` — 与文档站 `icon.svg` 一致的翼龙图标。
- `assets/styles.css` — 上一版完整官网遗留样式，当前页面不引用。
- `assets/script.js` — 上一版完整官网遗留脚本，当前页面不引用。

## 后续接手

1. 以 <https://docs.pterodactyl.top> 为准核对文档链接，不要在官网重复维护安装步骤。
2. 确认社区与捐助入口仍然有效，再决定是否补充更多内容。
3. 如需恢复完整官网，可先清理未引用的 `assets/styles.css` 与 `assets/script.js`，再重新设计页面结构。
