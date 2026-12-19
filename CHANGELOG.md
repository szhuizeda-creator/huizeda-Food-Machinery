## v4.0 (2026-12-19) — SEO 体检 P0/P1/P2 全量修复

基于 v3.9 完整副本（4,762 文件）执行 SEO 体检报告的全部修复项。v3.9 原样保留作为回滚源，本版本仅在 v4.0 内修改。

修复项（基于 `E:/WorkBuddy/独立站工作台/SEO体检-2026-12/Huizeda独立站SEO体检报告-20261219.html`）：

| 级别 | 项目 | 改动 | 影响面 |
|---|---|---|---|
| P0 | meta content 污染清理 | 去除 `<meta>` content 值开头的 `../../`/`../` 相对前缀与结尾的 `/index.html` 后缀 | 47,054 处 / 1,579 页 |
| P1 | canonical 绝对化 | 相对路径 → 站点绝对 URL，去末尾 `index.html` | 与 hreflang 合计 12,614 处 |
| P1 | hreflang 绝对化 | 六语 alternate 标签全部改为绝对 URL（en/es/ar/pt/ru/zh/x-default） | 同上 |
| P1 | og:url 绝对化 | `<meta property="og:url">` 改为绝对 URL | 1,579 处 |
| P1 | 标准 sitemap.xml | 新增 urlset（含 lastmod），1,519 条 URL，排除 cart/checkout/wp-admin/wp-content 等非内容目录 | 新增文件 |
| P1 | robots.txt | Sitemap 指向 `/sitemap/index.html` → `https://huizeda-food-machinery.szhuizeda.workers.dev/sitemap.xml` | 1 处 |
| P2 | 首页 description 重写 | 改为规范 B2B 描述（实体/能力/资质/客户规模） | 1 处 |
| P0 | og:type 类型词恢复 | 原始值被写坏成 `../index.html`（如 `../article/index.html`→类型词丢失），清理后残留的 `index.html` 按页面类型恢复（首页 website / 产品 product / 普通页 article） | 218 个页面 |
| P0 | 空坏 description 补全 | 3 个产品页（en/es/pt 的 electric-ice-block-crusher-machine）原始 description 就是 `../../index.html` 无文本，按产品名补全英/西/葡三语描述 | 3 页 / 9 个标签 |
| P2 | FAQPage 结构化数据 | 产品页从正文 `Q:/A:` 文本提取问答注入 `FAQPage` JSON-LD | 27 个产品页 |

明确未改动（安全边界）：
- `img src` / `a href` / `script src` / `link stylesheet` 等正常静态化路径一律保留，避免裂图与链接失效。
- 页面可视内容、导航、CSS、JS 未改动。
- 每文件修改前后标签计数校验（meta/link/img/a 必须相等，script 不得减少），0 文件因校验失败被跳过。

生成脚本：`E:/WorkBuddy/独立站工作台/SEO体检-2026-12/fix_seo_v4.py`（幂等，支持 --dry-run）、`fix_bad_descriptions.py`（幂等）。
验证脚本：`E:/WorkBuddy/独立站工作台/SEO体检-2026-12/verify_seo_v4.py`。
最终验收：27/27 项通过；全站 `meta content="index.html"` 残留 = 0。
回滚：删除 v4.0、恢复使用 v3.9 即可。

---

## v3.9.3 (2026-12-12) — 修复多语言切换失效（选择后一直英文）
- 根因：六语首页语言下拉的 option value 被写死为 `null/xxx`（如 `null/zh/index.html`），且静态 select 未绑定 change 跳转，导致选择后跳转到无效地址，页面停留英文。
- 修复：将 6 个坏链接改为绝对根路径（`/zh/index.html` 等）；给语言下拉补 `onchange="location.href=this.value"` 跳转。六语全部生效。
- 验收：六语语言下拉坏链接 0，选择中文均正确跳转至 `/zh/index.html`（lang=zh）。
- 备份：v3.9/_backup_pre_langfix/。

## v3.9.2 (2026-12-12) — tweaker 规则固化进源码，修复"显示不一致 + 网站慢"
- 根因：tweaker 规则仅存在运行时（persisted-rules JSON + MutationObserver runtime），线上浏览器执行不稳定，导致显示原始文字（Since 2013 / Get Free Quote 等），与中文版不一致；且 runtime 循环导致页面卡顿。
- 修复：将 28 条 tweaker 规则（删除/文字/图片/样式）真实写入六语首页 HTML 源码；移除 persisted-rules 与 persisted-runtime 脚本，彻底消除 DOM 循环。
- 结果：六语首页打开即正确显示（2010、各语按钮/菜单/标语、4 张实物分类图）；runtime 移除后加载不再卡死。
- 备份：v3.9/_backup_pre_solidify/（6 个语言首页原始文件）。

## v3.9.1 (2026-12-12) — 全站删除 WhatsApp 菜单项 + 六语 tweaker 规则同步
- 以 zh 首页为准，删除导航「服务支持」下拉及移动端侧边栏中的 WhatsApp 菜单项（menu-item-17209，含橙色"反馈/Comentarios"按钮 menu-item-17960），六语全部页面生效。
- Email 支持块（menu-item-17207/17208）与邮箱 sz_Huizeda_tech@163.com 完整保留。
- 覆盖范围：六语（en/zh/ar/es/pt/ru）首页 + 全部内页（about-us/faq/cart/产品页等），共涉及 979 个 HTML 文件。feedback 页因该菜单项带 current-menu-ancestor/active 额外 class 单独处理。
- 全站校验：除回滚备份目录外，所有 HTML 已无 menu-item-17209 残留；浏览器渲染确认 WhatsApp 图标数=0、Email 块与邮箱链接保留、tweaker 规则 28 条不变。
- 同时推送此前仅本地的六语 tweaker 规则同步（28 条规则按语言翻译，4 张分类图资源包 html-tweaker-assets/）。
- 回滚备份：v3.9/_backup_pre_WA_delete/（6 个语言首页原始文件）。
- 生成脚本：E:/WorkBuddy/_scripts/huizeda_删除WhatsApp_全站.py、huizeda_删除WhatsApp_剩余6页_v2.py、huizeda_tweaker同步五语.py
- 校验脚本：E:/WorkBuddy/_tools/PointTest/huizeda_WA_delete_verify.mjs

## v3.9 (2026-12-10) — 接入免费访问统计
- 全站 1,561 个 HTML 页面在 </body> 前插入两段统计脚本，覆盖全部语言与所有栏目页：
  - Cloudflare Web Analytics（beacon.min.js + data-cf-beacon token）：PV/UV、来源、国家/地区、设备、Core Web Vitals。
  - Microsoft Clarity（项目 ID zqslxje1z0）：热力图、点击图、会话回放、rage click 检测。
- 两段脚本带唯一注释标记 hz-analytics-v39-start / end，便于幂等重跑与后续回滚。
- 仅新增统计脚本，不改动任何页面内容、样式、图片 src 或 Web3Forms 表单逻辑；继承 v3.8 六语排版统一与 v3.7 全部状态。
- 修复：英文首页 v3.7 遗留的源站 Cloudflare 统计脚本（旧 token 2257b5a4…，指向本地 _ext 副本，数据发往源站账号）已移除，避免与本站统计重复请求；其余 1,560 页无此遗留。
- 数据需在站点重新部署并开始产生访问后，于 Cloudflare Dashboard / Clarity Dashboard 查看。
- 生成脚本：E:/WorkBuddy/_scripts/huizeda_v39_插入统计脚本.py

## v3.8 (2026-12-06) — 六语首页排版统一
- 以本地英文首页的手动修改为基础，将视觉调整推广至全部 6 种语言（en/zh/ar/es/pt/ru）。
- 选机指南区（How to Choose the Right Food Processing Machine）由 6 个卡片改为整齐的编号列表：橙色序号 1~6 + 加粗标题 + 正文，浅蓝底、逐行左对齐。阿语 RTL 布局下编号右对齐。
- 复用各语言页原有的本地化文案，未新增或改写译文。
- 隐藏顶部 TikTok 社交图标；隐藏页脚 Norton / Trustpilot 徽章。
- 修正英文页原先 tweaker 拖拽导致的阶梯状错位排版，改为稳健 CSS（按 row id 定位 + CSS counter），不受内容高度与外部结构影响。
- 移除英文页遗留的 HTML Visual Tweaker 规则块（其页脚文案已固化在源码中，移除无损失）。
- 涉及文件：index.html、zh/index.html、ar/index.html、es/index.html、pt/index.html、ru/index.html（共 6 个首页）。
- GitHub 提交 3d192bd；Cloudflare Workers Builds 于 2026-12-06 03:29 UTC 构建成功。

## v3.5 — 2026-12-05 17:40
- 对标公司(Newin/郑州新因)文字残留清理（用户要求"文件文字/关键词/预埋词一并删除"，图片由用户后期手动处理）：
  - SEO meta：twitter:site/creator 的 @cnnewin → Huizeda 域名（2,994 处）；article:publisher/author 的 facebook/cnnewin、newinzhang 整标签删除（348 处）。
  - JSON-LD：sameAs 社交账号(facebook/twitter/youtube/instagram cnnewin)移除 718 处；author/zznewin → author/huizeda 582 处。
  - 社交图标链接：页面底部 6 类 cnnewin 社交图标 <a> 标签删除 18,726 处。
  - 可见文字：5 语种 "NEWIN MACHINERY LINE "/"新因机械" → Huizeda/汇泽达。
  - CSS 类名：newin-roi-calculator / newin-payment-intro → huizeda-*（HTML 与内联 CSS 同步，18 处）。
  - README.md / CHANGELOG.md 中对标字样替换。
- 图片一律不动：256 个含 newin 的图片文件名、产品图白色水印、5 张提单红字水印保持原样，供用户手动处理（防裂图）。
- 验证：7 类关键文字残留复核全部为 0；浏览器实测 Logo=Huizeda、CTA #F57C00、34 张图全部加载、改色覆盖层保留。
- 脚本：E:/WorkBuddy/_scripts/清理v35对标残留.py（幂等）；扫描脚本 扫描对标公司残留.py / 分类品牌残留.py。
- 继承 v3.4 全部状态（图片真实 src、藏蓝渐变 #061A3A→#1A4E8C、纯橙 CTA、Logo 藏蓝 Huizeda）。v3.4/3.3/3.2/3.1/3.0 保留未动。

## v3.4 — 2026-12-05 17:00
- 修复产品图裂图（用户反馈）：根因为 PerfMatters 懒加载——真实路径在 data-src、src 为 1x1 占位 SVG，静态预览面板不执行 JS 故显示裂图（真实浏览器/部署后正常）。
- 处理：全站 1,560 页把 data-src→src、data-bg→background-image，移除占位 src；1 页无懒加载跳过。产品列表页 63 张图现在全部是真实 src、0 占位、0 data-src 残留。
- 效果：静态预览、SEO 爬虫、真实浏览器均可直接看到产品图，不依赖 JS。
- 影响：仅改 HTML 属性，不改图片文件；继承 v3.3 全部状态（5 张提单恢复原水印、Logo 藏蓝 Huizeda、改色 #061A3A→#1A4E8C + 纯橙 CTA）。
- 脚本：E:/WorkBuddy/_scripts/转换懒加载为真实src.py。v3.3/v3.2/v3.1/v3.0 保留未动。

## v3.3 — 2026-12-05 16:40
- 图片恢复：5 张提单（tidan1–5，wp-content/uploads/2017/01/）恢复到 v3.0 去水印前的原始状态（红色手写体水印回来了），供用户手动处理。依据 MD5 逐一核对，5 张均与 v3.0 一致。
- Logo：保留 v3.2 修改后的藏蓝 #061A3A Huizeda®（用户明确要求不恢复原 Huizeda）。
- 改色：完整继承 v3.2（藏蓝水平渐变 #061A3A→#1A4E8C、CTA 纯橙 #F57C00、全部 1,561 页覆盖层）。
- 其余图片：与 v3.0/v3.2 一致，从未改动。
- 说明：v3.2、v3.1、v3.0 均保留未动，本版本为独立目录。用户将手动处理提单水印图。
- 诊断记录：产品图文件完好、浏览器可正常加载（懒加载 data-src 正常），右侧静态预览面板不执行 JS 才看不到图；非文件损坏。

## v3.2 微调 — 2026-12-05 16:30
- 浅色端加深：#1E5AA8 → #1A4E8C（用户要求右侧蓝色再深一些），影响全部 1,561 页覆盖层内的渐变浅色端与导航 hover。
- 深色端 #061A3A、渐变方向（左深右浅水平）、CTA 纯橙 #F57C00、Logo 均保持不变。
- 脚本：E:/WorkBuddy/_scripts/微调v32浅色端.py（幂等）。

## v3.2 — 2026-12-05
- 配色改造（全站 1,561 个 HTML 注入覆盖层 id=huizeda-color-v32）：
  - 主色：藏蓝水平渐变 #061A3A（左）→ #1E5AA8（右），应用于 Hero 横幅及内联深蓝渐变区块。
  - CTA 按钮（Request Quote / Get Free Quote / 联系类 / 表单提交）：纯橙 #F57C00（无渐变）。
  - 导航高亮、链接 hover：深蓝 #1E5AA8。
  - 实现方式：子主题级覆盖 CSS + JS 文本匹配，单点注入、可回滚，不改动原 CSS 文件。
- Logo：红色 Huizeda® → 藏蓝 #061A3A Huizeda®（圆润粗体、透明背景、155×100），替换 wp-content/uploads/2026/09/logo.webp。
  - 原图备份为 logo.webp.huizeda-bak。
- 依据：首页样张经用户确认（compare-final.png / home-gradient90.png），Logo 选定候选 C（藏蓝）。
- 回滚：v3.1、v3.0 保留未动，本版本为独立目录。
- 生成脚本：E:/WorkBuddy/_scripts/应用v32改色与Logo.py


## v3.1 — 2026-12-05
- 去水印：去除 5 张提单（tidan1–5）上的红色手写体 "Shenzhen Huizeda Technology Co., Ltd." 水印。
  - 方法：HSV 红色笔迹阈值提取 + 形态学 + OpenCV inpaint（TELEA）。
  - 依据：样张验证，单据正文文字保留完好，无可见残留。
- 白色半透明 huizeda-food-machinery.szhuizeda.workers.dev 水印：按用户决定，保持不变（约 8 张产品图）。
  - 原因：通用算法无法可靠区分半透明水印笔画与产品高光/纹理，强行处理会损伤产品图。
- 改动文件：仅 5 张 JPG（wp-content/uploads/2017/01/tidan1–5）。其余文件与 v3.0 一致。
- 说明：v3.0 保留未动，本版本为独立目录。

# CHANGELOG — huizeda-finished-v3.0

- 版本：v3.0
- 生成时间：2026-12-05 12:26:03
- 基线：huizeda-finished-v2.0（4,716 文件 / 805.91 MiB）
- 回滚：v2.0、v1.0 原样保留于同级目录，本版本所有改动仅在 v3.0 内进行

## 本次改动

1. 品牌替换：公司全称 `Shenzhen Huizeda Technology Co., Ltd.` → `Shenzhen Huizeda Technology Co., Ltd.`；简称 `Huizeda Machinery` → `Huizeda Technology`；品牌 `Huizeda` → `Huizeda`
2. 域名替换：`cnhuizeda.com`（含拼写变体 `chuizeda.com`）→ `huizeda-food-machinery.szhuizeda.workers.dev`
3. 邮箱替换：`sales@huizeda.com`（含变体）→ `sz_Huizeda_tech@163.com`
4. 删除原公司身份信息：营业执照图片、注册号 `91410100061352964XR`、成立日期、注册资本、统一社会信用代码、Verified Manufacturer Information 区块
5. 删除联系方式：电话 `+86 13525583321` 全形态、WhatsApp 菜单项、郑州地址
6. 表单改造：全站 WPForms（form 16437 / 16441）→ Web3Forms，action = `https://api.web3forms.com/submit`，嵌入 Access Key 与 botcheck 蜜罐；移除 WordPress 隐藏字段、reCAPTCHA、文件上传字段
7. 保护措施：256 个含 `huizeda` 的图片资源文件名受保护，未被替换，避免裂图

## 统计

| 项目 | 次数 |
|---|---:|
| 扫描页数 | 1561 |
| 改动页数 | 1561 |
| 邮箱替换 | 1500 |
| 域名替换 | 145853 |
| 品牌替换 | 62391 |
| 保护资源 URL | 3226 |
| 删除营业执照区块 | 12 |
| 删除注册号 | 0 |
| 删除电话 | 3055 |
| 删除地址 | 795 |
| 转换表单 | 3012 |
| 移除 WPForms 隐藏字段 | 3012 |
| 移除文件上传字段 | 0 |

## 最终验收（2026-12-05 补记）

- 文件数 4,717 / 体积 789.04 MiB（较 v2.0 减 16.87 MiB）
- 残留核验：旧域名 0 页、旧邮箱 0 页、旧注册号 0 页、WPForms 0 页、旧电话 0 页（补清 12 页 JSON-LD 中的 `86-13525583321` 与中文转义 `\u624b\u673a\/WhatsApp` 残留）
- 资源完整性：256 个含 huizeda 的图片文件名保留，浏览器实测 49 图中 15 个为懒加载占位、目标文件均存在，无真实裂图
- 浏览器实测（本地预览）：标题 `Commercial Food Processing Equipment Manufacturer | Huizeda`，表单 action=`https://api.web3forms.com/submit`、method=POST、access_key 已内嵌
- Web3Forms Key 说明：`41f7ea59-868a-4cd9-965a-3194bf2f8a72` 已确认来自用户账号；服务端调用被免费计划拒绝（预期风控），本地 127.0.0.1 跨域提交被拒。**真实提交验证须在 workers.dev 部署后于浏览器完成**。

## 已知待办（后续版本处理）

- 上线后在浏览器实测表单提交，确认 `sz_Huizeda_tech@163.com` 收到询盘邮件
- 剩余 1,821 处失效引用（目标站本身缺失的图片/PDF）未在本次处理
- Logo 图片仍为原站图形文件（文件名不含 huizeda），如需换品牌 Logo 需单独替换


## v3.9 补丁 - 产品分类图独立化（2026-12-11）
- 需求：首页 8 张产品分类图可单独更换/单独改尺寸，不再"改一张八张一起变"。
- 根因：源站 Flatsome 主题全局 CSS `.box-image{min-width:327px!important;width:327px!important;}` 统一锁死宽度。
- 改动（覆盖 v3.9，六语首页均处理）：
  - 8 个 img 各加唯一 class `hz-cat-img-1` 至 `hz-cat-img-8`；
  - 8 个 .box-image 容器各加唯一 class `hz-cat-box-1` 至 `hz-cat-box-8`；
  - /body 前注入独立 CSS 块 HZ-CAT-INDEPENDENT-START/END：`min-width:0!important;width:327px!important;` 保留原外观但允许单张独立缩放。
- 使用：换图改对应 `img.hz-cat-img-N` 的 src；改尺寸改 `.hz-cat-box-N` 的 width。
- 验收：浏览器实测 6 语首页标识齐全；单独设第 3 张 180px 仅第 3 张变化、其余 7 张不变；统计 beacon 仍每页 1 个。
- 脚本：E:/WorkBuddy/_scripts/huizeda_v39_分类图独立化.py；测试：E:/WorkBuddy/_tools/PointTest/huizeda_cat_verify.mjs。


### v3.9 上线记录（2026-12-12）
- GitHub 提交：`73c94ab` release: v3.9 全站统计脚本 + 六语首页产品分类图独立化（1,562 文件变更，17,369 插入 / 1,657 删除）。
- 推送：`487c935..73c94ab main -> main`，仓库 szhuizeda-creator/huizeda-Food-Machinery。
- Cloudflare：`Workers Builds: huizeda-food-machinery` completed / success（构建 ID 35b86e2e-80ec-4df7-a03f-14161e182498，2026-12-11T16:57:25Z）。
- 线上域名：https://huizeda-food-machinery.szhuizeda.workers.dev （命令行受代理 502 影响无法直连验证，需浏览器目视确认）。

## v3.9 补丁 — 六语首页年份统一10年 + 前4张分类图换实物彩图（2026-12-12）
- 需求：以截图中文页为准，六语首页统一「10年以上经验」，前4张分类线稿图换为实物彩图。
- 年份：13→10，覆盖正文 Hero + meta description（EN/ZH/AR/ES/PT/RU）；严格保留「自2013年起」公司成立年。
- 图片（六语同步）：
  - bone-saw-machine-line → NW-250CE-Tabletop-Stainless-Steel-Bone-Saw-Machine-327x327.webp
  - Commercial-Meat-Cutting-Machines-327 → QSJ-A-MEAT-CUTTING-MACHINE-327x327.jpg
  - Meat-Grinder.webp → commercial-meat-grinder-JR-250-327x327.jpg
  - meat-slicer-line → HB-350-Floor-Frozen-meat-slicers-327x327.webp
- 脚本：E:/WorkBuddy/_scripts/huizeda_v39_六语改10年换实物图.py（幂等）
- 验收：E:/WorkBuddy/_tools/PointTest/huizeda_v39_六语年份图片验收.mjs — 六语全部 PASS：年份10年、4张实物图全部加载无裂图、beacon每页1个、hz-cat标识与独立CSS完好。
- 状态：仅本地 v3.9，尚未推送 GitHub / Cloudflare。


## v3.9 补丁 — HTML Tweaker 28条改动同步六语（2026-12-12）
- 需求：用户在 zh/index.html 通过可视化工具(HTML Tweaker)保存了28条改动，以 zh 为基准智能同步到其他五语。
- 发现：改动以运行时规则形式保存在 `html-tweaker-persisted-rules` script（28条）+ `html-tweaker-persisted-runtime` 运行时脚本 + `html-tweaker-assets/` 4张PNG；此前文件对比看不到差异是因规则运行时生效、静态源码未变。
- 回弹根因：tweaker 运行时脚本只执行 textContent/imageSource 两类规则，忽略 deleted/properties；且预览面板编辑态会给 html 加 `data-html-tweaker-active` 属性导致规则跳过——这是用户看到"改动又回弹"的原因。
- 同步内容（六语）：
  - 4张分类图换为用户上传的实物PNG（骨锯/切肉/绞肉/切片），资源包复制到六语各自 html-tweaker-assets/ 目录。
  - 12条文字规则按各语翻译适配：公司地址郑州→深圳、机械→科技、成立年 2013→2010、CTA 去 emoji 简化、菜单"全球客户与出口案例"→"出口案例"、"服务与支持"→"服务支持"等。
  - 13条删除规则 + properties 照搬；runtime 从 zh 原样复制。
  - 成立年份按用户确认统一为 2010。
- 脚本：E:/WorkBuddy/_scripts/huizeda_tweaker同步五语.py（幂等）
- 验收：六语 28条规则齐全、选择器全部匹配、4张新图 src 命中且 HTTP 200、文字译文正确、年份2010、删除项生效；截图 E:/WorkBuddy/_tools/PointTest/_tweaker同步截图/。
- 状态：仅本地 v3.9，尚未推送 GitHub / Cloudflare。
