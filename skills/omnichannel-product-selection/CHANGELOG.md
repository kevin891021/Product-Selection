# 版本记录 — omnichannel-product-selection

## 1.2.0（2026-12-23）

- D4 升级为**全球口径**（用户指出 14:49 批次偏美国，要求统计全球并按 2026-12-22 更新的 Sellercenter 全球 Top100 重抓）：
  - 核心列增加「国家/地区」，变为「域名、国家/地区、网站创建时间、客单价、SKU 数量、预估流量」，主榜须体现跨区域覆盖，不得退化成美国单国样本。
  - 强制对 Sellercenter 全球 Top100 逐站跑 `/products.json?limit=250` 全量核验，独立输出 `D4-全球Top100全量核验` Sheet；固化「解析内嵌 `const dataList` 全 100 条（HTML 表格仅渲染 20 行）」与 `month_order_num`「月销售额」第三方估算口径。
  - 记录 2026-12-23 实测基准：100 站覆盖 17 国、63 可读、37 不可读、有效 ≤10 SKU = 0（最小可读 15 SKU，唯一命中为 0 产品区域空壳），明确 Top100 只能作全球覆盖基准与发现入口，小 SKU 主榜须叠加全球单品店榜单（Omnisend / GemPages / Shopify Blog / SiteBuilderReport）、公开案例、AdLibrarySpy、`.myshopify.com` 与 D1–D3 反向找站。
  - 固化非 USD 币种校验：读首页 `og:price:currency` / JSON-LD 原币，客单价写「待补（原币；均值 X 原币）」，不擅自折算 USD；记录并纠正 caadrl.com(EUR)、pixelmug.com(AUD)、aqualo.store(ARS) 上一轮口径错误。
  - 固化第一方披露销售额的使用优先级与口径要求（Bahtana / SKINNICA 案例），收入不等于利润。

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
