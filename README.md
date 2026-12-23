# Product-Selection

众筹与新品平台选品存档仓库。每次选品结果推送至 `selections/<YYYY-MM-DD>/` 目录。

## 目录规范

```
selections/<YYYY-MM-DD>/
├── 众筹选品_<YYYY-MM-DD>.xlsx         # 选品主表（汇总 + 近1/3/6个月TOP + 说明与待补）
├── 众筹选品_参考判断_<YYYY-MM-DD>.xlsx # 参考选品判断（门槛/证据卡/零售竞品/淘汰/单位经济模板/来源）
├── README.md                          # 本期结论摘要与待核清单
└── data/                              # 可复算的源数据 CSV
    ├── data_1month.csv
    ├── data_3month.csv
    ├── data_6month.csv
    └── data_notes.csv
```

## 统计口径

- **时间窗口**（以项目结束日归属，众筹中项目按上线日）：近1个月 / 近3个月 / 近6个月
- **列**：日期、产品、类目、众筹金额、产品链接（+ 币种/汇率/折算USD/平台/支持人数/置信度备注）
- **数据纪律**：只登记公开检索到的真实数字；未取得的官方链接标「待补」，边界日期标「待核」，不编造数据
- **汇率口径**：HKD→USD 0.1276、GBP→USD 1.2995（Google Finance 2026-12-07）、EUR→USD≈1.12（ECB 2026-11-02）；JPY/KRW 以报道披露美元数为准

## 覆盖平台

Kickstarter、Indiegogo、BackerKit、Gamefound、Makuake、Wadiz、MYFEEL、Mystartr、Fueladream、Ulule、KissKissBankBank、Startnext、Pozible、Crowdfunder 等（各期覆盖情况与待补清单见 xlsx「说明与待补」表）。
