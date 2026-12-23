# 版本记录 — omnichannel-product-selection

## 1.1.0（2026-12-23）

- D4 规则扩展（按用户要求，不漏项）：
  - 核心列由「域名、客单价、SKU 数量」扩展为「**域名、网站创建时间、客单价、SKU 数量、预估流量**」。
  - 明确「**近 2 年**」窗口 = 运行日往前推 2 个自然年，按创建时间或首批商品上架时间落入窗口判定。
  - 固化指定店铺来源渠道：Storeleads US Top Stores、Sellercenter CN Top100、搜索 `.myshopify.com`，并补充 AdLibrarySpy / GemPages / D1–D3 反向找站作为主力核验路径；免费榜单不含 SKU 数时作发现与交叉验证来源。
  - 固化创建时间双证据（第三方档案 DNS+WHOIS 月精度 与 `products.json` 最早商品 `created_at` 日精度并列）、预估流量口径（SimilarWeb 精确域名月访问 + 月份环比，未测得「待补」不写 0）、SKU 数口径（`products.json` 产品条目数，变体数单列）、客单价「非真实 AOV」口径。
  - 固化月销代理公式 `月流量 × 1.2% × 客单价估算 × [0.7, 1.3]`（低置信、仅横向比较、不输出保本 CPA）与异常站排除规则（异常高价、分类不符、演示/测试站、无评价无流量样本单列「边界对照与异常站」，不入主榜）。
- 补充 HTTPS 推送遇代理 502 / Empty reply 时使用 Git Data API 单次提交的降级路径。

## 1.0.0（2026-12-23）

- 首次正式版，按用户固化四条选品方向：
  - D1：15 个众筹平台（含新平台自动补入）分平台 × 近 6/12 个月 × 金额/支持人数 TOP10
  - D2：亚马逊热销榜近 6 个月销量增长 TOP10
  - D3：Google Ads / Meta Ads 近 5 年持续投流产品
  - D4：`.myshopify` / WordPress 全站 ≤10 SKU 网站（域名、客单价、SKU 数量）
- 统一收尾分析：独立站销售情况、体量估算、能否入局、入局方向与成长可能性。
- 固化 Excel 列契约、多 Sheet 结构、真实数据与置信度纪律。
- 固化 GitHub 推送契约：`kevin891021/Product-Selection`，提交标题 `YYYY-MM-DD HH:MM <选品方向>`。
