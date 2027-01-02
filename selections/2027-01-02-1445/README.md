# 2027-01-02 14:45 亚马逊 Best Sellers × 户外火盆与庭院取暖（v2.3.1）

> **后续复核（2027-01-02 17:10）**：本批提出的「次优切口 = $130–190 加厚陶土/钢制钟形壁炉 chiminea + 支架 + 防雨盖」经 `selections/2027-01-02-1710/` 精确验证后**撤回**——79 个 ASIN 逐页核实，chiminea 主体 0 款销量 >300，该价带最高仅 200+ bought in past month，独立站与 Walmart/Wayfair 已充分覆盖。

## 结论先行

- **主表 44 行**（40–100 档 18 / 100–200 档 19 / 200+ 档 7），产品图列内嵌 44 张正方形缩略图；7 个关键词簇判定：**激烈 32 行 / 中等 12 行 / 偏弱 0 行 → 可入局判定 0 通过**。
- 本批为「冬季旺季 + 高客单」方向的反证：亚马逊需求真实（13 行月销 ≥1,000 件、最高 4K+），但美国独立站赛道被 **Solo Stove(2011)、Breeo(2005)、Tiki(2009)、Mr. Heater(1996)、Woodland Direct(2004)** 等老牌品牌站与专业壁炉经销商占位，几乎不可能满足「建站 <2 年 + 权重低 + 转化不完善」的偏弱五项硬规则。
- **次优切口（仅作后续验证，非本批通过项）**：$130–190「加厚陶土/钢制钟形壁炉 chiminea + 金属支架 + 防雨盖」组合。独立站 Tiki Brand（$499）与 Blue Rooster（$489）集中在 $400+ 设计段，与 Amazon $40–200 段形态价带错开；需先核实 CSA/防火合规、陶土破损率与冬季海运破损理赔后再小批量测试。

## 采集与筛选口径

| 项目 | 口径与结果 |
|---|---|
| 平台 / 榜单 / 市场 | 亚马逊美国站 `Best Sellers`（`/gp/bestsellers/lawn-garden/`）单平台单品类；抓取日 2027-01-02 |
| 品类 | 户外火盆与庭院取暖（Patio, Lawn & Garden › Outdoor Heating & Cooling），15 个子节点 |
| 节点清单 | 13638732011 根榜、9001138011 火盆与户外壁炉、14107621 户外火盆、10044115011 户外火桌、3742251 户外壁炉、16135375011 桌面壁炉、3742201 Chimineas、16135374011 火圈、553782 户外取暖器、9001154011 火玻璃、3480670011 火盆盖、3480671011 火星网、3563995011 柴火架、10253330011 火盆配件、13638748011 取暖器罩 |
| 抓取规模 | 15 节点 × 30 卡 = 450 卡；≥$40 且剔室内电壁炉后 192 个 ASIN 逐页核实；193 条页面记录（1 条无标题未入表） |
| 入表门槛 | USD ≥40（40–100 / 100–200 / 200+ 下含上不含）且 `bought in past month` > 300；入表 44 行，139 行入「销量待补/不达标」清单（`data/waitlist.json`） |
| 价格带均值 | 40–100 档 $67.75 / 100–200 档 $146.16 / 200+ 档 $314.13 |
| 市场体量 | 按各节点 Top10 可见销量徽标下限合计（件数口径：大 ≥5 万 / 中 1–5 万 / 小 <1 万）：户外取暖器「中」（≥15,700 件），其余入表节点「小」（火盆桌 ≥4,800、火盆 ≥5,900、火盆与户外壁炉 ≥6,500、柴火架 ≥3,400；火盆盖 Top10 0/10 有徽标）。金额体量为均价×下限估算，具体逐节点依据见表格「市场体量依据」列 |
| 表格列 | 26 列主表（含产品图、产品关键词、产品身份标识、销量>300验证、市场体量依据、独立站建站时间、独立站赛道竞争度等）+ 7 列入局评估；按 v2.3.0 去掉「对手流量、溢价空间（USD）、置信度、备注」，证据转写本 README 与 `data/rows_evidence.json` |

## 独立站竞争证据（WebSearch 降级口径）

Google / Bing 直连不可用，采用 WebSearch 定向检索 + 域名 RDAP（`rdap.org`）+ 首页转化信号实测（7 项：购物车、评论/UGC、订阅邮件、组合购、优惠码、退换/支付背书、多币种），置信度统一「中」；对手流量未取得，表内不列。逐站 RDAP 与首页信号原始数据见 `data/sites_check.json`，逐行证据见 `data/rows_evidence.json`。

| 关键词簇 | 入表行 | 独立站样本（RDAP 注册日） | 数量 | 建站时间 | 权重 | 转化体系 | 判定 |
|---|---:|---|---:|---|---|---|---|
| outdoor propane heater | 13 | mrheater.com(1996-09-04)、campchef.com(1996-03-13)、infratech.com(1995-03-09)、heatstripusa.com(2013-09-09)、woodlanddirect.com(2004-05-17)、usfireplacestore.com(2019-03-31) | 6 | 中位约 19 年 | 高 | 完善（cart/评论/退换/多币种等 5–7 项） | 激烈 |
| propane fire pit table | 8 | aj-enjoy.com(2021-12-28, Shopify 98 SKU)、smartfirepits.com(2026-01-14)、wesellfirepits.com(2021-11-22, 140 SKU)、firepitcollective.com(2020-08-24)、theoutdoorplus.com(/)、woodlanddirect.com(2004)、usfireplacestore.com(2019) | 7 | 中位约 6 年 | 高 | 完善 | 激烈 |
| firewood rack | 8 | firewoodracks.com(/, 美国制造、836 条评价、$169–281)、woodlanddirect.com(2004)、usfireplacestore.com(2019)、sunnydazedecor.com(/) | 4 | 中位约 12 年 | 中 | 完善 | 中等 |
| smokeless wood burning fire pit | 6 | solostove.com(2011-07-11)、breeo.com(2005-04-19, Shopify Plus 109 SKU、均价 $848.61)、firepitcollective.com(2020)、smartfirepits.com(2026)、wesellfirepits.com(2021)、woodlanddirect.com(2004) | 6 | 中位约 15 年 | 高 | 完善 | 激烈 |
| wood burning fire pit | 5 | solostove.com(2011)、breeo.com(2005)、sunnydazedecor.com(/)、wesellfirepits.com(2021)、woodlanddirect.com(2004)、firepitcollective.com(2020) | 6 | 中位约 11 年 | 高 | 完善 | 激烈 |
| tabletop fire pit | 2 | solostove.com(2011, Mesa 系列)、firepitcollective.com(2020)、aj-enjoy.com(2021)、sunnydazedecor.com(/) | 4 | 中位约 11 年 | 中 | 完善 | 中等 |
| fire pit accessories | 2 | sunnydazedecor.com(/)、wesellfirepits.com(2021)、woodlanddirect.com(2004)、firepitcollective.com(2020)、usfireplacestore.com(2019) | 5 | 中位约 10 年 | 中 | 完善 | 中等 |

**对手流量与溢价段（不入表）**：SimilarWeb / Ahrefs 未取得可核实时点数据，对手流量一律 `/`；同款/同类独立站中位价与 Amazon 平台价存在明显价带错位（如 Breeo X 系列 $299+、Tiki Chiminea $499、Blue Rooster $489、Woodhaven 柴火架 $169–281，而 Amazon 入表价 $41.39–479.99），但高价带由老站评价与认证背书支撑，无法换算为可套利溢价，故「溢价空间（USD）」列全部 `/`，不编造数字。首页信号未取到的站点（solostove.com、firepitcollective.com、woodlanddirect.com 等 8 家）以 WebSearch 可核实信息保守归类，样本域龄与总域名数以 RDAP/检索结果为准。

## 受限与数据纪律记录

1. Amazon 高频请求触发临时 `checkpoint/continue` 风控；按规则降速至单页间隔 ≥5.5 秒、等待 3.2 秒、遇 checkpoint 退避 20 秒重试，后续 192 页 0 checkpoint 完成；未登录、未破解反爬。
2. Google / Bing 直连不可用，独立站数量与域名以 WebSearch 定向检索去重口径统计，非 Google 前 2 页精确计数。
3. 剔除室内电壁炉/嵌入壁炉、温室与帐篷电热器、引火块等非户外火盆品类（标题关键词过滤明细可复算于 `data/pages_raw.json` 与 `data/rows_final.json`）。
4. 品牌/卖家列在 `#bylineInfo` 未抓到时打 `/`；评分、评论数缺失打 `/`；价格、销量均为 2027-01-02 快照。
5. 结果仓库 `kevin891021/Product-Selection` 仅放选品批次；规则本体在 `kevin891021/Products`。
