# 2027-01-02 18:30 亚马逊 Best Sellers × 男装夹克外套（v2.3.1）

## 结论先行

10 节点 / 300 卡 → ≥$40 去重 157 ASIN → 152 页核实完成（5 页连接中断未核实，不臆补）→ 销量 >300 且落档 **57 行入表**（40–100 档 49、100–200 档 8、200+ 档 0），57 张内嵌缩略图。**9 簇全部判「激烈」，0「偏弱」→ 可入局通过 0**。

## 采集漏斗

| 阶段 | 数量 |
|---|---:|
| 榜单节点（根榜 + 9 细分） | 10 |
| 商品卡 | 300 |
| ≥$40 候选（去重后） | 157 |
| 商品页核实成功 | 152 |
| 核实失败（浏览器连接中断，无 checkpoint/风控） | 5 |
| 销量 ≤300 或无徽标 → waitlist | 95 |
| 非男装剔除 | 0 |
| **入表（>300 且落档）** | **57** |

- 节点：Jackets & Coats 根榜 `1045830`、Active & Performance `2476494011`、Down & Down Alternative `2476602011`、Fleece `2476496011`、Leather & Faux Leather `2476603011`、Lightweight Jackets `2528780011`、Work Utility Outerwear `6572902011`、Trench & Rain `2476604011`、Vests `2562597011`、Wool & Blends `2476613011`。
- 未核实的 5 个 ASIN（连接中断，榜单卡有价但商品页价格/销量未核实，按纪律不入表不臆补）：B0H6LF3C4R、B0FF68M6VK、B074XDGJLK、B0DKT1D67P、B01KWHW2CE（原始卡记录见 `data/candidates.json`）。
- 服装变体说明：尺码/颜色变体拆 ASIN，徽标分散；本批 200+ 档 0 行，因该价位商品月销徽标普遍 ≤300（本批样本内）。

## 价格档与体量

| 档 | 行数 | 均价 |
|---|---:|---|
| 40-100 | 49 | $61.31 |
| 100-200 | 8 | $134.99 |
| 200+ | 0 | — |

市场体量：根榜、工装防护外套、摇粒绒、运动机能 4 节点「中」（Top10 徽标下限 ≥10,000–13,900 件），其余 6 节点「小」；逐节点依据见「市场体量依据」列。

## 竞争判定（9 簇全「激烈」）

检索口径：Google/Bing 直连不可用，独立站枚举为 WebSearch 定向检索去重（非精确前 2 页计数）；RDAP 建站时间 + 首页转化信号实测 14 域（`data/sites_check.json`）。对手流量与溢价空间无可靠数据源，`/` 不编造。

| 关键词簇 | 行数 | 代表独立站（RDAP/自述） | 判定 |
|---|---:|---|---|
| rain jacket trench coat | 15 | weatherproofgarment.com（自述 1948，7/8 信号）、thenorthface.com（1995）、wolfandcoat.com（2017） | 激烈 |
| sherpa flannel shirt jacket | 12 | flannelgo.com（BOGO 站 6/8）、carhartt.com（1889/RDAP 1996，Sherpa 全系 $119–199） | 激烈 |
| insulated vest | 9 | filson.com（1897/RDAP 1996，$169–449）、originusa.com（2005，99 评论）、ghostgolf.uk（2021，107 评论）、coreyandconewyork.com（2026，8/8，3,728 评论） | 激烈 |
| work jacket chore coat | 8 | carhartt.com（76+ 款 $119–229）、carhartt-wip.com（Michigan/OG）、filson.com | 激烈 |
| down puffer jacket | 7 | triplefatgoose.com（自述 1987，$511–1,204）、thenorthface.com、wolfandcoat.com、coreyandconewyork.com | 激烈 |
| bomber lightweight jacket | 3 | weatherproofgarment.com（Microsuede/Flex Tech $150–225）、wolfandcoat.com、jacketempire.com（2019） | 激烈 |
| leather jacket | 1 | leatherings.com（自述 2019，17,642+ 客户）、j4jacket.com（2015）、jacketempire.com（2019）、theleathercity.com（2017）、wolfandcoat.com | 激烈 |
| wool overcoat | 1 | menswearhouse.com 连锁（Cole Haan/CK/Dockers 全价位 $112–598 铺货），专门独立站少但品牌官网+连锁覆盖 | 激烈 |
| fleece jacket | 1 | thenorthface.com（1995）、sherpaadventuregear.com、originusa.com（2005） | 激烈 |

14 域 RDAP 注册年中位 **2015 年**，老品牌（Carhartt 1889、Filson 1897、Weatherproof 1948、TNF、Triple F.A.T. Goose 1987）+ 新 DTC（ghostgolf 2021、coreyandco 2026）两头夹击，转化体系普遍 4–8 项完整。

## 判定说明与数据缺口

- 全簇「激烈」是事实判定：男装外套为美国 DTC 最拥挤赛道之一，与前 7 批一致，无「偏弱」机会。
- RDAP 缺失的 5 域（leatherings/theleathercity/triplefatgoose/flannelgo/weatherproofgarment/carhartt/thenorthface 部分 RDAP 或首页抓取被反爬挡）以 WebSearch 结果页自述年代佐证，已注明「自述」。
- 5 页核实失败为浏览器连接中断（`WinError 10053`，0 checkpoint），非风控拦截。
- 飞书同步仍待用户新表链接。

## 交付

- `北美选品_亚马逊-男装夹克外套_2027-01-02-1830.xlsx`（26 列主表 ×3 档 Sheet + 入局评估 7 列；57 张内嵌缩略图）
- `data/`：lists_raw.json、candidates.json、pages_raw.json、rows_final.csv、rows_final.json、rows_evidence.json、waitlist.json、excluded.json、sites_check.json、spec_jc.mjs
- `thumbs/`：57 张 180×180 正方形缩略图
