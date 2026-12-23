# 2026-12-23 14:08 D2 亚马逊增长 TOP10

按 `omnichannel-product-selection` v1.0.0 的 D2 方向执行。近 6 个月窗口（2026-06-23~12-23），站点 Amazon US。

## 交付物

- `D2亚马逊_近6个月增长TOP10_2026-12-23.xlsx`：4 个 Sheet（汇总、D2-亚马逊增长TOP10、增长候选观察名单、说明与待补），94 个公式全部校验通过。
- `data/`：3 份可复算 CSV 与源数据池 `data_d2.mjs`。

## 增长口径（单时点榜单不写成「增长快」）

在「近 6 个月美国搜索同比增速 ≥20% 且 Amazon US top-20 listing 月销 ≥200 件」的候选中，按公开可核的同比增速（Sep–Nov 2026 vs 2025，剔除单月节日脉冲与关键词重排伪增长）降序取前 10；同比或 Amazon 销量/收入任一项缺失者移入「增长候选观察名单」。主数据源为 Rising Trends（Amazon 估算刷新日 2026-12-04 / 12-15），叠加 ASINSight（2026-08）、ParseShelf 日榜、Circana（2026-11）与品牌官网交叉核验。

**预估销售额公式公开**：月均单 listing 销售额 M = 月均销量 K × 均价 L；6 个月预估区间 = [M×0.8×6, M×1.2×6]，±20% 为显式敏感性假设而非实测上下限，中低置信度，非 Amazon 官方数字。

## TOP10 概览（同比增速降序）

| # | 产品 | 同比增速 | 月均单listing销售额 | 独立站供给状态 | 入局判定 |
|---:|---|---:|---:|---|---|
| 1 | Marshmallow comforters 棉花糖被 | +2,956% | $183K | 独立站已铺开 | 不通过（品牌/资本） |
| 2 | Squishy toys 慢回弹解压玩具 | +2,383% | $274K | 平台主导、独立站弱 | 未知→待补证 |
| 3 | Coloring blankets 可涂色毛毯 | +834% | $38K | 第三方独立站少量 | 未知→待补证 |
| 4 | Oregano oil + black seed oil | +817% | $196K | 独立站已铺开 | 不通过（合规/红海） |
| 5 | Glutathione peptide 谷胱甘肽肽 | +666% | $214K | 独立站已铺开 | 不通过（合规/红海） |
| 6 | Under-pillow speakers 枕下睡眠音箱 | +510% | $28K | 仅品牌官方站 | 未知→待补证 |
| 7 | Bamboo compression socks 竹纤维压缩袜 | +238% | $30K | 独立站已铺开 | 未知→待补证 |
| 8 | 3D printer filament storage boxes | +184% | $85K | 第三方独立站少量 | 未知→待补证 |
| 9 | Bowling bags 保龄球包 | +124% | $23K | 平台主导、独立站弱 | 未知→待补证 |
| 10 | Face gems 贴钻/面部宝石贴 | +84% | $98K | 平台主导、独立站弱 | 不通过（红海/季节） |

独立站供给分布：独立站已铺开 4、第三方独立站少量 2、仅品牌官方站 1、平台主导独立站弱 3。入局判定：不通过 4、未知→待补证 6。

## 可执行切口（未知→待补证 6 项）

- **Under-pillow speakers**：增长高、头部评论均值仅约 580、Boean/Soundcore/Bose 未锁死；从「压枕音闷/漏音扰伴/续航」做扁平定向声场，内容 GEO + 小批量测款先验证 $25 客单。成长可能性中高。
- **3D printer filament storage boxes**：与 D1 桌面制造整机热形成上下游印证；YOOPAI 官方页自认普通透明罩「不密封不防潮」，做真密封干燥盒 + 湿度计 + Bambu AMS 兼容，避开与 YOOPAI/Creality 拼通用收纳架。成长可能性中高。
- **Coloring blankets**：81% 头部收入归无品牌卖家，Craftikit 是唯一重复品牌；做「毯+笔+可洗色牢度」成套礼盒，避开季节尾货。成长可能性中。
- **Bamboo compression socks**：公开差评集中在「标称 20–30mmHg 实际不足」「脚趾/脚跟易磨破」，用真压力检测报告 + 宽小腿/护士/孕期专款切入。成长可能性中。
- **Squishy toys**：只做主题/造型/礼盒微创新与短视频内容验证，不做通用款；$8.99 客单与 CPSIA/ASTM 合规需先算清。成长可能性中（生命周期短）。
- **Bowling bags**：防球移位绑带、可拆卸鞋仓、US16 大码鞋仓等结构微创新 + 球馆 B2B 内容；体积重、FBA 成本高。成长可能性中低。

## 观察名单与缺口

14 项增长显著但未入 TOP10 的候选单列「增长候选观察名单」，包括 Rodent repellent pouches（头部单 listing 约 $496K/月，同比%待补）、Oura Ring 5（搜索约 83 倍，Amazon 销量待补）、Hand crank radios（约 19.6 倍，Amazon 销量待补）、Titanium cookware（201K 搜索约 5 倍，Amazon 销量待补），以及 ParseShelf 12-19~12-22 单日日榜跃升项目（仅作短期促销/寒潮参照，不作为 6 个月增长证据）。

待补：Amazon 官方单品销量均未公开，须用 Keepa / Helium 10 导出复核；各品牌 DTC 流量与订单、landed cost、FBA 费用与广告 CPC 待补，故不输出保本 CPA。Resilia 相关 resilia.shop / tryresiliia.shop 并存，疑似仿冒域名不计正规供给。
