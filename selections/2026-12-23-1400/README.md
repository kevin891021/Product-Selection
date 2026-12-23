# 2026-12-23 14:00 D1 众筹平台近6/12个月TOP10

按 `omnichannel-product-selection` v1.0.0 的 D1 方向执行。平台范围按用户所列 15 个平台执行，其中 Crowdfunder 出现两次按 US / UK 拆分，并依规则补入「嘖嘖 zeczec」，共 16 个平台。

## 交付物

- `D1众筹_15平台四榜TOP10_2026-12-23.xlsx`：7 个 Sheet（汇总、6M 金额 TOP10、6M 支持人数 TOP10、12M 金额 TOP10、12M 支持人数 TOP10、众筹中与窗口外参照、说明与待补），86 个公式全部校验通过。
- `data/`：四张榜与参照表共 5 份可复算 CSV，以及源数据池 `data_d1.mjs`。

## 四张榜覆盖

| 榜单 | 可核实项目数 | 有数据平台数 | 待补名次数 |
|---|---:|---:|---:|
| 6M 金额 TOP10 | 35 | 10 / 16 | 125 |
| 6M 支持人数 TOP10 | 27 | 9 / 16 | 133 |
| 12M 金额 TOP10 | 55 | 12 / 16 | 105 |
| 12M 支持人数 TOP10 | 44 | 10 / 16 | 116 |

每平台分组固定 10 名，不足 10 个以「待补」占位，不臆补。

## 头部项目

- 6M 金额：XGIMI AURA 3 Series（$31,712,307）、Flipper One（$27,958,000）、ToolDance X1（$22,654,465）。
- 6M 支持人数：Flipper One（43,457）、Misenware 模块化不锈钢保鲜盒（18,939）、Dice Throne Nexus（15,613）。
- 12M 金额：XGIMI AURA 3 Series（$31,712,307）、The Official Cyberpunk Trading Card Game（$28,000,000+）、Flipper One（$27,958,000）。
- 12M 支持人数：The Official Cyberpunk Trading Card Game（约 50,000）、Game Changer: Home Edition（48,824）、Flipper One（43,457）。

## 独立站销售与入局判断

统一四段判断写入每张表 J~N 列：独立站是否在售 → 销售体量估算 → 四门槛能否入局 → 入局方向与成长可能性。关键结论：

- **不通过（品牌/资本/IP/合规/红海）**：激光电视与投影、Flipper One、BB-777、UGREEN AI NAS、Creality SPARKX i8、桌游 IP 与出版众筹、Photon Matrix 激光灭蚊器、箱包与割草机器人等。
- **不通过（实现能力），仅衍生位**：ToolDance X1、HALO-5、InfiMaker K1 等重机整机；更可辩护的是配件、耗材、夹具与教程。
- **未知→待补证（值得继续核验的方向）**：HeyGears G1X、Morpho、xTool WonderPress 等桌面制造耗材/配件位；Beni 跟拍机器人、Moera 智能温控床垫罩、iGarden Swim Jet X、NeoSander 等第三方独立站稀少的窄位；Misenware / Everpan 所属无涂层金属厨具可按已有入局评估从「浅宽快热 + 透明件数标注 + 替换盖」切入。
- **销售体量估算一律标「待补」**：未取得可信的独立站流量、转化率或订单数据，不给出伪精确的销售额或 CPA。

## 口径与修订

1. 归窗按项目收官日；众筹中项目与窗口外/日期未核实项目单列「众筹中与窗口外参照」，不计正式名次。
2. Gamefound「MostFunded」属全站历史榜，已逐项核实并剔除 2024-09 上线的 Cyberpunk 2077 桌游、2025 年的 Lands of Evershade 与 The Witcher: Legacy；Gamefound 含 PM 金额与活动期金额差异已在备注标明。
3. eufyMake E1、xTool Apparel Printer、The Smith Blade 等 2025 年项目已移出 12M 窗口；纠正 Gamefound Scoundrels / Galileo's Truth 把关注数误作支持人数的问题。
4. MYFEEL、Mystartr 公开可核实项目为空；Crowdfunder US/UK、Ulule、Startnext 以公益/影视/文化为主；KissKissBankBank、Pozible 近 6/12 个月无可核实产品型 TOP10；Wadiz、Fueladream、嘖嘖数据不完整——均在「说明与待补」逐项列明。
