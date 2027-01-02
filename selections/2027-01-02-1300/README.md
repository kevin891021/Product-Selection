# 2027-01-02 13:00 亚马逊-家居香氛（Best Sellers）

## 一、本次运行参数

| 项 | 值 |
|---|---|
| 平台 | 亚马逊 美国站（amazon.com） |
| 榜单 | **Best Sellers**（`https://www.amazon.com/gp/bestsellers/`，五大榜第 1 个） |
| 品类 | 家居香氛（Home Fragrance）→ 覆盖 3 条线：香薰蜡烛、无火扩香/藤条扩香、香氛机（无水扩香机） |
| 抓取节点 | 15 个：Home Fragrance 根 `3734741`、藤条扩香 `13980711`、香氛喷雾 `3734811`、香氛配件 `3734761`、芳疗扩香机 `16250381`、芳疗蜡烛 `16250371`、罐装蜡烛 `3734481`、蜡烛套装 `3734301`、烛台 `3734591`、特色蜡烛 `3734531`、柱蜡 `3734431`、香囊 `3734801`、干花香 `3734791`、线香 `13980701`、除味剂 `213399347011`（抓取超时 0 条） |
| 价格分层 | USD 40–100 / 100–200 / 200+（下含上不含） |
| 销量门槛 | `bought in past month` > 300 |
| 抓取时间 | 2027-01-02 13:04–13:21（Chrome 真实浏览器，低频访问，未登录） |
| 规则版本 | omnichannel-product-selection **v2.3.1** |

## 二、样本与覆盖

- 14 个节点各取 Best Sellers Top30，共 **420** 张商品卡，去重后 **383** 个 ASIN（跨节点重复 37 条）。
- 价格 < $40 的卡片 **391** 条（家居香氛大盘以 $10–30 蜡烛/香氛为主），无标价 10 条；**≥ $40 去重后 16 个候选**。
- 16 个候选逐个打开商品页核实价格、`bought in past month`、评论数、主图、品牌：
  - 全部有销量徽标，最低 `400+ bought in past month`，**销量 > 300 全部通过（16/16）**；
  - 0 个因销量不过门槛被剔除；0 个进「销量待补」；
  - 价格档：40–100 档 **15** 条、100–200 档 **1** 条、200+ 档 **0** 条。
- 数据完整度：核心字段（产品/品类/价格 USD/销量/产品链接）齐备 16/16 = 100%，≥ 70% 门槛通过。

## 三、分档样本与剔除清单

| 价格档 | 候选 | 过销量门槛 | 入表 | 说明 |
|---|---|---|---|---|
| 40–100 | 15 | 15 | 15 | 全部入表（含 3 款 Amber 香氛机、3 款酒店香氛精油、2 款 NEST 藤条扩香及补充液、3 款 Pura 生态替换装/主机、1 款蜂蜡柱蜡、1 款 DedCool 空间喷雾、1 款 Lampe Berger 补充液） |
| 100–200 | 1 | 1 | 1 | AROMADD 3500 Sq Ft 全屋香氛机 $159.99 |
| 200+ | 0 | 0 | 0 | 上述节点 Top30 无 ≥ $200 且过门槛的样本 |
| 合计 | 16 | 16 | 16 | — |

**价格 < $40（按规则不入表，不逐条列示）**：391 张卡片，典型为 $8–30 的罐装蜡烛、香氛喷雾、香囊、线香、藤条扩香套装；完整商品卡见 `data/lists_raw.json`。

**销量不足门槛**：0 条。

**销量待补（无徽标）**：0 条。

**抓取失败节点**：`除味剂`（`213399347011`）重试 3 次均 CDP 超时，记 0 条，未估算。

## 四、市场体量（各节点 Best Sellers Top10 月销下限合计）

| 节点 | Top10 月销下限合计 | 估算月销金额 | 判定 |
|---|---|---|---|
| Home Fragrance 根榜 | ≥94,000 件 | ≥$1.20M | 大 |
| 藤条扩香与精油 | ≥74,000 件 | ≥$1.35M | 大 |
| 香氛配件 | ≥46,400 件 | ≥$0.91M | 中 |
| 香氛喷雾 | ≥31,700 件 | ≥$0.50M | 中 |
| 罐装蜡烛 | ≥122,000 件 | ≥$2.25M | 大 |
| 柱蜡 | ≥19,200 件 | ≥$0.53M | 中 |
| 芳疗扩香机 | ≥86,000 件 | ≥$2.68M | 大 |

口径：取各节点 Top10 的 `bought in past month` 展示值下限（`10K+` 取 10,000）求和，为下限值；金额＝各条月销下限 × 抓取日售价。门槛：大 ≥5 万件/月、中 1–5 万件/月、小 < 1 万件/月。藤条扩香 #5 无徽标（按 0 计），故为下限。

## 五、独立站赛道竞争判定（口径与局限，必读）

- **检索通道受限**：Google 美国区被 `/sorry` 验证码拦截，Bing/DDG/Brave/Qwant/Ecosia/Mojeek 均被出口代理阻断，按规则降级为 **WebSearch 同口径检索**。本次 8 次检索均未返回可用独立站在售结果（返回的是 Amazon 商品页、测评/博客或地区无关站），**独立站数量与证据由人工逐一定向核验**（RDAP 注册日 + 首页抓取转化信号），不采用 WebSearch 的「0 家」结论。
- 因此「独立站数量」= **该关键词簇人工核验到、且在售同类产品的独立站家数**（不宣称是 Google 前 2 页 20 条里的家数）；内部置信度统一记「中」，而**能否补 Google 前 2 页计数**列入待办。
- 转化体系按首页信号核对：购物车结账、评价组件（Judge.me/Yotpo/Reviews.io 等）、邮件订阅、优惠码、退换/保修、多币种。
- 对手流量：未接入 SimilarWeb/DR，全部 `/`（不编造）；对手权重按域名年龄 + 品牌规模 + 独立站数量给「高/中/低」代理判定。

**核验到的独立站样本（RDAP 注册日 / 首页信号）**

| 域名 | 注册日 | 购物车 | 评价 | 订阅 | 备注 |
|---|---|---|---|---|---|
| pura.com | 1995-08-25 | ✓ | ✓ | ✓ | Pura 官方，品牌闭环 |
| thymes.com | 1996-02-11 | ✓ | ✓ | ✓ | Thymes 官方 |
| yankeecandle.com | 1996-04-22 | 未取到 | 未取到 | 未取到 | 403 拦截，仅 RDP 记录 |
| air-scent.com | 1996-06-27 | 未取到 | 未取到 | 未取到 | 证书链异常未取到首页，B2B 香氛老牌 |
| voluspa.com | 2000-09-06 | ✓ | ✓ | ✓ | 香薰蜡烛品牌直营 |
| bluecornbeeswax.com | 2000-07-22 | 未取到 | 未取到 | 未取到 | 手工蜂蜡老站，抓取失败 |
| diptyqueparis.com | 2001-04-17 | ✓ | — | ✓ | 品牌直营 |
| hotelcollection.com | 2003-04-15 | ✓ | ✓ | ✓ | 酒店香氛品牌直营 |
| diffuserworld.com | 2003-04-30 | ✓ | — | ✓ | 扩香机老站 |
| scentiment.com | 2004-06-03 | ✓ | — | ✓ | 香氛机/精油 DTC |
| maisonberger.com | 2009-01-09 | 未取到 | 未取到 | 未取到 | 品牌旧域（官网为 maison-berger.com，域 2017-10-26） |
| themagicscent.com | 2014-05-20 | ✓ | ✓ | ✓ | 酒店香氛 DTC |
| dedcool.com | 2015-09-25 | ✓ | ✓ | ✓ | DedCool 品牌直营 |
| aromaretail.com | 2016-09-15 | ✓ | ✓ | ✓ | 商用香氛 DTC |
| nestnewyork.com | 2017-03-03 | ✓ | ✓ | ✓ | NEST 品牌直营 |
| honeycandlesusa.com | 2018-11-13 | ✓ | ✓ | — | Honey Candles 美国站（Shopify） |
| vinevida.com | 2019-12-06 | ✓ | — | ✓ | 精油/香氛油 DTC |
| namastehomeproducts.com | 2020-01-30 | ✓ | — | — | 蜂蜡手工蜡烛小站 |
| airversa.com | 2021-09-13 | ✓ | — | ✓ | 无水扩香机 DTC |
| capriblue.com | 2025-03-28 | 未取到 | 未取到 | 未取到 | 域龄短（可能转手/重建），抓取失败 |
| homecourt.co | 未取到 | ✓ | ✓ | ✓ | 家居香氛 DTC，站可访问 |
| bigdipperwaxworks.com | 未取到 | ✓ | ✓ | — | 手工蜂蜡站，站可访问 |

**关键词簇判定**

| 关键词簇 | 入表条数 | 独立站数 | 建站时间 | 权重 | 转化体系 | 判定 | 说明 |
|---|---|---|---|---|---|---|---|
| hotel diffuser oil | 3 | 5 | 中位约 12 年（1996–2019） | 高 | 完善 | **激烈** | Hotel Collection(2003)、Air-Scent(1996)、Aroma Retail(2016)、The Magic Scent(2014)、VINEVIDA(2019) 占位 |
| waterless scent diffuser | 4 | 5 | 中位约 18 年（1996–2021） | 中 | 中等 | **中等** | Air-Scent(1996)、DiffuserWorld(2003)、Scentiment(2004)、Aroma Retail(2016)、Airversa(2021)，缺评价组件 |
| reed diffuser | 2 | 4 | 中位约 17 年（2000–2017） | 高 | 完善 | **激烈** | Diptyque(2001)、Voluspa(2000)、NEST(2017)、Pura(1995) |
| pura diffuser refills | 3 | 3 | 品牌站 1995 / 1996 / 2025 | 高 | 完善 | **激烈** | Pura 专有香氛盒 + App 闭环，替换装仅品牌/授权渠道 |
| scented candle | 1 | 5 | 中位约 21 年（1996–2017） | 高 | 完善 | **激烈** | Diptyque/Voluspa/Yankee Candle/NEST/Thymes 品牌直营 |
| room and linen spray | 1 | 3 | 中位约 9 年（2015 / 2017） | 中 | 完善 | **中等** | DedCool(2015)、NEST(2017)、Homecourt |
| lampe berger refill | 1 | 2 | 官网域 2017（品牌 1898） | 高 | 完善 | **激烈** | Lampe Berger 催化灯专用液，官方明示仅适配 Maison Berger 香氛 |
| beeswax pillar candles | 1 | 4 | 中位约 8 年（2018–2020 两家已核） | 低 | 中等 | **中等** | Bluecorn(2000)、Big Dipper(域龄未取到)、Honey Candles(2018)、Namaste(2020)；手作坊规模小 |

判定分布：**激烈 5 簇（10 条）/ 中等 3 簇（6 条）/ 偏弱 0 簇**；可入局判定 **通过 0 / 不通过 16**。

## 六、结论与入局方向

**本批结论：家居香氛 Best Sellers 高价带（$40+）没有「独立站赛道竞争偏弱」的簇，16 条全部不通过，不建议按现规则切入该品类。** 三个可解释的结构性问题：

1. **品牌直营占位**：NEST / Diptyque / Voluspa / Yankee Candle / Thymes / Pura 等品牌官网本身就是独立站，$40+ 价格带就是它们的直销价，第三方独立站没有「高于 Amazon、低于品牌」的溢价夹层；Amazon $52 的 NEST 蜡烛已接近品牌官网价。
2. **生态闭环/耗材锁定**：Pura 香氛盒、Lampe Berger 催化灯专用液，官方明示只能配自家香氛，第三方独立站法律与兼容性双重风险。
3. **$80–160 的扩香机同质化**：无水扩香机在 Amazon 有 4 个高销量型号（10K+/3K+/2K+/2K+），独立站只有 Airversa/DiffuserWorld 等老站，权重中等但已占住「waterless diffuser」词，新站需要内容+TikTok 长尾另起，属「中等」不是机会窗口。

**可留作下一轮再验证的切口（当前仍判不通过，仅作小样本设想的记录）**

- **2 个「中等」簇**：`waterless scent diffuser`（4 条）与 `beeswax pillar candles`（1 条）。若要做，先在 Etsy/Shopify 用长尾词（`100% beeswax pillar candles`, `quiet waterless diffuser for hotel`）小批量测 $50–160 价格带，再回补 Google 前 2 页独立站计数。
- 若换品类，家居香氛的这些节点（香囊、干花、线香、除味剂）单价过低（< $40），按现价格门槛无法产出样本，不建议再花时间深挖。

## 七、去列后的证据留存（原四列内容，未入表）

| 关键词簇（对应产品） | 对手流量 | 溢价空间 USD | 置信度（内部） | 检索源与样本 |
|---|---|---|---|---|
| hotel diffuser oil（Airscent 1012 $53.99、Airscent 1111 $59.99、VINEVIDA 32oz $92.99） | `/` | `/` | 中 | WebSearch 未见独立站出来；人工核验 air-scent(1996)/hotelcollection(2003)/themagicscent(2014)/aromaretail(2016)/vinevida(2019)；未取到同款独立站报价 |
| waterless scent diffuser（AROMADD $159.99、AirScent $99.99、NoxLumina $89.99、FEPPO $79.99） | `/` | `/` | 中 | WebSearch 可见多为 Amazon/厂商站；样本 airversa(2021)/scentiment(2004)/diffuserworld(2003)/aromaretail(2016)/air-scent(1996) |
| pura diffuser refills（Pura Plus $79.99、Thymes $42.00、Capri Blue $40.00） | `/` | `/` | 中 | WebSearch 可见结果为 Amazon；样本 pura(1995)/thymes(1996)/capriblue(2025 域) |
| reed diffuser（NEST 扩香 $65.00、NEST 补充液 $48.00） | `/` | `/` | 中 | WebSearch 结果为测评/博客与 Amazon；样本 nestnewyork(2017)/diptyqueparis(2001)/voluspa(2000)/pura(1995) |
| scented candle（NEST 圣诞蜡烛 $52.00） | `/` | `/` | 中 | WebSearch 结果为 Amazon/测评；样本 nestnewyork(2017)/diptyqueparis(2001)/voluspa(2000)/yankeecandle(1996)/thymes(1996) |
| lampe berger refill（Maison Berger Air Pur 1L $43.00） | `/` | `/` | 中 | WebSearch 结果均为 maison-berger.com/.com.sg 官方站；官网域 2017，品牌 1898 |
| room and linen spray（DedCool $40.00） | `/` | `/` | 中 | WebSearch 可见结果为测评/博客与 Amazon；样本 dedcool(2015)/nestnewyork(2017)/homecourt.co |
| beeswax pillar candles（MAKALONE 12 支 $51.91） | `/` | `/` | 中 | WebSearch 可见 honeycandlesusa/namastehomeproducts 等小站；样本 honeycandlesusa(2018)/namastehomeproducts(2020)/bluecorn(2000)/bigdipper(域龄未取到) |

完整逐条文本见 `data/rows_evidence.json`；对手流量全部 `/`（未接入 SimilarWeb，不编数字）；溢价全部 `/`（未取到同款独立站可比报价，品牌官网与 Amazon 同价带）。

## 八、数据缺口与待办

1. **SERP 通道**：Google/Bing/DDG 全部不可用，独立站家数为「人工定向核验」口径，置信度全记「中」；建议补 Google 美国区前 2 页复核「中等」的 2 簇（waterless 扩香机、蜂蜡柱蜡）。
2. **对手流量全部 `/`**；对手权重为域名年龄 + 品牌规模代理，无 DR/流量数字。
3. **节点抓取失败 1 个**：除味剂 `213399347011` CDP 超时 3 次，0 条。
4. **200+ 档 0 条**：所抓节点 Top30 无 ≥$200 且过销量门槛的产品（$199 以上高价蜡烛/礼盒不在 Best Sellers 头部）。
5. **溢价全部 `/`**：未逐站核同款价（部分站点 TLS/403 拦截），只在 README 说明品牌站与 Amazon 同价带。
6. **飞书同步**：用户 2027-01-02 说明会提供新飞书表格链接，**新链接未到，本批暂未写入飞书**；收到后按 v2.3.1 契约写入（`亚马逊-家居香氛-40-100` / `-100-200` / `-200+` / `入局评估`；产品图用 `+cells-set-image`；表内不设对手流量/溢价空间/置信度/备注）。
7. **图片**：产品图列为内嵌 92px 正方形缩略图（16 张全部嵌入，Excel 校验 Shapes 15+1 位于 F 列，行高 78pt）；原图 URL 留存 `data/rows_final.*` 与「产品链接」列。

## 九、文件清单

- `北美选品_亚马逊-家居香氛_2027-01-02-1300.xlsx`：4 Sheet（40-100 / 100-200 / 200+ / 入局评估）；主表 **26 列**（v2.3.0 去列规则）；无「汇总」、无「说明与待补」、无「口径」列；列宽按内容自动（长列 50）、行高自动（产品图列内嵌缩略图：列宽 15、行高 78pt）。
- `thumbs/<ASIN>.jpg`：16 张 180×180 正方形产品缩略图（表格内嵌图源文件）。
- `data/rows_final.csv` / `rows_final.json`：入表 16 行表内字段（26 列）。
- `data/rows_evidence.json`：被去掉的四列证据（对手流量、溢价空间、置信度、检索源与样本备注）。
- `data/candidates.json`：15 节点中 16 个 ≥$40 去重候选（节点/排名/标价）。
- `data/lists_raw.json`：14 个节点 × Top30 商品卡（排名/标价/主图/标题/链接；除味剂 0 条）。
- `data/pages_raw.json`：16 个候选商品页核实值（价格/徽标/评论/评分/主图/品牌/ASIN）。
- `data/node_top10.json`：7 个节点 Top10 销量徽标与价格（市场体量依据）。
- `data/sites_check.json`：22 个独立站核验（RDAP 注册日 / 首页转化信号）。

## 十、修订记录

- 2027-01-02 13:00 家居香氛首批次（规则 v2.3.1：Best Sellers × 家居香氛，15 节点、420 卡、16 条入表、0 通过；产品图内嵌 16 张；四列证据转 README 第七节）。
