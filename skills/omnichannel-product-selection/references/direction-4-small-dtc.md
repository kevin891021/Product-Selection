# D4 全球小型独立站（≤10 SKU、近 2 年）选品细则

## 目标

**全球范围**（禁止只跑美国或单一 `.myshopify.com` 索引），找出**近 2 年内创建或首批商品上架**、Shopify（含 `.myshopify.com`）或 WordPress(WooCommerce) 建站、**全站 SKU 数量 ≤ 10** 的网站，记录**域名、国家/地区、网站创建时间、客单价、SKU 数量、预估流量**，作为「轻 SKU、单品/少品打法」的实证样本；统一收尾判断这些产品在独立站中的销售体量我们能不能入局、从哪个方向入局并成长起来的可能性比较大。

**时间窗口**：以运行日往前推 2 个自然年（如 2026-12-23 运行 → `2024-12-23 ~ 2026-12-23`）。窗口内判定看「创建时间」或「首批商品上架时间」二者之一；两者并列记录，不混为一个字段。

## 全球 Top100 全量核验（强制，不可跳过）

用户指定来源 `https://sellercenter.io/top-shopify-stores/cn`（页面标注「最近更新: 2026-12-22，数据每日更新」）：

1. **解析全量 100 条**：HTML 表格只渲染第一页 20 行，分页是前端 `pageChange()` 实现；完整 100 条在页面内嵌 `const dataList = [...]` 中，字段含 `address`（域名）、`title`、`full_country`、`category_name`、`monthly_visit`、`month_order_num`（页面表头「月销售额 / Monthly Sales」，第三方估算）、`social_link`。用 `json.JSONDecoder().raw_decode()` 从 `[` 起解析，勿用正则截断。
2. **逐站核验**：对 100 个域名全部跑 `/products.json?limit=250`，记录产品数、变体数、变体均价、最早商品创建日，与原榜单字段并列，输出独立 Sheet `D4-全球Top100全量核验` + 可复算 CSV。
3. **实测基准（2026-12-23）**：100 站覆盖 17 国（美国58、英国8、印度7、澳洲5、日本4、加拿大4、巴基斯坦3、法国2等）；63 站可读、37 站 403/404/超时/区域限制标「待补」；可读站产品数 >250 共33、51~250 共21、11~50 共8、0 共1（最小可读 82e.com 15 SKU，uk.gear.blizzard.com 返回 0 产品为空壳）。**有效 ≤10 SKU = 0**。因此该榜单是全球头部大站榜，只能作全球覆盖基准与发现入口，小 SKU 主榜必须另走补充发现路径。
4. **榜单月销售额口径**：`month_order_num` 为第三方估算，页面未说明算法，与 `monthly_visit` 一并列原始值供横向参考，不作为真实营收；部分站访问低而销售估值高，引用须谨慎。

## 店铺来源渠道（用户指定，必须覆盖）

| 来源 | 用途 | 实测限制（2026-12-23 核验） |
|---|---|---|
| `https://storeleads.app/reports/shopify/US/top-stores` | 美国 Shopify 店铺发现、创建时间交叉验证 | 免费 Top5 为 Barnes & Noble / EA / Levi's / Wendy's / QVC 等大站，不含 SKU 数；仅作发现与验证来源，不直接当 ≤10 SKU 样本池 |
| `https://sellercenter.io/top-shopify-stores/cn` | 全球 Top100 Shopify 站发现 | 公开月浏览量与社媒，不含 SKU 数与创建时间；仅作发现来源 |
| 搜索 `.myshopify.com` | 直接命中未绑自定义域名的轻量站 | `site:*.myshopify.com`、`"powered by shopify" + 类目词`、`inurl:/products/ "myshopify"`；需逐个用公开接口核验，含大量演示/测试站 |
| AdLibrarySpy 店铺档案 / GemPages 单品店榜单 | 主力发现路径：广告在投 + 创建时间（DNS+WHOIS 启发式）+ SimilarWeb 月访问 | 有 Cloudflare 与限流，遇 `Busy, please retry in 30 seconds.` 或 403 即停止重复请求，改用已检索快照；缺失一律「待补」，不写 0 |
| 全球单品店榜单与公开案例 | Omnisend `20 best one-product Shopify stores (2026)`、GemPages `22 Best One Product Shopify Store Examples in 2026`、Shopify Blog `15 Single-Product Website Examples`、SiteBuilderReport `21 Inspiring Examples (2026)`，及品牌/代理商公开 Shopify/Google Ads 报表案例 | 榜单中不少站已扩至 >10 SKU，必须逐一用 products.json 复核；公开案例可拿第一方销售额/订单数，优先级高于流量代理 |
| D1/D2/D3 候选反向找站 | 从众筹 / 亚马逊 / 广告候选反查品牌独立站 | 与前三方向形成交叉验证 |

每个候选域名必须记录「店铺来源渠道」「建站平台」与「国家/地区」，不得只给域名不给出处；主榜须体现跨区域覆盖（北美、大洋洲、欧洲、拉美/亚洲等），不得退化成美国单国样本。

## 核心列（不可省略）

**域名、国家/地区、网站创建时间、客单价、SKU 数量、预估流量**。

## 高客单价条件（v1.3.0，强制）

D4 查询同样必须输出「是否≥$200/€200」判定列与达标筛选视图。客单价为 products.json 变体均价估算（非真实 AOV）；USD/EUR 直接比较，其它币种须先取得已核实汇率（标注来源与日期）再折算，否则标「待补（非USD/EUR，未核实汇率）」。注意高客单样本常集中在非 USD 站（如 444 AUD、217.21 NZD），未核实汇率前不得直接判达标，也不得直接判不达标。

附加列：流量月份与来源、店铺/品牌、主营类目、店铺来源渠道、建站平台、变体数、价格下限、价格上限、客单价口径、在投 Meta 广告、近2年窗口判定、独立站销售情况、销售体量估算、置信度、可入局判定、入局方向、成长可能性、备注/待补、产品链接、月销代理下限USD、月销代理上限USD。

## SKU 数量与创建时间口径

1. **SKU 数量**：Shopify 用 `https://<domain>/products.json?limit=250&page=N` 翻页至空，取 `products` 数组长度作为**产品条目数（SKU 数）**，另记 `products[].variants` 的变体总数，两者分开写，不把变体数当 SKU 数。WooCommerce 用 `https://<domain>/wp-json/wc/store/v1/products?per_page=100` 或 `/wp-json/wc/v3/products`（需鉴权时改用站点产品页核对），统计返回总数与响应头 `X-WP-Total`。
2. **创建时间双证据**（并列写入同一单元格，标明各自精度）：
   - 第三方店铺档案（AdLibrarySpy / Storeleads）的 `Created`：DNS + WHOIS 启发式，**月精度**，不是精确开户日；
   - `products.json` 最早商品 `created_at`：**日精度**，代表公开上架下限，可能晚于实际开户日。
   - 只拿到其中一项时如实写单项，不推算另一项；两者都没有写「待补」。
3. 接口关闭或被反爬挡住时，用 `browser-automation-cdp` 打开 `/collections/all` 或 `/shop` 实际数商品卡片，记录「页面可见数」并标置信度；无法核实标「待核」，不臆填。

## 客单价口径

独立站真实 AOV 不公开，按以下顺序取值并注明：

1. 有公开披露（Shopify 案例、统计插件、公开访谈）→ 直接引用并记来源，标「高/中」。
2. 无公开数据 → 用 `products.json` 变体均价估算，标「**非真实 AOV；变体均价估算（中低置信）**」；不得把商品均价写成真实客单价。
3. 非 USD 站 → 先读首页 `og:price:currency` 或 JSON-LD `"currency"` 核实原币（ARS/PKR/EUR/AUD/NZD 等），客单价栏写「待补（原币；均值 X 原币）」，**绝不把原币数字当作美元或按未核实汇率折算**。2026-12-23 曾把 `caadrl.com` 的 50.20 EUR 误记 $50.27、`pixelmug.com` 的 139.20 AUD 误记 $139.20，并把 `aqualo.store` 的 51,653.64 ARS 误判为异常高价，均已在 15:10 全球版纠正。
4. 价格缺失 → 填价格区间，客单价栏写「待补」。

## 预估流量口径

- 优先采用 AdLibrarySpy 展示的 SimilarWeb **精确域名月访问**，必须同时标注**月份与环比**（例：`约301万（SimilarWeb 2026-10，+44%）`）。
- 不得把社媒粉丝、广告条数、页面浏览量当作流量；广告条数另设「在投 Meta 广告」列。
- **未测得一律填「待补」，绝不写 0**；同时记录受限来源（Cloudflare / 限流 / 未收录）。
- 若品牌或代理商公开第一方 Shopify/Google Ads 报表（如 Bahtana 3,066 单 / $130,749、SKINNICA $209K / 300+ 单），可直接写入「销售体量估算」并标「高置信（第一方披露）」，优先级高于流量代理；同时必须写明口径（累计或区间、统计截止日、是否含广告归因、收入不等于利润）。

## 销售体量代理指标与月销代理公式

轻量站常是测试站或 dropshipping 落地页，不能因「有站」就判有销量。至少核 2 项：产品页评论数与评价时间分布、社媒粉丝与互动、Similarweb/流量估算、Trustpilot/Reddit 讨论、支付/运费政策与退换货条款、上架时长。批量抓商品页如遇 `local_rate_limited` / 429，站内评论数统一标「待补」，改用 Amazon / Trustpilot 公开评论做口碑代理并写明。

在同时取得「预估流量」与「客单价估算」时，用统一代理公式做横向比较（**低置信，不是真实营收，不输出保本 CPA**）：

```
月销代理下限 USD = 月流量 × 1.2%（DTC 中位转化率代理）× 客单价估算 × 0.7
月销代理上限 USD = 月流量 × 1.2%（DTC 中位转化率代理）× 客单价估算 × 1.3
```

任一输入为「待补」时，公式单元格输出「待补」，不输出 0。

## 异常站排除规则（必做）

以下样本**单列「边界对照与异常站」Sheet，不进近 2 年主榜**：

- 异常高价 / 价格明显偏离合理价带（如 1 SKU 便携榨汁机标价 $4,741+）；
- 分类与商品不符、品牌一致性存疑；
- 演示站 / 测试站 / 无实质内容的 `.myshopify.com` 样本；
- 无评价且无流量的空壳站；
- 窗口外创建且首批商品亦在窗口外的站点。

排除动作与理由必须在「说明与待补」可追溯。

## 参考脚本

`scripts/collect_small_dtc.py` 可批量核验候选域名的 Shopify/WooCommerce 产品数与价格分布，输出 CSV 供人工复核；脚本只采集公开接口，不绕过登录或权限。
