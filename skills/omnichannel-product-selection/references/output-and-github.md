# Excel 输出契约与 GitHub 推送规范

## 一、Excel 文件与 Sheet 结构

文件命名：`全渠道选品_<YYYY-MM-DD-HHMM>.xlsx`（单方向时 `选品_<方向>_<YYYY-MM-DD-HHMM>.xlsx`）。

默认 Sheet：

1. `汇总`：四条方向的样本数、金额/销售额区间合计、独立站供给状态分布、入局判定分布、图表。
2. `D1-众筹6月金额TOP10` / `D1-众筹6月支持数TOP10` / `D1-众筹12月金额TOP10` / `D1-众筹12月支持数TOP10`：每张表内按平台分组、每组平台内排名 1~10（带筛选器，可按平台与排名切片）。
3. `D2-亚马逊增长TOP10`：核心列 + 增长依据与预估口径。
4. `D3-长期广告TOP10`：核心列 + 投放证据链与持续时长口径。
5. `D4-全球Top100全量核验`：Sellercenter 全球 Top100 逐站公开接口核验结果（排名、店铺、域名、国家/地区、榜单类目/月访问/月销售额、产品数、变体数、变体均价、最早商品创建日、≤10SKU判定）。
6. `D4-全球≤10SKU主榜`：核心列（含国家/地区、网站创建时间、预估流量）+ 客单价口径、SKU 校验方式、创建时间双证据与月销代理；另设 `边界对照与异常站` Sheet 单列排除样本。
6. `入局评估`：汇总四方向候选的四门槛判定、可入局结论、入局方向与成长可能性。
7. `说明与待补`：窗口定义、汇率与日期、估算公式、受限平台/站点清单、口径差异、待补项。

**核心列原样保留**（不可改名或省略）：

- D1：日期、产品、类目、众筹金额、产品链接
- D2：日期、产品、类目、预估销售额、产品链接
- D3：日期、产品、类目、预估销售额、产品链接
- D4：域名、国家/地区、网站创建时间、客单价、SKU 数量、预估流量

所有方向统一追加：独立站销售情况、销售体量估算、置信度、可入局判定、入局方向、成长可能性、备注/待补。

## 二、构建方式

优先使用 `workbuddy-sheetagent` 的声明式建表引擎：

```
node "C:/Users/Administrator/.workbuddy/plugins/cache/workbuddy-builtin/workbuddy-sheetagent/<VERSION>/skills/workbuddy-sheet-generation/scripts/buildxlsx.mjs" <spec.mjs> <output.xlsx>
```

- 样式对象写在每个 sheet 内（引擎契约）；公式必须用动态行号，避免循环引用。
- 构建后必须确认所有公式校验通过；若落盘时因文件占用生成 `.xlsx.building-<pid>.xlsx`，手动重命名为目标文件名并校验 zip 魔数 `PK` 与文件大小。
- 原始可复算 CSV/JSON 一并交付到批次 `data/` 目录。

## 三、GitHub 推送契约（强制）

- 仓库：`https://github.com/kevin891021/Product-Selection`（默认分支 `main`，本地工作副本放 D 盘工作区，不放 C 盘）。
- **每次选品一次独立提交，提交标题固定格式：`YYYY-MM-DD HH:MM <选品方向>`**
  - 示例：`2026-12-23 14:10 D1 众筹平台近6/12个月TOP10`
  - 示例：`2026-12-23 15:30 全四方向选品（众筹/亚马逊/广告/小SKU独立站）`
  - 标题中的日期+时间取本批次实际抓取/生成时间，方向写清本次跑了哪几条。
- 目录结构：`selections/<YYYY-MM-DD-HHMM>/` 下放 `全渠道选品_<YYYY-MM-DD-HHMM>.xlsx`、`README.md`、`data/`（源 CSV/JSON），必要时按方向分子目录。
- 同步更新仓库根 `README.md` 的批次索引表（新增一行：批次、方向、文件、核心结论、待补）。
- 用 `gh` CLI 提交推送（Git Bash / PowerShell 均可；若 `git clone` 卡住或 HTTPS `git push` 遇代理 502 / Empty reply，改用 `gh api` 的 Contents API 或 Git Data API：blob → tree → commit → `PATCH git/refs/heads/main`，一次提交完成，标题格式不变）。
- 推送后核对：`git log --oneline -3` 或 `gh api repos/kevin891021/Product-Selection/commits?per_page=3` 确认标题格式与远端文件清单。

## 四、交付展示

生成完成后调用 `present_files` 展示主 Excel 与批次 README；正文给出各方向实际抓取条数、代表项目、独立站供给判断、入局方向与数据缺口，不夸大结论。
