# D4 小型独立站（≤10 SKU）选品细则

## 目标

找出 `.myshopify.com` 或 WordPress(WooCommerce) 建站、**全站 SKU 数量 ≤ 10** 的网站，记录**域名、客单价、SKU 数量**，作为「轻 SKU、单品/少品打法」的实证样本。

## 发现路径

1. 搜索索引：`site:*.myshopify.com`、`"powered by shopify" + 类目词`、`inurl:/products/ "myshopify"`、`"wp-content/plugins/woocommerce" + 类目词`；也可从 D1/D2/D3 候选反向找单品站。
2. 公开接口核验（优先，避免只看导航猜 SKU）：
   - Shopify：`https://<domain>/products.json?limit=250`（或 `/collections/all/products.json?limit=250`），统计 `products` 数组长度；如分页继续翻页至空。注意区分「商品数」与「变体数」，本规则默认按**产品 SKU（含变体单列说明）**统计并注明口径。
   - WooCommerce：`https://<domain>/wp-json/wc/store/v1/products?per_page=100` 或 `/wp-json/wc/v3/products`（需鉴权时改用站点产品页核对），统计返回总数与响应头 `X-WP-Total`。
3. 反爬或接口关闭时，用 `browser-automation-cdp` 打开站点 `/collections/all` 或 `/shop` 实际数商品卡片，记录「页面可见数」并标置信度；无法核实则标「待核」，不臆填。

## 核心列

**域名、客单价、SKU 数量**。附加列：建站平台（Shopify / WooCommerce / 其它）、主营产品、类目、产品链接、价格区间、客单价估算口径、销售体量估算、独立站销售情况、置信度、可入局判定、入局方向、成长可能性、备注/待补。

## 客单价口径

独立站通常不公开 AOV。按以下顺序取值并注明：

1. 有公开数据时（如内置统计插件、公开案例、Shopify 应用评论中披露）→ 直接引用并记来源，标「高/中」。
2. 无公开数据时 → 用全站商品价格分布估算（均价或主力套装价），标「客单价估算（非真实 AOV）」与「中低/低置信度」；不得把商品均价写成真实客单价。
3. 客单价缺失但可核商品价格 → 填价格区间，客单价栏写「待补」。

## 销售体量代理指标

轻量站常是测试站或 dropshipping 落地页，不能因「有站」就判为有销量。至少核 2 项：产品页评论数与评价时间分布、社媒粉丝与互动、Similarweb/流量估算、Trustpilot/Reddit 讨论、支付/运费政策与退换货条款、上架时长。无证据填「待补」。

## 参考脚本

`scripts/collect_small_dtc.py` 可批量核验候选域名的 Shopify/WooCommerce 产品数与价格分布，输出 CSV 供人工复核；脚本只采集公开接口，不绕过登录或权限。
