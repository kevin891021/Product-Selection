# 2026-12-25 11:05 D4 全球≤10SKU小站（家居/工具/宠物关键词定向）

v1.6.0 规则验证跑批。主表：`D4全球小站_关键词定向验证_2026-12-25.xlsx`（5 Sheet：汇总 / D4-全球≤10SKU主榜 / 高客单价≥$200或€200 / 入局评估 / 边界对照与异常站，**无「说明与待补」Sheet**，21 个公式校验通过）。

## 本轮规则（v1.6.0 新口径首次落地）

- **关键词定向（用户指定）**：家居/厨房用品、工具/五金/户外、宠物用品
- **流量三档**：预估月访问 >3,000 入表并单独标注「重点查看」；<3,000 不需要；**没有流量数据或抓取不到流量的不入 Excel**，单列下方「流量待补」清单
- **缺失值**：不标「待补」不编造，直接打 `/`
- **70% 完整度门槛**：D4 豁免（除独立站外其它渠道适用）
- **高客单价条件**：客单价 ≥ $200 / €200 判定列 + 达标筛选 Sheet；阈值仅 USD/EUR 直接比较

## 关键词与流量门槛执行结果

| 指标 | 数量 | 明细 |
|---|---:|---|
| 关键词定向候选（命中三组词） | 12 | voltrax、pixelmug、dripsie、trimmerboss、frywall、cheerble、lickimat、muddymats、dogsavant、scrubba、neckhammock、dotcards |
| 产品数据可核且 ≤10 SKU | 6 | voltrax(1)、pixelmug(3)、dripsie(1)、trimmerboss(5)、frywall(7)、neckhammock(10) |
| 流量 >3,000 → 入表 + 重点查看 | 1 | voltrax.store（SimilarWeb 22,353，2026-10） |
| 流量 <3,000 → 不需要 | 0 | 本轮无 |
| 无流量数据/抓取不到 → 不入表 | 4 | 见下方「流量待补」清单 |
| 剔除/受阻 | 6 | cheerble(≥19 SKU)、lickimat(30+ SKU)、scrubba(域名停放)、muddymats(Cloudflare 拦截)、dogsavant(404)、dotcards(域名解析失败) |

## 主榜速览（1 站）

- **voltrax.store（巴基斯坦，工具/五金/户外）⭐ 重点查看**：1 SKU / 6 变体，VOLTRAX WiFi Mini UPS；SimilarWeb 22,353 月访问（2026-10，+538%）；ALS 估月销约 US$9.7K（中低置信）；PKR 2,399~5,299 定价未核实汇率 → 客单价与 ≥$200/€200 判定均为 `/`。入局判定：**通过（条件性）**——不跟卖同款，切「全接头随箱 + 兼容清单 + 多语言说明书」差异位，先用线束配件低成本验证。

## 流量待补清单（不进 Excel，待流量数据取得后补抓）

| 域名 | 关键词命中 | 产品数据 | 流量缺口 | 备注 |
|---|---|---|---|---|
| pixelmug.com | 家居/厨房用品 | 3 SKU（2025-06-03，窗口内） | SimilarWeb 未测得；ALS Busy | **主候选**——流量取得后可直接进主榜 |
| dripsie.com | 家居/厨房用品 | 1 SKU（2019-09-02，窗口外） | SimilarWeb 未测得 | 窗口外，取得流量也只进边界对照 |
| trimmerboss.com | 工具/五金/户外 | 5 SKU（2020-09-23，窗口外） | SimilarWeb 未测得 | 窗口外，同上 |
| neckhammock.com | 工具/五金/户外（边缘：颈部按摩） | 10 SKU（2024-06-19，窗口内） | SimilarWeb 未测得 | 品类边缘待定 |

## 剔除与核验受阻记录（边界对照与异常站 Sheet 同步留档）

- **frywall.com**（家居/厨房）：7 SKU 实抓（2026-12-25），但首批商品 2017-09-21 → **超出近 2 年窗口**，仅作结构对照（Shark Tank 背书 + 防溅痛点品 + 尺寸矩阵；2026-11 新增 Brooklyn Griddle 线 $197~$263）
- **cheerble.com**（宠物）：products.json 完整可见 19 个产品即 >10（内容截断，总数未取得，不再补抓）
- **lickimat.info**（宠物）：sitemap 实抓 30+ 型号，SKU 超限
- **scrubba.com**（户外）：域名停放（GoDaddy 在售 $8,495），非在营店铺
- **muddymats.com**（宠物）：products.json 触发 Cloudflare 人机验证，SKU/创建时间未取得（首页可见 $18 起 4 色）
- **dogsavant.com**（宠物）：products.json 404，FindNiche 店名与域名映射未确认（FindNiche 估月访问 6.09K 仅发现期参考，不入表）

## 口径说明

- 流量口径：SimilarWeb 精确域名月访问或 AdLibrarySpy 同源实测（标月份）；FindNiche/Sellercenter 榜单月访问仅作发现期参考，**不作入表依据**
- 客单价口径：products.json 变体均价估算（非真实 AOV）；非 USD/EUR 未核实汇率一律打 `/`，不折算
- 月销代理公式：`月流量 × 1.2% × 客单价估算 × [0.7, 1.3]`，仅横向比较、低置信；本轮主榜客单价为 `/`，代理不计算
- 本轮数据源：products.json 公开接口（frywall/cheerble 实抓 2026-12-25）、既有 ALS/SimilarWeb 实测（2026-12-23 核验，标月份复用）、FindNiche 类目榜单（发现用）、GemPages 单品店榜单；只读公开接口，不绕过登录或权限
- 受限记录：本地出口限流（`local_rate_limited`）致部分 curl 失败，改走 WebFetch 通道；ALS 连续返回 `Busy`；SimilarWeb 直查被人机验证拦截——相关流量一律打 `/` 不臆补

## 数据缺口

muddymats/dogsavant/dotcards 产品数据待补；4 站流量待补（上表）；voltrax 的 landed cost、退货率、CPA 与 PKR 汇率未取得——单位经济只给公式与判断条件，不输出保本 CPA。

## 可复算文件

`data/` 内含主榜与边界对照 CSV、流量待补清单 CSV、`data_d4_v2.mjs`（数据池）、`build_d4_v2.mjs`（构建脚本）、`spec_d4_v2.mjs`（Excel 规格）、`scan_pool.py`，以及 FindNiche 榜单原始 HTML 与接口核验残留（`evidence/`）。

## 修订记录

- **2026-12-25 11:28 按 v1.7.0 表达规范回刷主表**：置信度列只写高/中/低；入局方向按「判定×置信度」改写为清晰建议（可以尝试 / 小规模验证后再尝试 / 暂不建议）；缺失值「/」与判定词去掉括号背景与底色，原因归口径/证据/备注专列。共修订 139 格，数据与公式未动。
