# 2027-01-02 16:45 亚马逊 Best Sellers × 车库与工具收纳（v2.3.1）

## 结论先行

- **主表 42 行**（40–100 档 31 行，均价 $60.96；100–200 档 11 行，均价 $150.43；200+ 档 0 行），产品图列内嵌 42 张正方形缩略图。
- **8 个关键词簇全部判「激烈」→ 独立站赛道竞争偏弱 0 行 → 可入局判定 0 通过**。
- 本批证伪了「车库收纳 DTC 独立站密度相对低」的先验假设（事实级）：在可核实的 20 家美国独立站中，17 家有 RDAP 注册日期，中位注册年为 2000 年；Gladiator Garage Works（Shopify Plus、125 SKU、均价 $368.07）、The Shelving Store（2003）、GarageCabinets.com（2004）、StoreYourBoard（2009）、Saris（1996）、Craftsman（1998）等老牌站已覆盖货架、壁挂、吊装、工具柜与自行车/滑雪收纳全形态，转化体系普遍 5–8 项（购物车、评论、退换/保修、组合购等）。
- **价格带结论**：200+ 档入表 0 行——15 个节点 Top30 中 ≥$200 商品普遍仅有 50+ / 100+ 月销徽标（≤300 门槛），130 行进 `waitlist.json`；高客单与销量 >300 在本品类互斥。

## 采集与筛选口径

| 项目 | 口径与结果 |
|---|---|
| 平台 / 榜单 / 市场 | 亚马逊美国站 `Best Sellers`（`/gp/bestsellers/hi/`）单平台单品类；抓取日 2027-01-02 |
| 品类 | 车库与工具收纳（Tools & Home Improvement › Storage & Home Organization › Garage Storage / Tool Organizers），15 个子节点 |
| 节点清单 | 165112011 车库收纳根、13400741 工具/实用货架、165115011 实用置物架、2423298011 天花板吊装架、167334011 壁挂式收纳系统、303685011 货架配件、303689011 系统挂件、165113011 自行车架、165116011 滑雪板架、23575205011 储物柜、13400691 工具收纳根、10140456011 工具柜与工具箱柜、13400721 工具箱、553578 工具包、15782421 桶式工具收纳 |
| 抓取规模 | 15 节点 × 30 卡 = 450 卡；≥$40 去重 173 ASIN 逐页核实（173/173 成功，0 checkpoint 完成续跑） |
| 入表门槛 | USD ≥40（40–100 / 100–200 / 200+ 下含上不含）且 `bought in past month` > 300；入表 42 行，127 行入 `data/waitlist.json`，4 行非本品类剔除入 `data/excluded.json`（厨房 pantry/浴室/鞋架/酒架） |
| 市场体量 | 按各节点 Top10 可见销量徽标下限合计（件数口径：大 ≥5 万 / 中 1–5 万 / 小 <1 万）：车库收纳根榜「中」（≥10,000 件，估算 ≥$357,300.00/月），其余 14 个入表节点「小」；逐节点金额估算与可见徽标数见「市场体量依据」列 |
| 表格列 | 26 列主表 + 7 列入局评估；按 v2.3.0 去掉「对手流量、溢价空间（USD）、置信度、备注」，证据转写本 README 与 `data/rows_evidence.json` |

## 独立站竞争证据（WebSearch + RDAP + 首页信号降级口径）

Google / Bing 直连不可用，独立站枚举采用 WebSearch 定向检索去重，域名注册日用 `rdap.org`，转化体系按首页 8 项信号（Shopify、购物车、评论、订阅、组合购、优惠码、退换/保修、多币种）实测；对手流量未取得，一律 `/`，不编造。逐站原始数据见 `data/sites_check.json`，逐行证据见 `data/rows_evidence.json`。

| 关键词簇 | 入表行 | 独立站样本（RDAP 注册日 / 信号） | 数量 | 建站时间 | 权重 | 转化体系 | 判定 |
|---|---:|---|---:|---|---|---|---|
| garage wall storage system | 15 | gladiatorgarageworks.com(GearWall/GearTrack, 6/8)、rubbermaid.com(1994)、garagecabinets.com(2004)、obsessedgarage.com(2015, 5/8)、storeyourboard.com(2009, 7/8) | 5 | 中位约 2004 年 | 高 | 完善 | 激烈 |
| garage shelving rack | 11 | theshelvingstore.com(2003, 7/8)、gladiatorgarageworks.com(6/8)、sunnydazedecor.com(2014, 7/8)、songmicshome.com(7/8)、vevor.com(2009, 4/8)、housolution.com(2025, 4/8)、akro-mils.com(1996, 2/8) | 7 | 中位约 2009 年 | 中高 | 完善 | 激烈 |
| tool chest cabinet | 7 | harborfreight.com(1996)、craftsman.com(1998, 5/8)、snap-on.com(1999)、montezuma.com(2000)、gladiatorgarageworks.com | 5 | 中位约 1998 年 | 高 | 完善 | 激烈 |
| ceiling garage storage | 2 | gladiatorgarageworks.com(GearLoft)、monkeybars.com(1998)、theshelvingstore.com(2003)、garagecabinets.com(2004)、storeyourboard.com(2009, 7/8) | 5 | 中位约 2004 年 | 高 | 完善 | 激烈 |
| storage locker | 2 | theshelvingstore.com(2003)、garagecabinets.com(2004)、sunnydazedecor.com(2014)、gladiatorgarageworks.com | 4 | 中位约 2004 年 | 中高 | 完善 | 激烈 |
| tool bag | 2 | harborfreight.com(1996)、craftsman.com(1998)、snap-on.com(1999)、vevor.com(2009, 4/8) | 4 | 中位约 1998 年 | 高 | 完善 | 激烈 |
| bike storage rack | 2 | saris.com(1996, 8/8)、thule.com(1998)、feedbacksports.com(2004, 7/8)、storeyourboard.com(2009, 7/8)、yakima.com(8/8) | 5 | 中位约 1998 年 | 高 | 完善 | 激烈 |
| tool box & bucket organizer | 1 | akro-mils.com(1996)、harborfreight.com(1996)、craftsman.com(1998)、snap-on.com(1999)、montezuma.com(2000) | 5 | 中位约 1998 年 | 高 | 完善 | 激烈 |

**事实 / 推断分级**：上表域名注册日、首页信号与 Amazon 价格/徽标为**事实**（可复算于 `data/`）；「200+ 档与销量门槛互斥」为基于本批 15 节点 Top30 样本的**推断**，不推广至全品类；对手流量与溢价空间均标 `/`（未取得可核实数据），不作估值。

## 受限与数据纪律记录

1. 商品页采集期间曾触发 Amazon `checkpoint/continue` 风控，立即停止并降速（单页间隔 ≥6.5 秒、checkpoint 退避 60 秒），重启调试浏览器后以断点续跑完成 173/173 页，0 硬闯；另有 1 次 Chrome 进程中断，同样按断点续跑补齐。
2. Google / Bing 直连不可用，独立站数量为 WebSearch 定向检索去重口径，非 Google 前 2 页精确计数；判定置信统一按「中」处理，并在 `rows_evidence.json` 留痕。
3. 剔除 4 条明显非车库/工具收纳的厨房 pantry、浴室、鞋架与酒架商品（见 `data/excluded.json`）；评分、评论数、品牌在页面未抓到时打 `/`；价格与销量均为 2027-01-02 快照。
4. 结果仓库 `kevin891021/Product-Selection` 仅放选品批次；规则本体在 `kevin891021/Products`。
