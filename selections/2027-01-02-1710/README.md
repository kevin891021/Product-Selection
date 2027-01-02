# 2027-01-02 17:10 亚马逊 Best Sellers × chiminea 壁炉切口精确验证（v2.3.1）

## 结论先行：切口不成立，剔除

- **本批 0 行入 Excel 主表**：按 v2.3.1 硬门槛（USD ≥40 且 `bought in past month` > 300），79 个 ASIN 逐页核实后，**没有一款 chiminea / chimenea（钟形壁炉）主体商品销量 > 300**；因此按「无销量数据/不达标不入 Excel」纪律，本批**不生成产品 xlsx**，仅交付本 README 与 `data/` 可复算证据（含 30 条 `waitlist.json`、2 条 `excluded.json`）。
- **$130–190 切口价带证伪（事实级）**：该价带共 13 款 chiminea 主体，仅 6 款有可见销量徽标，最高为 Panovue 45" 金属 chiminea（$149.99，**200+ bought in past month**，未过 300 门槛）；其余为 100+ / 50+ 或无徽标。
- **独立站侧同样不放行（事实级）**：Blue Rooster（1998 起专营铸铝 chiminea，提供全年防雨罩、炉排、燃气改装套件与终身质保）、Tiki Brand（2009，$499）、Sunnydaze（2014，$369）、Bali Outdoors（2025）等已覆盖该形态；Walmart / Wayfair 在 $106.90–189.51 段已铺货（Safavieh $154.15、BALI $136.99–166.49、Heatmaxx $189.51、SinglyFire $122.97），$130–190 并非「独立站价带空白」，而是亚马逊与平台零售均已验证的成熟低价段。
- **对上一批结论的修正**：`selections/2027-01-02-1445/` README 提出的「次优切口 = $130–190 加厚陶土/钢制 chiminea + 支架 + 防雨盖」经本批精确验证后**予以撤回**；该判断当时基于独立站 $400+ 与 Amazon $40–200 的形态价带错位（推断级），但未核实 chiminea 节点真实销量密度，实抓后证伪。

## 采集与验证漏斗

| 阶段 | 口径与结果 |
|---|---|
| 长尾搜索 | 4 组核心词 × 2 页（clay chiminea with stand and cover / cast iron chiminea 45 inch rain lid cover / chiminea outdoor fireplace wood burning with cover / large chiminea 150 180 cast iron clay），加 Chimineas(`3742201`) 与 Outdoor Fireplaces(`3742251`) 两榜 Top30 |
| 去重与筛选 | 搜索卡 384 条 + 榜单卡 60 条 → 去重 295 ASIN → 含 chiminea/chimenea 标题 109 条 → 剔除罩/点燃块/香薰碗等配件与明显越界价带后 **79 个 ASIN 逐页核实**（79/79 成功，0 checkpoint） |
| 入表门槛 | USD ≥40（三档下含上不含）且 `bought in past month` > 300；**入表 0 行**；30 款 chiminea 主体进 `data/waitlist.json`，2 款罩/配件进 `data/excluded.json` |
| 另发现 | 核实页中有 4 款 >300 徽标商品（$109.99–139.98，400+ / 500+ / 600+ / 1K+），但均为普通圆形火盆（Fire Pit），非 chiminea 主体，按单品类纪律不计入本切口径 |
| 市场体量 | Chimineas 节点 Top10 可见销量徽标下限合计 ≥300 件（4/10 条有徽标），均价 $178.12，估算 ≥$53,436.00/月 → **小**（大 ≥5 万 / 中 1–5 万 / 小 <1 万） |

## $130–190 切口价带 13 款明细（全部未过 300 门槛）

| 价格（USD） | 销量徽标原文 | 代表商品 |
|---:|---|---|
| 169.99 | 100+ bought in past month | BALI OUTDOORS Chiminea Outdoor Fireplace |
| 164.58 | / | Safavieh Lima Copper and Black Chiminea |
| 155.37 | / | Outdoor Beige Clay Chiminea with Metal Stand |
| 154.99 | 100+ bought in past month | Grey Portable Clay Chiminea with Lid |
| 149.99 | 200+ bought in past month | Panovue 45" Metal Chiminea with Grill & Fire Poker |
| 149.99 | 50+ bought in past month | Giantex Wood Burning Chiminea |
| 149.99 | 50+ bought in past month | BALI OUTDOORS Fire Pit Wood Burning Chiminea |
| 149.99 | / | Metal Chiminea with Premium Rain Cap |
| 149.99 | 50+ bought in past month | 39" Square Chiminea with Grill |
| 149.90 | / | ENDARK 46-Inch Metal Chiminea |
| 144.11 | / | Safavieh Cartagena Silver and Black Chiminea |
| 其余 2 款 | / | 见 `data/waitlist.json` 完整 30 条 |

## 独立站竞争证据（WebSearch + RDAP + 首页信号降级口径）

| 独立站 | RDAP 注册日 | 首页转化信号 / 可核实价格 | 结论 |
|---|---|---|---|
| thebluerooster.com | 1998-11-07 | 铸铝 chiminea 专营，全年罩/炉排/燃气改装/终身质保，$489 段 | 老站、转化完善、$130–190 可用配件与罩覆盖 |
| tikibrand.com | 2009-12-17 | cart + reviews 等 5–7 项，$499 设计段 | 老站、权重中高 |
| sunnydazedecor.com | 2014-07-24 | 7/8 项信号，$369 钢制chiminea | 老站、转化完善 |
| usfireplacestore.com | 2019-03-31 | 5–7 项信号 | 专业经销商 |
| woodlanddirect.com | 2004-05-17 | 专业壁炉经销商 | 老站 |
| balioutdoors.com | 2025-07-20 | cart + reviews，Walmart 同步铺货 $136.99–166.49 | 新站但平台铺货，非独立站空白 |
| vevor.com | 2009-12-28 | 4/8 项信号，Walmart $106.90 | 老站、平台矩阵 |

**事实 / 推断分级**：域名注册日、首页信号、Amazon 徽标与 Walmart/Wayfair 价格为**事实**（可复算于 `data/` 与检索记录）；「$130–190 段被平台零售充分覆盖，无法靠独立站价带错位获取溢价」为基于上述事实的**推断**；对手流量与溢价空间均未取得可核实数据，一律 `/`，不编造估值。

## 数据纪律与交付说明

1. 采集使用真实 Chrome CDP 低频访问（单页间隔 ≥6.5 秒、checkpoint 退避 60 秒），79 页 0 checkpoint、未登录、不硬闯。
2. Google / Bing 直连不可用，独立站枚举为 WebSearch 定向检索去重口径，非 Google 前 2 页精确计数；判定置信统一「中」。
3. 本批 0 行入表，按 v2.3.1 不生成产品 xlsx；证据留存于 `data/`：`search_raw.json`、`candidates.json`、`pages_raw.json`、`waitlist.json`、`excluded.json`、`sites_check.json`、`rows_final.json`（空数组）、`rows_evidence.json`（空数组）。
4. 结果仓库 `kevin891021/Product-Selection` 仅放选品批次；规则本体在 `kevin891021/Products`。
