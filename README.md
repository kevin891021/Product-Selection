# Product-Selection

全渠道选品存档仓库。每次选品结果推送至 `selections/<YYYY-MM-DD-HHMM>/` 目录（早期 2026-12-23 批次为 `selections/2026-12-23/`）。

**提交标题规范（2026-12-23 起）**：每次选品一次独立提交，标题固定为 `YYYY-MM-DD HH:MM <选品方向>`，例如 `2026-12-23 14:00 D1 众筹平台近6/12个月TOP10`。

**最新批次**：`selections/2027-01-02-1245/` — **v2.0/v2.1 新规则首跑**：亚马逊 美国站 Best Sellers × 宠物用品（4 个子类目节点；USD 40–100/100–200/200+ 三档；销量>300；主表含平台/榜单/类目/产品图/产品关键词/ASIN/销量/评论数量/市场体量/独立站建站时间/独立站赛道竞争度；产品图列为内嵌正方形缩略图（v2.2.0）；v2.3.0 起去掉 对手流量/溢价空间（USD）/置信度/备注 四列（主表 26 列），这四项证据写在批次 README 与 rows_evidence.json；入表 8 行：40–100 档 6、100–200 档 2、200+ 档 0；竞争判定：围栏与狗笼家具偏弱、骨科狗床/狗笼/后座延伸垫激烈；Google/Bing 不可达，竞争判定为 WebSearch 降级口径）。此前：`selections/2026-12-29-1412/` — D6 欧洲平台销售榜（Cdiscount 法国偏好类目：沙发/狗粮/LEGO，真实浏览器 Meilleures ventes 榜，33 行全标重点查看）。此前批次：`selections/2026-12-25-1405/` — D5 Etsy 类平台关键词定向验证跑批（v1.8.0 D5 首跑：婚庆手捧花/定制皮革包/宠物定制，热度代理三档全标「重点查看」，缺失打 /）。此前批次：`selections/2026-12-25-1105/` — D4 全球 ≤10 SKU 小站关键词定向验证跑批（v1.6.0 规则首跑：家居/工具/宠物三组词、流量三档标注「重点查看」、缺失打 /、无「说明与待补」Sheet、流量待补清单入批次 README）。此前批次：`selections/2026-12-23-1520/` — D1-D4 高客单价 ≥$200/€200 筛选（新增条件首跑）；`selections/2026-12-23-1510/` — D4 全球 Shopify ≤10 SKU 小站（近 2 年，含 Sellercenter 全球 Top100 全量核验 + 16 站全球主榜，覆盖美/澳/新/德/阿根廷/巴基斯坦等）；`selections/2026-12-23-1449/` — D4 Shopify ≤10 SKU 小站首版（偏美国样本，已被 1510 全球版取代）；`selections/2026-12-23-1414/` — D3 Google / Meta 近 5 年持续投流 TOP10；`selections/2026-12-23-1408/` — D2 亚马逊近 6 个月增长 TOP10；`selections/2026-12-23-1400/` — D1 众筹平台四张 TOP10 榜。

**规则仓库**：[`kevin891021/Products`](https://github.com/kevin891021/Products)（`rules/` 放规则本体、根 README 为规则总览；本仓库只放选品结果批次）。

**选品规则技能（现行 v2.3.1）**：`skills/omnichannel-product-selection/`（分发包 `skills/omnichannel-product-selection-v2.3.1.zip`；v2.2.0 产品图内嵌缩略图、v2.3.0 去掉对手流量/溢价空间（USD）/置信度/备注四列）——北美独立站溢价选品：亚马逊/Etsy/众筹三源、单平台单品类、USD 40–100/100–200/200+ 三档、销量>300、Google 独立站竞争判定（偏弱/中等/激烈）、主表必备列（平台/榜单/类目/产品图/产品关键词/产品身份标识/销量/评论数量/市场体量/独立站建站时间/独立站赛道竞争度）、亚马逊美国站五大榜单固定入口；v1.x 的 D1–D6 六方向体系自 v2.0.0 起已替换，以下仅作历史存档。**（v1.9.0，分发包 `skills/omnichannel-product-selection-v1.9.0.zip`）**，固化 D1 众筹 / D2 亚马逊增长 / D3 Google+Meta 长期投流 / D4 **全球**近 2 年 ≤10 SKU 小型独立站 / D5 **Etsy 类平台**产品榜单（热度代理三档，按独立站规则）/ D6 **Cdiscount 类欧洲平台销售榜**（榜单代理三档，真实浏览器+robots 红线）（域名、国家/地区、网站创建时间、客单价、SKU 数量、预估流量 + Sellercenter 全球 Top100 全量核验）四条方向与统一入局分析、Excel 列契约、GitHub 推送规范；**2026-12-23 起 D1-D4 通用高客单价条件：登记客单价/产品单价（含币种与档位口径）并输出「是否≥$200/€200」判定列与达标筛选视图**；**2026-12-25 起 D4 关键词定向与流量三档：>3,000 入表并标「重点查看」、<3,000 不需要、无流量不入 Excel 单列「流量待补」清单（批次 README）**；**2026-12-25 起缺失值一律打 /（不写「待补」不编造）、Excel 取消「说明与待补」Sheet、除独立站外核心字段完整度 <70% 的批次整批不写入 Excel**；协作技能集成 `dropshipping-product-research`（判断框架层）与 `crowdfunding-product-research`（降级路径），并内置标准调用提示词；**2026-12-25 起表格表达规范：置信度只写高/中/低、入局方向按判定×置信度给清晰建议（可以尝试/小规模验证后再尝试/暂不建议）、缺失值与判定词不带括号背景**。

## 目录规范

```
selections/<YYYY-MM-DD>/
├── 众筹选品_<YYYY-MM-DD>.xlsx         # 选品主表（汇总 + 近1/3/6个月TOP + 说明与待补）
├── 众筹选品_参考判断_<YYYY-MM-DD>.xlsx # 参考选品判断（门槛/证据卡/零售竞品/淘汰/单位经济模板/来源）
├── 众筹选品_近2年独立站稀缺_<YYYY-MM-DD>.xlsx # 近2年众筹高金额 × 独立站供给稀缺交叉筛选
├── README.md                          # 本期结论摘要与待核清单
├── data/                              # 可复算的源数据 CSV
│   ├── data_1month.csv
│   ├── data_3month.csv
│   ├── data_6month.csv
│   └── data_notes.csv
└── data_2year/                        # 近2年交叉筛选源数据 CSV
    ├── data_2year.csv / data_1year.csv / data_6month.csv
    ├── data_excluded.csv
    └── data_notes.csv

selections/<YYYY-MM-DD-HHMM>/          # 技能化选品批次（D1~D4）
├── README.md                          # 本批次结论摘要与待补清单
├── <方向>_<主题>_<YYYY-MM-DD>.xlsx    # 主表
└── data/                              # 可复算 CSV 与源数据池
```

## 统计口径

- **时间窗口**（以项目结束日归属，众筹中项目按上线日）：近1个月 / 近3个月 / 近6个月
- **列**：日期、产品、类目、众筹金额、产品链接（+ 币种/汇率/折算USD/平台/支持人数/置信度备注）；近2年交叉筛选另附「独立站稀缺等级」「独立站供给核对与判断」两列
- **独立站稀缺等级**：高＝仅品牌官方 Shopify/WooCommerce 站或众筹预售在售，无第三方独立站/Amazon 正规在售；中高＝官方站+联盟/少量经销商；中＝官方站+部分第三方或强对标已占；低-对照＝已铺开（排除项）
- **数据纪律**：只登记公开检索到的真实数字；未取得的官方链接标「待补」，边界日期标「待核」，不编造数据
- **汇率口径**：HKD→USD 0.1276、GBP→USD 1.2995（Google Finance 2026-12-07）、EUR→USD≈1.12（ECB 2026-11-02）；JPY/KRW 以报道披露美元数为准

## 覆盖平台

Kickstarter、Indiegogo、BackerKit、Gamefound、Makuake、Wadiz、MYFEEL、Mystartr、Fueladream、Ulule、KissKissBankBank、Startnext、Pozible、Crowdfunder 等（各期覆盖情况与待补清单见 xlsx「说明与待补」表）。
