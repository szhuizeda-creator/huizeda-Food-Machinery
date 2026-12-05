# HUIZEDA 全站静态复刻

`https://huizeda-food-machinery.szhuizeda.workers.dev` 的完整静态副本，可直接上传 GitHub 并通过 GitHub Pages 或 Cloudflare Pages 托管。

## 内容统计

| 项目 | 数量 |
|---|---|
| HTML 页面 | 5,809（含约 3,216 产品页、1,440 文章、多语言 /ar/ /ru/ /th/ /bg/ 等版本） |
| 静态资源 | 3,465（图片 3,247、JS 84、CSS 27、视频 17、PDF 11、字体 14 等） |
| 总体积 | 约 2.4 GB |
| 资源本地化 | 全部改为相对路径，站点可脱离原域独立运行 |

## 上传 GitHub

在 `site` 目录下执行：

```bash
git init
git add .
git commit -m "HUIZEDA static clone"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

仓库已包含 `.nojekyll` 文件，避免 Jekyll 忽略以 `_` 开头的目录（如 `_ext/`）。

## 部署

- **GitHub Pages**：仓库 `Settings > Pages > Source` 选择 `main` 分支根目录，保存后等待部署。
- **Cloudflare Pages**：新建项目，连接该 GitHub 仓库，构建命令留空（纯静态），输出目录设为 `/`，部署即可。

## 本地预览

在 `site` 目录下执行：

```bash
python -m http.server 8901
```

浏览器访问 `http://localhost:8901/`。

## 已知限制

1. **动态功能不可用**：原站为 WordPress + WooCommerce + TranslatePress，购物车、询价表单、多语言切换提交、Product Filter 筛选等依赖后端，静态版仅保留外观与链接结构。
2. **原站失效资源**：25 个资源在原站即返回 404（含部分中文文件名图片、旧版视频、wpforms 插件图片），已如实保留引用但未下载文件，不影响页面主体展示。
3. **绝对链接残留**：`canonical`、`og:url`、JSON-LD 结构化数据中仍有指向 `cnhuizeda.com` 的绝对 URL（首页约 55 处），不影响展示与本地资源加载。
4. **体积提示**：2.4 GB 超过 GitHub 建议的 1 GB 仓库软阈值（硬限制 100 GB）。若推送缓慢或受限，建议改用 Cloudflare Pages 直连仓库，或精简多语言目录后推送。
5. **版权边界**：该副本仅适用于授权范围内的备份、迁移或学习；公开发布前请确认原站文字、图片、商标的授权状态。
