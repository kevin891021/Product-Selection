# D3 长期投流：Google / Meta 近 5 年持续投流 TOP10（2026-12-23 14:14）

主表：`D3长期投流_近5年GoogleMeta_TOP10_2026-12-23.xlsx`（4 Sheet：汇总、D3-长期广告TOP10、广告观察池、说明与待补；86 个公式全部校验通过）。
可复算数据：`data/D3_长期投流TOP10.csv`、`data/D3_广告观察池.csv`、`data/D3_说明与待补.csv`、`data/data_d3.mjs`。

## 数据边界（必须先读）

- Google Ads Transparency Center 商业广告通常仅保留最近 12 个月可检索素材，且美国单条广告页不显示首现日；**2021-10-25 与 Gymshark 样本同日，疑为 ATC 数据地板**，故 4.4~5.2 年一律按「当下可见的最长在投时长下限」表述，不写成 5 年完整实证。
- Meta Ad Library 非欧盟商业广告停投即消失；长跑只代表「仍在付费展示」，不代表盈利或 ROAS；广告库不公开花费、转化与 GMV。
- 判定分两级：**强证据**（广告库可见连续 ≥4.4 年或代理商逐月实录）与 **代理证据**（当前在投 + 5 年前经营与投放痕迹 + 中间年份不断档，标中低置信度）。不满足者降入观察池。
- 排序：可核持续投流时长降序；同档按证据强度（双平台实录 > 单平台广告库 > 代理痕迹）与在投广告规模排序。AG1 仅代理口径，置末。

## TOP10 与投放证据

| # | 产品 | 最早可核投放 / 时长 | 平台 | 证据类型 | 年营收区间（口径） |
|---|---|---|---|---|---|
| 1 | Warby Parker 处方眼镜 | 2021-10-25 / ≈5.2 年 | Google | 强（ATC 6/60 首现同日 + SEC 8-K） | $966M~$976M（A：FY2026 指引） |
| 2 | Fabletics 瑜伽服套装 | 2021-10 / 5.2 年（1,891 天） | Meta | 强（AdMakeAI 服饰类第 1） | $96M~$144M（C：访问×转化×AOV） |
| 3 | SMRTFT Nüobell 可调哑铃 | 2021-09 / 56 个连续月 | Google+Meta | 强（代理商逐月实录） | $5.8M~$7.9M（A：付费归因年化） |
| 4 | Pepper AA/A/B 小胸内衣 | 2021-10 / ≈4.8 年（1,737 天） | Google+Meta | 强（Google 约 600 广告） | $13.5M~$16.5M（B：~$15M ARR） |
| 5 | Primally Pure 天然除臭剂 | 2021-10 / ≈4.7 年（~1,714 天） | Google+Meta | 强（搜索文案长期不动） | $6.1M~$8.3M（B：~$7.2M/年） |
| 6 | Codeage 五源多胶原肽粉 | 2021-10 / ≈4.7 年（1,726 天） | Google+Meta | 强（多条同组自 2021-10） | $0.89M~$1.33M（C：代理公式） |
| 7 | Alo Yoga Airlift/Airbrush 裤 | 2022-05-30 / ≈4.6 年（1,504 天） | Google+Meta | 强（Google ~7,000 广告） | $900M~$1.1B（B：2022 公开 $1B） |
| 8 | HexClad 混合不粘锅 | 2022-01 / ≈4.5 年（1,665 天） | Google+Meta | 强（品牌词搜索 4.5 年） | $170M~$500M（A+B 口径冲突并列） |
| 9 | Dieux Skin 眼罩/保湿 | 2022-08-27 / ≈4.4 年（1,404 天） | Google+Meta | 强（Google 长跑 + Meta 快换） | $8.5M~$11.5M（B：2023/24 $10M+） |
| 10 | AG1 每日绿粉 | 2021 起连续经营与投放痕迹 | Google+Meta+播客 | **代理证据（中低置信度）** | $540M~$660M（B：2024 预计 $600M） |

## 独立站供给与入局判断

- 供给分布：**9 项仅品牌官方站**、1 项第三方独立站少量（Primally Pure）；长期投流品牌几乎都是自营 DTC 站，问题不是「有没有站」，而是投放是否仍在放量、素材是否老化、口碑是否有可攻击缺口。
- 四门槛判定：**不通过 5 项**（Warby Parker 验光/资本、Fabletics 会员价格战、Alo Yoga 品牌搜索护城河、HexClad 专利与名人股权、AG1 播客与名人资源）；**未知→待补证 5 项**（SMRTFT、Pepper、Primally Pure、Codeage、Dieux）。
- 可辩护切口：
  - **SMRTFT**：避开 80/100lb 重货整机，做 20~50lb 轻量可调 + 收纳/防滑配件，先补 landed cost、货损率与退货率。
  - **Pepper**：AA/A/B 专用无钢圈，公开实测尺码表与退货率，用 1 个 SKU + 内容/GEO 零投放验证。
  - **Primally Pure**：沿用「点名竞品失败模式」搜索钩子，切无小苏打+无精油敏感肌配方与试用装订阅。
  - **Codeage**：反向做「单一来源 + 每成分剂量全公开 + NSF/第三方检测」透明配方。
  - **Dieux**：可复用硅胶眼罩替换装 + 成分剂量透明对比页，Google 搜索长跑 + Meta 快换的双速广告栈最可复制（注意其近 3 月访问下滑 20%）。
- 与 D1/D2 呼应：HexClad 的不粘失效/保修注册争议与前期 Misenware 结论一致，无 PFAS 纯不锈钢 + 浅宽快热 + 透明售后仍是厨具细分切口。

## 观察池与待补

观察池 11 项：Gymshark（与 Warby Parker 同日 ATC 地板）、Seeking Alpha（5.2 年但非实物）、Dr. Squatch（1,030 天）、Huel、True Classic、The Farmer's Dog、Our Place、Oscar Wylee、Fiitgshop、Liinks、Dreamdata（后两项为 SaaS）。

待补：除 Warby Parker 有 SEC 指引外，其余 9 项均无官方审计营收；广告花费、CPC、转化率、MER、增量 ROAS、landed cost、退货率、保修/合规与专利均未取得，故未输出保本 CPA 数字。渠道基准可参照 Top Growth Marketing 2026-11 实测（Meta 中位 ROAS 2.55、Google 4.28；保本 ROAS = 1 ÷ 贡献边际）。
