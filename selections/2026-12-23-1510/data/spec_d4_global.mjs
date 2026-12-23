export default {
  "sheets": [
    {
      "name": "汇总",
      "rows": [
        [
          {
            "v": "D4 全球 Shopify ≤10 SKU 小站汇总（2026-12-23 15:10）",
            "style": "title"
          },
          null,
          null,
          null,
          null
        ],
        [
          {
            "v": "近2年窗口",
            "style": "th"
          },
          {
            "v": "2024-12-23 ~ 2026-12-23（近2年创建或首批商品上架）",
            "style": "note"
          },
          {
            "v": "SKU 口径",
            "style": "th"
          },
          {
            "v": "products.json 产品数（非变体数）",
            "style": "ctr"
          },
          null
        ],
        [
          {
            "v": "全球 Top100 来源",
            "style": "th"
          },
          {
            "v": "Sellercenter 全球Top100（2026-12-22 更新，17 国）",
            "style": "note"
          },
          {
            "v": "小站补充来源",
            "style": "th"
          },
          {
            "v": "Omnisend/GemPages/Shopify Blog/SBR + 案例 + AdLibrarySpy + .myshopify.com",
            "style": "note"
          },
          null
        ],
        [
          {
            "v": "关键结论",
            "style": "th"
          },
          {
            "v": "Sellercenter 全球 Top100 为大站榜，有效 ≤10 SKU 样本 = 0；全球小 SKU 主榜由补充路径构建，覆盖美/澳/新/德/阿根廷/巴基斯坦等",
            "style": "note"
          },
          null,
          null,
          null
        ],
        [],
        [
          {
            "v": "一、Sellercenter 全球 Top100 全量核验",
            "style": "sub"
          },
          null,
          null,
          null,
          null
        ],
        [
          {
            "v": "指标",
            "style": "th"
          },
          {
            "v": "数值",
            "style": "th"
          },
          {
            "v": "说明",
            "style": "th"
          },
          null,
          null
        ],
        [
          {
            "v": "Top100 域名总数",
            "style": "td"
          },
          {
            "f": "=COUNTA('D4-全球Top100全量核验'!C2:C101)",
            "style": "calc"
          },
          {
            "v": "覆盖 17 个国家/地区（美国58、英国8、印度7、澳洲5、日本4、加拿大4等）",
            "style": "note"
          },
          null,
          null
        ],
        [
          {
            "v": "products.json 可读数",
            "style": "td"
          },
          {
            "f": "=COUNT('D4-全球Top100全量核验'!I2:I101)",
            "style": "calc"
          },
          {
            "v": "37 个域名因 403/404/超时/区域限制不可读，标待补不臆补",
            "style": "note"
          },
          null,
          null
        ],
        [
          {
            "v": "接口不可读数",
            "style": "td"
          },
          {
            "f": "=COUNTIF('D4-全球Top100全量核验'!I2:I101,\"待补\")",
            "style": "calc"
          },
          {
            "v": "按数据纪律不填 0",
            "style": "note"
          },
          null,
          null
        ],
        [
          {
            "v": "Top100 中 ≤10 SKU 有效站数",
            "style": "td"
          },
          {
            "f": "=COUNTIF('D4-全球Top100全量核验'!N2:N101,\"是\")",
            "style": "calc"
          },
          {
            "v": "唯一命中 uk.gear.blizzard.com 返回 0 产品（区域空壳），已归异常对照，故有效数 = 0",
            "style": "note"
          },
          null,
          null
        ],
        [
          {
            "v": "Top100 中 11~50 SKU 站数",
            "style": "td"
          },
          {
            "f": "=COUNTIFS('D4-全球Top100全量核验'!I2:I101,\">=11\",'D4-全球Top100全量核验'!I2:I101,\"<=50\")",
            "style": "calc"
          },
          {
            "v": "最小可读站 82e.com（印度）15 SKU，证实 Top100 是大站榜",
            "style": "note"
          },
          null,
          null
        ],
        [],
        [
          {
            "v": "二、全球近2年 ≤10 SKU 主榜量化指标（16 站）",
            "style": "sub"
          },
          null,
          null,
          null,
          null
        ],
        [
          {
            "v": "指标",
            "style": "th"
          },
          {
            "v": "数值",
            "style": "th"
          },
          {
            "v": "说明",
            "style": "th"
          },
          null,
          null
        ],
        [
          {
            "v": "主榜站点数",
            "style": "td"
          },
          {
            "f": "=COUNTA('D4-全球≤10SKU主榜'!B2:B17)",
            "style": "calc"
          },
          {
            "v": "覆盖美国、澳大利亚、新西兰、德语区、阿根廷、巴基斯坦等",
            "style": "note"
          },
          null,
          null
        ],
        [
          {
            "v": "SKU 数量合计",
            "style": "td"
          },
          {
            "f": "=SUM('D4-全球≤10SKU主榜'!F2:F17)",
            "style": "calc"
          },
          {
            "v": "不含变体；getorvi.com SKU 为 ALS 快照 7",
            "style": "note"
          },
          null,
          null
        ],
        [
          {
            "v": "SKU 数量均值",
            "style": "td"
          },
          {
            "f": "=AVERAGE('D4-全球≤10SKU主榜'!F2:F17)",
            "style": "calc"
          },
          {
            "v": "按产品条目数计，不含变体",
            "style": "note"
          },
          null,
          null
        ],
        [
          {
            "v": "有 SimilarWeb 实测流量的站点数",
            "style": "td"
          },
          {
            "f": "=COUNT('D4-全球≤10SKU主榜'!G2:G17)",
            "style": "calc"
          },
          {
            "v": "仅数字计入；「待补」不计、不按 0 处理",
            "style": "note"
          },
          null,
          null
        ],
        [
          {
            "v": "有实测流量站点月访问合计",
            "style": "td"
          },
          {
            "f": "=SUM('D4-全球≤10SKU主榜'!G2:G17)",
            "style": "calc"
          },
          {
            "v": "7 站合计；Metabolae/SPNutrition 占绝大部分",
            "style": "note"
          },
          null,
          null
        ],
        [
          {
            "v": "月销代理下限合计（USD）",
            "style": "td"
          },
          {
            "f": "=SUM('D4-全球≤10SKU主榜'!AA2:AA17)",
            "style": "calc"
          },
          {
            "v": "流量×1.2%×客单价估算×0.7；低置信代理，非报告营收",
            "style": "note"
          },
          null,
          null
        ],
        [
          {
            "v": "月销代理上限合计（USD）",
            "style": "td"
          },
          {
            "f": "=SUM('D4-全球≤10SKU主榜'!AB2:AB17)",
            "style": "calc"
          },
          {
            "v": "流量×1.2%×客单价估算×1.3；不可用于保本 CPA",
            "style": "note"
          },
          null,
          null
        ],
        [],
        [
          {
            "v": "三、可入局判定分布（四门槛）",
            "style": "sub"
          },
          null,
          null,
          null,
          null
        ],
        [
          {
            "v": "判定",
            "style": "th"
          },
          {
            "v": "站点数",
            "style": "th"
          },
          {
            "v": "口径",
            "style": "th"
          },
          null,
          null
        ],
        [
          {
            "v": "未知→待补证",
            "style": "td"
          },
          {
            "f": "=COUNTIF('D4-全球≤10SKU主榜'!V2:V17,A26)",
            "style": "calc"
          },
          {
            "v": "需求可迁移但需补流量、转化率、CPC、认证/合规与 landed cost",
            "style": "note"
          },
          null,
          null
        ],
        [
          {
            "v": "未知→待补证（结构参考强）",
            "style": "td"
          },
          {
            "f": "=COUNTIF('D4-全球≤10SKU主榜'!V2:V17,A27)",
            "style": "calc"
          },
          {
            "v": "Bahtana：1~2 SKU + 单成分溯源 + COA + GEO/EDM + 订阅已验证",
            "style": "note"
          },
          null,
          null
        ],
        [
          {
            "v": "未知→待补证（高客单需算毛利）",
            "style": "td"
          },
          {
            "f": "=COUNTIF('D4-全球≤10SKU主榜'!V2:V17,A28)",
            "style": "calc"
          },
          {
            "v": "SKINNICA：3x ROAS 是收入非利润，需补 landed cost 与退货率",
            "style": "note"
          },
          null,
          null
        ],
        [
          {
            "v": "通过（条件性）",
            "style": "td"
          },
          {
            "f": "=COUNTIF('D4-全球≤10SKU主榜'!V2:V17,A29)",
            "style": "calc"
          },
          {
            "v": "voltrax.store 1 SKU Mini UPS：兼容差评可直改，须验证需求跨区迁移与带电认证",
            "style": "note"
          },
          null,
          null
        ],
        [
          {
            "v": "不通过（同质化/合规）",
            "style": "td"
          },
          {
            "f": "=COUNTIF('D4-全球≤10SKU主榜'!V2:V17,A30)",
            "style": "calc"
          },
          {
            "v": "高广告同质化、功效宣称或品牌授权/真伪壁垒",
            "style": "note"
          },
          null,
          null
        ],
        [
          {
            "v": "不通过（品牌授权/真伪）",
            "style": "td"
          },
          {
            "f": "=COUNTIF('D4-全球≤10SKU主榜'!V2:V17,A31)",
            "style": "calc"
          },
          {
            "v": "成熟品牌第三方低价分销，无授权护城河",
            "style": "note"
          },
          null,
          null
        ],
        [
          {
            "v": "不通过（区域市场/功效宣称）",
            "style": "td"
          },
          {
            "f": "=COUNTIF('D4-全球≤10SKU主榜'!V2:V17,A32)",
            "style": "calc"
          },
          {
            "v": "非目标市场或高监管功效话术",
            "style": "note"
          },
          null,
          null
        ],
        [
          {
            "v": "不通过（功效宣称/授权）",
            "style": "td"
          },
          {
            "f": "=COUNTIF('D4-全球≤10SKU主榜'!V2:V17,A33)",
            "style": "calc"
          },
          {
            "v": "医疗暗示 + 品牌授权不明",
            "style": "note"
          },
          null,
          null
        ],
        [
          {
            "v": "不通过（Weight Loss 合规）",
            "style": "td"
          },
          {
            "f": "=COUNTIF('D4-全球≤10SKU主榜'!V2:V17,A34)",
            "style": "calc"
          },
          {
            "v": "体重管理功效宣称高监管类目",
            "style": "note"
          },
          null,
          null
        ],
        [
          {
            "v": "合计",
            "style": "sumRow"
          },
          {
            "f": "=SUM(B26:B34)",
            "style": "sumRow"
          },
          null,
          null,
          null
        ],
        [],
        [
          {
            "v": "四、主榜速览（域名 / 国家 / SKU / 预估流量 / 可入局判定）",
            "style": "sub"
          },
          null,
          null,
          null,
          null
        ],
        [
          {
            "v": "域名",
            "style": "th"
          },
          {
            "v": "国家/地区",
            "style": "th"
          },
          {
            "v": "SKU 数量",
            "style": "th"
          },
          {
            "v": "预估流量(有实测)",
            "style": "th"
          },
          {
            "v": "可入局判定",
            "style": "th"
          }
        ],
        [
          {
            "f": "='D4-全球≤10SKU主榜'!B2",
            "style": "td"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!C2",
            "style": "ctr"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!F2",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-全球≤10SKU主榜'!G2),'D4-全球≤10SKU主榜'!G2,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!V2",
            "style": "td"
          }
        ],
        [
          {
            "f": "='D4-全球≤10SKU主榜'!B3",
            "style": "td"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!C3",
            "style": "ctr"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!F3",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-全球≤10SKU主榜'!G3),'D4-全球≤10SKU主榜'!G3,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!V3",
            "style": "td"
          }
        ],
        [
          {
            "f": "='D4-全球≤10SKU主榜'!B4",
            "style": "td"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!C4",
            "style": "ctr"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!F4",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-全球≤10SKU主榜'!G4),'D4-全球≤10SKU主榜'!G4,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!V4",
            "style": "td"
          }
        ],
        [
          {
            "f": "='D4-全球≤10SKU主榜'!B5",
            "style": "td"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!C5",
            "style": "ctr"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!F5",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-全球≤10SKU主榜'!G5),'D4-全球≤10SKU主榜'!G5,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!V5",
            "style": "td"
          }
        ],
        [
          {
            "f": "='D4-全球≤10SKU主榜'!B6",
            "style": "td"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!C6",
            "style": "ctr"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!F6",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-全球≤10SKU主榜'!G6),'D4-全球≤10SKU主榜'!G6,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!V6",
            "style": "td"
          }
        ],
        [
          {
            "f": "='D4-全球≤10SKU主榜'!B7",
            "style": "td"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!C7",
            "style": "ctr"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!F7",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-全球≤10SKU主榜'!G7),'D4-全球≤10SKU主榜'!G7,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!V7",
            "style": "td"
          }
        ],
        [
          {
            "f": "='D4-全球≤10SKU主榜'!B8",
            "style": "td"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!C8",
            "style": "ctr"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!F8",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-全球≤10SKU主榜'!G8),'D4-全球≤10SKU主榜'!G8,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!V8",
            "style": "td"
          }
        ],
        [
          {
            "f": "='D4-全球≤10SKU主榜'!B9",
            "style": "td"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!C9",
            "style": "ctr"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!F9",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-全球≤10SKU主榜'!G9),'D4-全球≤10SKU主榜'!G9,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!V9",
            "style": "td"
          }
        ],
        [
          {
            "f": "='D4-全球≤10SKU主榜'!B10",
            "style": "td"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!C10",
            "style": "ctr"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!F10",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-全球≤10SKU主榜'!G10),'D4-全球≤10SKU主榜'!G10,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!V10",
            "style": "td"
          }
        ],
        [
          {
            "f": "='D4-全球≤10SKU主榜'!B11",
            "style": "td"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!C11",
            "style": "ctr"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!F11",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-全球≤10SKU主榜'!G11),'D4-全球≤10SKU主榜'!G11,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!V11",
            "style": "td"
          }
        ],
        [
          {
            "f": "='D4-全球≤10SKU主榜'!B12",
            "style": "td"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!C12",
            "style": "ctr"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!F12",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-全球≤10SKU主榜'!G12),'D4-全球≤10SKU主榜'!G12,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!V12",
            "style": "td"
          }
        ],
        [
          {
            "f": "='D4-全球≤10SKU主榜'!B13",
            "style": "td"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!C13",
            "style": "ctr"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!F13",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-全球≤10SKU主榜'!G13),'D4-全球≤10SKU主榜'!G13,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!V13",
            "style": "td"
          }
        ],
        [
          {
            "f": "='D4-全球≤10SKU主榜'!B14",
            "style": "td"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!C14",
            "style": "ctr"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!F14",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-全球≤10SKU主榜'!G14),'D4-全球≤10SKU主榜'!G14,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!V14",
            "style": "td"
          }
        ],
        [
          {
            "f": "='D4-全球≤10SKU主榜'!B15",
            "style": "td"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!C15",
            "style": "ctr"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!F15",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-全球≤10SKU主榜'!G15),'D4-全球≤10SKU主榜'!G15,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!V15",
            "style": "td"
          }
        ],
        [
          {
            "f": "='D4-全球≤10SKU主榜'!B16",
            "style": "td"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!C16",
            "style": "ctr"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!F16",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-全球≤10SKU主榜'!G16),'D4-全球≤10SKU主榜'!G16,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!V16",
            "style": "td"
          }
        ],
        [
          {
            "f": "='D4-全球≤10SKU主榜'!B17",
            "style": "td"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!C17",
            "style": "ctr"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!F17",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-全球≤10SKU主榜'!G17),'D4-全球≤10SKU主榜'!G17,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-全球≤10SKU主榜'!V17",
            "style": "td"
          }
        ]
      ],
      "styles": {
        "th": {
          "bold": true,
          "fill": "#4472C4",
          "color": "#FFFFFF",
          "align": "center",
          "valign": "center",
          "wrap": true,
          "border": {
            "bottom": "thin"
          }
        },
        "title": {
          "bold": true,
          "size": 14,
          "color": "#2F5597"
        },
        "sub": {
          "bold": true,
          "size": 12,
          "color": "#2F5597"
        },
        "td": {
          "valign": "top",
          "wrap": true
        },
        "ctr": {
          "align": "center",
          "valign": "top",
          "wrap": true
        },
        "num": {
          "format": "#,##0",
          "align": "right",
          "valign": "top"
        },
        "price": {
          "format": "$#,##0.00",
          "align": "right",
          "valign": "top"
        },
        "calc": {
          "format": "#,##0",
          "align": "right",
          "valign": "top",
          "fill": "#F2F2F2"
        },
        "link": {
          "color": "#0563C1",
          "underline": true,
          "wrap": true,
          "valign": "top"
        },
        "tbd": {
          "color": "#9C6500",
          "fill": "#FFF2CC",
          "align": "center",
          "valign": "top"
        },
        "note": {
          "wrap": true,
          "valign": "top"
        },
        "sumRow": {
          "bold": true,
          "fill": "#D9E2F3",
          "border": {
            "top": "thin"
          }
        },
        "pass": {
          "fill": "#E2EFDA",
          "color": "#375623",
          "valign": "top",
          "wrap": true
        },
        "fail": {
          "fill": "#FCE4D6",
          "color": "#833C0C",
          "valign": "top",
          "wrap": true
        }
      },
      "merges": [
        "A1:E1",
        "A6:E6",
        "A14:E14",
        "A24:E24",
        "A37:E37"
      ],
      "columns": {
        "A": 40,
        "B": 28,
        "C": 30,
        "D": 34,
        "E": 32
      },
      "charts": [
        {
          "type": "clusteredBar",
          "data": "A38:C54",
          "at": "G2",
          "title": "D4 全球主榜各站 SKU 数量（均 ≤10）",
          "width": 540,
          "height": 420,
          "firstRowHeader": true,
          "firstColCategory": true
        }
      ]
    },
    {
      "name": "D4-全球Top100全量核验",
      "rows": [
        [
          {
            "v": "榜单排名",
            "style": "th"
          },
          {
            "v": "店铺名",
            "style": "th"
          },
          {
            "v": "域名",
            "style": "th"
          },
          {
            "v": "国家/地区",
            "style": "th"
          },
          {
            "v": "榜单类目",
            "style": "th"
          },
          {
            "v": "榜单月访问",
            "style": "th"
          },
          {
            "v": "榜单月销售额(估算)",
            "style": "th"
          },
          {
            "v": "社媒数",
            "style": "th"
          },
          {
            "v": "products.json产品数",
            "style": "th"
          },
          {
            "v": "变体数",
            "style": "th"
          },
          {
            "v": "变体均价",
            "style": "th"
          },
          {
            "v": "最早商品创建日",
            "style": "th"
          },
          {
            "v": "核验状态",
            "style": "th"
          },
          {
            "v": "≤10SKU判定",
            "style": "th"
          }
        ],
        [
          {
            "v": 1,
            "style": "ctr"
          },
          {
            "v": "Ign",
            "style": "td"
          },
          {
            "v": "store.ign.com",
            "link": "https://store.ign.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Toys & game",
            "style": "tbd"
          },
          {
            "v": "90.66M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 3,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 2,
            "style": "ctr"
          },
          {
            "v": "Breitbart",
            "style": "td"
          },
          {
            "v": "store.breitbart.com",
            "link": "https://store.breitbart.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "44.98M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 3,
            "style": "ctr"
          },
          {
            "v": "Asoview",
            "style": "td"
          },
          {
            "v": "store.asoview.com",
            "link": "https://store.asoview.com",
            "style": "link"
          },
          {
            "v": "Japan",
            "style": "ctr"
          },
          {
            "v": "日本",
            "style": "td"
          },
          {
            "v": "-",
            "style": "tbd"
          },
          {
            "v": "5.50M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 1,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 225,
            "style": "num"
          },
          {
            "v": "300000.00",
            "style": "td"
          },
          {
            "v": "110",
            "style": "ctr"
          },
          {
            "v": "2026-11-24",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 4,
            "style": "ctr"
          },
          {
            "v": "Covenanteyes",
            "style": "td"
          },
          {
            "v": "store.covenanteyes.com",
            "link": "https://store.covenanteyes.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Office & School Supplies",
            "style": "tbd"
          },
          {
            "v": "1.86M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 3,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 159,
            "style": "num"
          },
          {
            "v": "129.99",
            "style": "td"
          },
          {
            "v": "17",
            "style": "ctr"
          },
          {
            "v": "2025-09-08",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 5,
            "style": "ctr"
          },
          {
            "v": "Traya",
            "style": "td"
          },
          {
            "v": "traya.health",
            "link": "https://traya.health",
            "style": "link"
          },
          {
            "v": "India",
            "style": "ctr"
          },
          {
            "v": "印度",
            "style": "td"
          },
          {
            "v": "Beauty & Health",
            "style": "tbd"
          },
          {
            "v": "370.71K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 55,
            "style": "num"
          },
          {
            "v": "1699.00",
            "style": "td"
          },
          {
            "v": "55",
            "style": "ctr"
          },
          {
            "v": "2026-08-27",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 6,
            "style": "ctr"
          },
          {
            "v": "Radiotimes",
            "style": "td"
          },
          {
            "v": "rtshop.radiotimes.com",
            "link": "https://rtshop.radiotimes.com",
            "style": "link"
          },
          {
            "v": "United Kingdom",
            "style": "ctr"
          },
          {
            "v": "英国",
            "style": "td"
          },
          {
            "v": "Office & School Supplies",
            "style": "tbd"
          },
          {
            "v": "15.88M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 0,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": 384,
            "style": "num"
          },
          {
            "v": "799.00",
            "style": "td"
          },
          {
            "v": "182",
            "style": "ctr"
          },
          {
            "v": "2026-12-02",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 7,
            "style": "ctr"
          },
          {
            "v": "Liberation",
            "style": "td"
          },
          {
            "v": "boutique.liberation.fr",
            "link": "https://boutique.liberation.fr",
            "style": "link"
          },
          {
            "v": "France",
            "style": "ctr"
          },
          {
            "v": "法国",
            "style": "td"
          },
          {
            "v": "Toys & game",
            "style": "tbd"
          },
          {
            "v": "14.44M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 0,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 8,
            "style": "ctr"
          },
          {
            "v": "Gymshark",
            "style": "td"
          },
          {
            "v": "www.gymshark.com",
            "link": "https://www.gymshark.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "22.80M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 0,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 9,
            "style": "ctr"
          },
          {
            "v": "Hammer Ucla",
            "style": "td"
          },
          {
            "v": "store.hammer.ucla.edu",
            "link": "https://store.hammer.ucla.edu",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Office & School Supplies",
            "style": "tbd"
          },
          {
            "v": "13.66M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 3,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 1013,
            "style": "num"
          },
          {
            "v": "425.00",
            "style": "td"
          },
          {
            "v": "1000",
            "style": "ctr"
          },
          {
            "v": "2026-12-17",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 10,
            "style": "ctr"
          },
          {
            "v": "Wwe",
            "style": "td"
          },
          {
            "v": "shop.wwe.com",
            "link": "https://shop.wwe.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "12.17M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 0,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 11,
            "style": "ctr"
          },
          {
            "v": "Ibsz",
            "style": "td"
          },
          {
            "v": "ibsz.xyz",
            "link": "https://ibsz.xyz",
            "style": "link"
          },
          {
            "v": "United Kingdom",
            "style": "ctr"
          },
          {
            "v": "英国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "22.80M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 0,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 12,
            "style": "ctr"
          },
          {
            "v": "Boccesbakery",
            "style": "td"
          },
          {
            "v": "www.boccesbakery.com",
            "link": "https://www.boccesbakery.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Beauty & Health",
            "style": "tbd"
          },
          {
            "v": "19.23K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 142,
            "style": "num"
          },
          {
            "v": "72.90",
            "style": "td"
          },
          {
            "v": "140",
            "style": "ctr"
          },
          {
            "v": "2026-12-07",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 13,
            "style": "ctr"
          },
          {
            "v": "Stanford",
            "style": "td"
          },
          {
            "v": "spicestore.stanford.edu",
            "link": "https://spicestore.stanford.edu",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Office & School Supplies",
            "style": "tbd"
          },
          {
            "v": "21.03M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 96,
            "style": "num"
          },
          {
            "v": "4000.00",
            "style": "td"
          },
          {
            "v": "85",
            "style": "ctr"
          },
          {
            "v": "2024-01-05",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 14,
            "style": "ctr"
          },
          {
            "v": "Gear Blizzard",
            "style": "td"
          },
          {
            "v": "uk.gear.blizzard.com",
            "link": "https://uk.gear.blizzard.com",
            "style": "link"
          },
          {
            "v": "United Kingdom",
            "style": "ctr"
          },
          {
            "v": "英国",
            "style": "td"
          },
          {
            "v": "Statues",
            "style": "tbd"
          },
          {
            "v": "19.51M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 3,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 0,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "0",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 15,
            "style": "ctr"
          },
          {
            "v": "Snopes",
            "style": "td"
          },
          {
            "v": "shop.snopes.com",
            "link": "https://shop.snopes.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "9.71M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 16,
            "style": "ctr"
          },
          {
            "v": "Ring",
            "style": "td"
          },
          {
            "v": "nz-en.ring.com",
            "link": "https://nz-en.ring.com",
            "style": "link"
          },
          {
            "v": "Australia",
            "style": "ctr"
          },
          {
            "v": "澳大利亚",
            "style": "td"
          },
          {
            "v": "Spare Parts",
            "style": "tbd"
          },
          {
            "v": "19.12M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 601,
            "style": "num"
          },
          {
            "v": "1499.00",
            "style": "td"
          },
          {
            "v": "255",
            "style": "ctr"
          },
          {
            "v": "2026-12-03",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 17,
            "style": "ctr"
          },
          {
            "v": "Familyhandyman",
            "style": "td"
          },
          {
            "v": "shop.familyhandyman.com",
            "link": "https://shop.familyhandyman.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Project Plan",
            "style": "tbd"
          },
          {
            "v": "40.02K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 110,
            "style": "num"
          },
          {
            "v": "14.95",
            "style": "td"
          },
          {
            "v": "110",
            "style": "ctr"
          },
          {
            "v": "2023-02-07",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 18,
            "style": "ctr"
          },
          {
            "v": "Benzinga",
            "style": "td"
          },
          {
            "v": "swag.benzinga.com",
            "link": "https://swag.benzinga.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "8.24M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 0,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 19,
            "style": "ctr"
          },
          {
            "v": "Shopcases Som Yale",
            "style": "td"
          },
          {
            "v": "shopcases.som.yale.edu",
            "link": "https://shopcases.som.yale.edu",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Toys & game",
            "style": "tbd"
          },
          {
            "v": "7.97M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 2,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 20,
            "style": "ctr"
          },
          {
            "v": "Namecheap",
            "style": "td"
          },
          {
            "v": "merch.namecheap.com",
            "link": "https://merch.namecheap.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "7.96M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 3,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 21,
            "style": "ctr"
          },
          {
            "v": "Jalopnik",
            "style": "td"
          },
          {
            "v": "store.jalopnik.com",
            "link": "https://store.jalopnik.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "7.74M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 0,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 22,
            "style": "ctr"
          },
          {
            "v": "Greatergood",
            "style": "td"
          },
          {
            "v": "greatergood.com",
            "link": "https://greatergood.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Pullovers Sweatshirts Hoodies",
            "style": "tbd"
          },
          {
            "v": "4.08M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 0,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 23,
            "style": "ctr"
          },
          {
            "v": "Beeinspiredclothing",
            "style": "td"
          },
          {
            "v": "www.beeinspiredclothing.com",
            "link": "https://www.beeinspiredclothing.com",
            "style": "link"
          },
          {
            "v": "United Kingdom",
            "style": "ctr"
          },
          {
            "v": "英国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "137.03K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 1,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 2590,
            "style": "num"
          },
          {
            "v": "196.00",
            "style": "td"
          },
          {
            "v": "431",
            "style": "ctr"
          },
          {
            "v": "2026-12-18",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 24,
            "style": "ctr"
          },
          {
            "v": "Lesaffaires",
            "style": "td"
          },
          {
            "v": "evenements.lesaffaires.com",
            "link": "https://evenements.lesaffaires.com",
            "style": "link"
          },
          {
            "v": "Canada",
            "style": "ctr"
          },
          {
            "v": "加拿大",
            "style": "td"
          },
          {
            "v": "Office & School Supplies",
            "style": "tbd"
          },
          {
            "v": "1.39M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 0,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": 130,
            "style": "num"
          },
          {
            "v": "1695.00",
            "style": "td"
          },
          {
            "v": "109",
            "style": "ctr"
          },
          {
            "v": "2026-12-17",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 25,
            "style": "ctr"
          },
          {
            "v": "Cluballiance Aaa",
            "style": "td"
          },
          {
            "v": "shop.cluballiance.aaa.com",
            "link": "https://shop.cluballiance.aaa.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Luggage Baggg",
            "style": "tbd"
          },
          {
            "v": "13.57M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 0,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": 2577,
            "style": "num"
          },
          {
            "v": "1499.99",
            "style": "td"
          },
          {
            "v": "681",
            "style": "ctr"
          },
          {
            "v": "2026-12-09",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 26,
            "style": "ctr"
          },
          {
            "v": "Corrieredellosport",
            "style": "td"
          },
          {
            "v": "store.corrieredellosport.it",
            "link": "https://store.corrieredellosport.it",
            "style": "link"
          },
          {
            "v": "Italy",
            "style": "ctr"
          },
          {
            "v": "意大利",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "13.52M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 0,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": 878,
            "style": "num"
          },
          {
            "v": "199.99",
            "style": "td"
          },
          {
            "v": "546",
            "style": "ctr"
          },
          {
            "v": "2026-12-15",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 27,
            "style": "ctr"
          },
          {
            "v": "Jbhifi",
            "style": "td"
          },
          {
            "v": "www.jbhifi.com.au",
            "link": "https://www.jbhifi.com.au",
            "style": "link"
          },
          {
            "v": "Australia",
            "style": "ctr"
          },
          {
            "v": "澳大利亚",
            "style": "td"
          },
          {
            "v": "Office & School Supplies",
            "style": "tbd"
          },
          {
            "v": "13.08M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 0,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": 1047,
            "style": "num"
          },
          {
            "v": "7659.00",
            "style": "td"
          },
          {
            "v": "1000",
            "style": "ctr"
          },
          {
            "v": "2026-12-23",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 28,
            "style": "ctr"
          },
          {
            "v": "Saguaro",
            "style": "td"
          },
          {
            "v": "www.saguaro.com",
            "link": "https://www.saguaro.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Sneakers",
            "style": "tbd"
          },
          {
            "v": "886.59K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 2,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 5102,
            "style": "num"
          },
          {
            "v": "200.00",
            "style": "td"
          },
          {
            "v": "137",
            "style": "ctr"
          },
          {
            "v": "2026-12-11",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 29,
            "style": "ctr"
          },
          {
            "v": "Rainbowshops",
            "style": "td"
          },
          {
            "v": "www.rainbowshops.com",
            "link": "https://www.rainbowshops.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "-",
            "style": "tbd"
          },
          {
            "v": "1.79M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 2,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 3795,
            "style": "num"
          },
          {
            "v": "35.99",
            "style": "td"
          },
          {
            "v": "1000",
            "style": "ctr"
          },
          {
            "v": "2026-12-22",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 30,
            "style": "ctr"
          },
          {
            "v": "Rhodeskin",
            "style": "td"
          },
          {
            "v": "www.rhodeskin.com",
            "link": "https://www.rhodeskin.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Lip Treatment",
            "style": "tbd"
          },
          {
            "v": "1.52M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 2,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 201,
            "style": "num"
          },
          {
            "v": "148.00",
            "style": "td"
          },
          {
            "v": "145",
            "style": "ctr"
          },
          {
            "v": "2026-11-17",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 31,
            "style": "ctr"
          },
          {
            "v": "Vqfit",
            "style": "td"
          },
          {
            "v": "www.vqfit.com",
            "link": "https://www.vqfit.com",
            "style": "link"
          },
          {
            "v": "United Kingdom",
            "style": "ctr"
          },
          {
            "v": "英国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "438.57K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 3,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 2550,
            "style": "num"
          },
          {
            "v": "210.00",
            "style": "td"
          },
          {
            "v": "336",
            "style": "ctr"
          },
          {
            "v": "2026-12-03",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 32,
            "style": "ctr"
          },
          {
            "v": "Eromassage",
            "style": "td"
          },
          {
            "v": "eromassage.top",
            "link": "https://eromassage.top",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Mens Tank",
            "style": "tbd"
          },
          {
            "v": "5.92M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 3,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 33,
            "style": "ctr"
          },
          {
            "v": "Ninjavan",
            "style": "td"
          },
          {
            "v": "ph-packs.ninjavan.co",
            "link": "https://ph-packs.ninjavan.co",
            "style": "link"
          },
          {
            "v": "Philippines",
            "style": "ctr"
          },
          {
            "v": "菲律宾",
            "style": "td"
          },
          {
            "v": "Home & Garden & Kitchen",
            "style": "tbd"
          },
          {
            "v": "5.62M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 2,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 34,
            "style": "ctr"
          },
          {
            "v": "Frame",
            "style": "td"
          },
          {
            "v": "shop.frame.io",
            "link": "https://shop.frame.io",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "5.31M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 2,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 35,
            "style": "ctr"
          },
          {
            "v": "Shokulog",
            "style": "td"
          },
          {
            "v": "shokulog.com",
            "link": "https://shokulog.com",
            "style": "link"
          },
          {
            "v": "France",
            "style": "ctr"
          },
          {
            "v": "法国",
            "style": "td"
          },
          {
            "v": "Toys & game",
            "style": "tbd"
          },
          {
            "v": "15.14K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 2,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 36,
            "style": "ctr"
          },
          {
            "v": "Miansai",
            "style": "td"
          },
          {
            "v": "www.miansai.com",
            "link": "https://www.miansai.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "280.12K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 3,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 37,
            "style": "ctr"
          },
          {
            "v": "Inkedgaming",
            "style": "td"
          },
          {
            "v": "www.inkedgaming.com",
            "link": "https://www.inkedgaming.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Office & School Supplies",
            "style": "tbd"
          },
          {
            "v": "113.17K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 0,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": 2622,
            "style": "num"
          },
          {
            "v": "89.99",
            "style": "td"
          },
          {
            "v": "1000",
            "style": "ctr"
          },
          {
            "v": "2025-11-10",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 38,
            "style": "ctr"
          },
          {
            "v": "Redmagic",
            "style": "td"
          },
          {
            "v": "intl.redmagic.gg",
            "link": "https://intl.redmagic.gg",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Cell Phones & Telecommunications",
            "style": "tbd"
          },
          {
            "v": "102.75K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 98,
            "style": "num"
          },
          {
            "v": "1499.00",
            "style": "td"
          },
          {
            "v": "42",
            "style": "ctr"
          },
          {
            "v": "2026-11-04",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 39,
            "style": "ctr"
          },
          {
            "v": "Gonoise",
            "style": "td"
          },
          {
            "v": "gonoise.com",
            "link": "https://gonoise.com",
            "style": "link"
          },
          {
            "v": "India",
            "style": "ctr"
          },
          {
            "v": "印度",
            "style": "td"
          },
          {
            "v": "preorder",
            "style": "tbd"
          },
          {
            "v": "4.45M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 0,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": 3425,
            "style": "num"
          },
          {
            "v": "154900.00",
            "style": "td"
          },
          {
            "v": "969",
            "style": "ctr"
          },
          {
            "v": "2026-12-22",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 40,
            "style": "ctr"
          },
          {
            "v": "Cupshe",
            "style": "td"
          },
          {
            "v": "www.cupshe.com",
            "link": "https://www.cupshe.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "3.36M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 5,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 41,
            "style": "ctr"
          },
          {
            "v": "Scandinavianbiolabs",
            "style": "td"
          },
          {
            "v": "scandinavianbiolabs.com",
            "link": "https://scandinavianbiolabs.com",
            "style": "link"
          },
          {
            "v": "Germany",
            "style": "ctr"
          },
          {
            "v": "德国",
            "style": "td"
          },
          {
            "v": "Beauty & Health",
            "style": "tbd"
          },
          {
            "v": "161.82K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 3,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 221,
            "style": "num"
          },
          {
            "v": "516.00",
            "style": "td"
          },
          {
            "v": "45",
            "style": "ctr"
          },
          {
            "v": "2026-04-16",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 42,
            "style": "ctr"
          },
          {
            "v": "Nishatlinen",
            "style": "td"
          },
          {
            "v": "nishatlinen.com",
            "link": "https://nishatlinen.com",
            "style": "link"
          },
          {
            "v": "Pakistan",
            "style": "ctr"
          },
          {
            "v": "巴基斯坦",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "4.28M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 3,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 2462,
            "style": "num"
          },
          {
            "v": "74990.00",
            "style": "td"
          },
          {
            "v": "1000",
            "style": "ctr"
          },
          {
            "v": "2026-12-14",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 43,
            "style": "ctr"
          },
          {
            "v": "Laurageller",
            "style": "td"
          },
          {
            "v": "laurageller.com",
            "link": "https://laurageller.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "VIP Pass",
            "style": "tbd"
          },
          {
            "v": "4.03M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 990,
            "style": "num"
          },
          {
            "v": "500.00",
            "style": "td"
          },
          {
            "v": "248",
            "style": "ctr"
          },
          {
            "v": "2026-12-21",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 44,
            "style": "ctr"
          },
          {
            "v": "Loccitane",
            "style": "td"
          },
          {
            "v": "cz.loccitane.com",
            "link": "https://cz.loccitane.com",
            "style": "link"
          },
          {
            "v": "Czech Republic",
            "style": "ctr"
          },
          {
            "v": "捷克",
            "style": "td"
          },
          {
            "v": "Beauty & Health",
            "style": "tbd"
          },
          {
            "v": "3.95M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 3,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 45,
            "style": "ctr"
          },
          {
            "v": "Nodejs",
            "style": "td"
          },
          {
            "v": "store.nodejs.org",
            "link": "https://store.nodejs.org",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "3.87M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 3,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 46,
            "style": "ctr"
          },
          {
            "v": "Pavoi",
            "style": "td"
          },
          {
            "v": "www.pavoi.com",
            "link": "https://www.pavoi.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "70.55K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 2,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 6132,
            "style": "num"
          },
          {
            "v": "150.00",
            "style": "td"
          },
          {
            "v": "1000",
            "style": "ctr"
          },
          {
            "v": "2026-12-17",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 47,
            "style": "ctr"
          },
          {
            "v": "Puravidabracelets",
            "style": "td"
          },
          {
            "v": "www.puravidabracelets.com",
            "link": "https://www.puravidabracelets.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "17.60M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 3,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 2134,
            "style": "num"
          },
          {
            "v": "180.00",
            "style": "td"
          },
          {
            "v": "693",
            "style": "ctr"
          },
          {
            "v": "2026-12-22",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 48,
            "style": "ctr"
          },
          {
            "v": "Staples",
            "style": "td"
          },
          {
            "v": "www.staples.ca",
            "link": "https://www.staples.ca",
            "style": "link"
          },
          {
            "v": "Canada",
            "style": "ctr"
          },
          {
            "v": "加拿大",
            "style": "td"
          },
          {
            "v": "Office & School Supplies",
            "style": "tbd"
          },
          {
            "v": "397.24K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 0,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 49,
            "style": "ctr"
          },
          {
            "v": "Boox",
            "style": "td"
          },
          {
            "v": "shop.boox.com",
            "link": "https://shop.boox.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Office & School Supplies",
            "style": "tbd"
          },
          {
            "v": "892.12K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 5,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 337,
            "style": "num"
          },
          {
            "v": "1899.99",
            "style": "td"
          },
          {
            "v": "55",
            "style": "ctr"
          },
          {
            "v": "2026-12-10",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 50,
            "style": "ctr"
          },
          {
            "v": "Animate-onlineshop",
            "style": "td"
          },
          {
            "v": "ticket.animate-onlineshop.jp",
            "link": "https://ticket.animate-onlineshop.jp",
            "style": "link"
          },
          {
            "v": "Japan",
            "style": "ctr"
          },
          {
            "v": "日本",
            "style": "td"
          },
          {
            "v": "primary",
            "style": "tbd"
          },
          {
            "v": "7.32M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 2,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 1230,
            "style": "num"
          },
          {
            "v": "55000.00",
            "style": "td"
          },
          {
            "v": "1000",
            "style": "ctr"
          },
          {
            "v": "2026-12-07",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 51,
            "style": "ctr"
          },
          {
            "v": "Thewoobles",
            "style": "td"
          },
          {
            "v": "thewoobles.com",
            "link": "https://thewoobles.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Home & Garden & Kitchen",
            "style": "tbd"
          },
          {
            "v": "3.10M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 734,
            "style": "num"
          },
          {
            "v": "440.00",
            "style": "td"
          },
          {
            "v": "685",
            "style": "ctr"
          },
          {
            "v": "2026-12-18",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 52,
            "style": "ctr"
          },
          {
            "v": "Www Hammockshop",
            "style": "td"
          },
          {
            "v": "www.hammockshop.co.nz",
            "link": "https://www.hammockshop.co.nz",
            "style": "link"
          },
          {
            "v": "New Zealand",
            "style": "ctr"
          },
          {
            "v": "新西兰",
            "style": "td"
          },
          {
            "v": "Home Improvement",
            "style": "tbd"
          },
          {
            "v": "4.64K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 1,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 368,
            "style": "num"
          },
          {
            "v": "729.90",
            "style": "td"
          },
          {
            "v": "114",
            "style": "ctr"
          },
          {
            "v": "2026-10-08",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 53,
            "style": "ctr"
          },
          {
            "v": "Foxtale",
            "style": "td"
          },
          {
            "v": "foxtale.in",
            "link": "https://foxtale.in",
            "style": "link"
          },
          {
            "v": "India",
            "style": "ctr"
          },
          {
            "v": "印度",
            "style": "td"
          },
          {
            "v": "Combos",
            "style": "tbd"
          },
          {
            "v": "3.31M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 635,
            "style": "num"
          },
          {
            "v": "2000.00",
            "style": "td"
          },
          {
            "v": "571",
            "style": "ctr"
          },
          {
            "v": "2026-12-18",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 54,
            "style": "ctr"
          },
          {
            "v": "Boat-lifestyle",
            "style": "td"
          },
          {
            "v": "www.boat-lifestyle.com",
            "link": "https://www.boat-lifestyle.com",
            "style": "link"
          },
          {
            "v": "India",
            "style": "ctr"
          },
          {
            "v": "印度",
            "style": "td"
          },
          {
            "v": "Consumer Electronics",
            "style": "tbd"
          },
          {
            "v": "8.00M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 2722,
            "style": "num"
          },
          {
            "v": "39999.00",
            "style": "td"
          },
          {
            "v": "1000",
            "style": "ctr"
          },
          {
            "v": "2026-12-16",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 55,
            "style": "ctr"
          },
          {
            "v": "Bugmd",
            "style": "td"
          },
          {
            "v": "bugmd.com",
            "link": "https://bugmd.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Beauty & Health",
            "style": "tbd"
          },
          {
            "v": "3.29M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 2,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 523,
            "style": "num"
          },
          {
            "v": "682.00",
            "style": "td"
          },
          {
            "v": "178",
            "style": "ctr"
          },
          {
            "v": "2026-11-25",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 56,
            "style": "ctr"
          },
          {
            "v": "Puffy",
            "style": "td"
          },
          {
            "v": "puffy.com",
            "link": "https://puffy.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "WD-bed-frame",
            "style": "tbd"
          },
          {
            "v": "1.08K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 552,
            "style": "num"
          },
          {
            "v": "11846.00",
            "style": "td"
          },
          {
            "v": "53",
            "style": "ctr"
          },
          {
            "v": "2026-11-11",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 57,
            "style": "ctr"
          },
          {
            "v": "Cerohs",
            "style": "td"
          },
          {
            "v": "cerohs.top",
            "link": "https://cerohs.top",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "1.15M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 58,
            "style": "ctr"
          },
          {
            "v": "Ca Ui",
            "style": "td"
          },
          {
            "v": "ca.store.ui.com",
            "link": "https://ca.store.ui.com",
            "style": "link"
          },
          {
            "v": "Canada",
            "style": "ctr"
          },
          {
            "v": "加拿大",
            "style": "td"
          },
          {
            "v": "Office & School Supplies",
            "style": "tbd"
          },
          {
            "v": "6.55M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 59,
            "style": "ctr"
          },
          {
            "v": "Elo",
            "style": "td"
          },
          {
            "v": "www.elo.shopping",
            "link": "https://www.elo.shopping",
            "style": "link"
          },
          {
            "v": "Pakistan",
            "style": "ctr"
          },
          {
            "v": "巴基斯坦",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "509.22K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 5,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 3603,
            "style": "num"
          },
          {
            "v": "5999.00",
            "style": "td"
          },
          {
            "v": "246",
            "style": "ctr"
          },
          {
            "v": "2026-12-17",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 60,
            "style": "ctr"
          },
          {
            "v": "Www Farmergracy",
            "style": "td"
          },
          {
            "v": "www.farmergracy.co.uk",
            "link": "https://www.farmergracy.co.uk",
            "style": "link"
          },
          {
            "v": "United Kingdom",
            "style": "ctr"
          },
          {
            "v": "英国",
            "style": "td"
          },
          {
            "v": "Home & Garden & Kitchen",
            "style": "tbd"
          },
          {
            "v": "-",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 5,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 2679,
            "style": "num"
          },
          {
            "v": "207.00",
            "style": "td"
          },
          {
            "v": "1000",
            "style": "ctr"
          },
          {
            "v": "2026-12-11",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 61,
            "style": "ctr"
          },
          {
            "v": "Menswearhouse",
            "style": "td"
          },
          {
            "v": "gifts.menswearhouse.com",
            "link": "https://gifts.menswearhouse.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "6.26M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 0,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 62,
            "style": "ctr"
          },
          {
            "v": "Allbirds",
            "style": "td"
          },
          {
            "v": "www.allbirds.com",
            "link": "https://www.allbirds.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "6.25M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 5,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 3616,
            "style": "num"
          },
          {
            "v": "500.00",
            "style": "td"
          },
          {
            "v": "328",
            "style": "ctr"
          },
          {
            "v": "2026-04-14",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 63,
            "style": "ctr"
          },
          {
            "v": "Outerknown",
            "style": "td"
          },
          {
            "v": "www.outerknown.com",
            "link": "https://www.outerknown.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "6.16M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 2,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 64,
            "style": "ctr"
          },
          {
            "v": "Sihoooffice",
            "style": "td"
          },
          {
            "v": "sihoooffice.com",
            "link": "https://sihoooffice.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "office desk",
            "style": "tbd"
          },
          {
            "v": "416.17K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 150,
            "style": "num"
          },
          {
            "v": "649.99",
            "style": "td"
          },
          {
            "v": "18",
            "style": "ctr"
          },
          {
            "v": "2026-10-14",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 65,
            "style": "ctr"
          },
          {
            "v": "Sennheiser-hearing",
            "style": "td"
          },
          {
            "v": "mx.sennheiser-hearing.com",
            "link": "https://mx.sennheiser-hearing.com",
            "style": "link"
          },
          {
            "v": "Mexico",
            "style": "ctr"
          },
          {
            "v": "墨西哥",
            "style": "td"
          },
          {
            "v": "Consumer Electronics",
            "style": "tbd"
          },
          {
            "v": "694.95K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 133,
            "style": "num"
          },
          {
            "v": "53299.00",
            "style": "td"
          },
          {
            "v": "80",
            "style": "ctr"
          },
          {
            "v": "2026-08-14",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 66,
            "style": "ctr"
          },
          {
            "v": "Drsquatch",
            "style": "td"
          },
          {
            "v": "drsquatch.com",
            "link": "https://drsquatch.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Beauty & Health",
            "style": "tbd"
          },
          {
            "v": "-",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 0,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": 232,
            "style": "num"
          },
          {
            "v": "281.00",
            "style": "td"
          },
          {
            "v": "204",
            "style": "ctr"
          },
          {
            "v": "2026-11-23",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 67,
            "style": "ctr"
          },
          {
            "v": "Deodap",
            "style": "td"
          },
          {
            "v": "deodap.in",
            "link": "https://deodap.in",
            "style": "link"
          },
          {
            "v": "India",
            "style": "ctr"
          },
          {
            "v": "印度",
            "style": "td"
          },
          {
            "v": "Clothing Accessories",
            "style": "tbd"
          },
          {
            "v": "2.97M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 3,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 1000,
            "style": "num"
          },
          {
            "v": "1795.00",
            "style": "td"
          },
          {
            "v": "1000",
            "style": "ctr"
          },
          {
            "v": "2026-12-23",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 68,
            "style": "ctr"
          },
          {
            "v": "Giftshop Ed Ac",
            "style": "td"
          },
          {
            "v": "giftshop.ed.ac.uk",
            "link": "https://giftshop.ed.ac.uk",
            "style": "link"
          },
          {
            "v": "United Kingdom",
            "style": "ctr"
          },
          {
            "v": "英国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "5.84M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 2,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 2386,
            "style": "num"
          },
          {
            "v": "1925.00",
            "style": "td"
          },
          {
            "v": "356",
            "style": "ctr"
          },
          {
            "v": "2026-12-08",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 69,
            "style": "ctr"
          },
          {
            "v": "Insiderstore",
            "style": "td"
          },
          {
            "v": "www.insiderstore.com.br",
            "link": "https://www.insiderstore.com.br",
            "style": "link"
          },
          {
            "v": "Brazil",
            "style": "ctr"
          },
          {
            "v": "巴西",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "1.53M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 10550,
            "style": "num"
          },
          {
            "v": "1570.31",
            "style": "td"
          },
          {
            "v": "727",
            "style": "ctr"
          },
          {
            "v": "2026-12-15",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 70,
            "style": "ctr"
          },
          {
            "v": "Babyboofashion",
            "style": "td"
          },
          {
            "v": "babyboofashion.com",
            "link": "https://babyboofashion.com",
            "style": "link"
          },
          {
            "v": "Australia",
            "style": "ctr"
          },
          {
            "v": "澳大利亚",
            "style": "td"
          },
          {
            "v": "Bodysuit",
            "style": "tbd"
          },
          {
            "v": "5.44M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 5732,
            "style": "num"
          },
          {
            "v": "499.95",
            "style": "td"
          },
          {
            "v": "1000",
            "style": "ctr"
          },
          {
            "v": "2026-09-18",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 71,
            "style": "ctr"
          },
          {
            "v": "Fangamer",
            "style": "td"
          },
          {
            "v": "www.fangamer.com",
            "link": "https://www.fangamer.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Bags",
            "style": "tbd"
          },
          {
            "v": "2.80M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 3570,
            "style": "num"
          },
          {
            "v": "139.00",
            "style": "td"
          },
          {
            "v": "1000",
            "style": "ctr"
          },
          {
            "v": "2026-12-01",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 72,
            "style": "ctr"
          },
          {
            "v": "Vitalydesign",
            "style": "td"
          },
          {
            "v": "www.vitalydesign.com",
            "link": "https://www.vitalydesign.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "5.55M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 3,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 1334,
            "style": "num"
          },
          {
            "v": "500.00",
            "style": "td"
          },
          {
            "v": "215",
            "style": "ctr"
          },
          {
            "v": "2026-11-03",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 73,
            "style": "ctr"
          },
          {
            "v": "Luxecrafters",
            "style": "td"
          },
          {
            "v": "luxecrafters.com",
            "link": "https://luxecrafters.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "All Products, Health amp; Beauty, Sports amp; Fitness",
            "style": "tbd"
          },
          {
            "v": "0",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 0,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": 36,
            "style": "num"
          },
          {
            "v": "99.95",
            "style": "td"
          },
          {
            "v": "31",
            "style": "ctr"
          },
          {
            "v": "2026-06-17",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 74,
            "style": "ctr"
          },
          {
            "v": "Uspoloassn",
            "style": "td"
          },
          {
            "v": "uspoloassn.com",
            "link": "https://uspoloassn.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "2.11M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 8171,
            "style": "num"
          },
          {
            "v": "44.99",
            "style": "td"
          },
          {
            "v": "1000",
            "style": "ctr"
          },
          {
            "v": "2026-12-07",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 75,
            "style": "ctr"
          },
          {
            "v": "Omniluxled",
            "style": "td"
          },
          {
            "v": "omniluxled.com",
            "link": "https://omniluxled.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Beauty & Health",
            "style": "tbd"
          },
          {
            "v": "597.64K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 3,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 321,
            "style": "num"
          },
          {
            "v": "49999.00",
            "style": "td"
          },
          {
            "v": "48",
            "style": "ctr"
          },
          {
            "v": "2026-11-20",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 76,
            "style": "ctr"
          },
          {
            "v": "Culturekings",
            "style": "td"
          },
          {
            "v": "www.culturekings.com.au",
            "link": "https://www.culturekings.com.au",
            "style": "link"
          },
          {
            "v": "Australia",
            "style": "ctr"
          },
          {
            "v": "澳大利亚",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "1.95M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 5,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 4208,
            "style": "num"
          },
          {
            "v": "679.99",
            "style": "td"
          },
          {
            "v": "1000",
            "style": "ctr"
          },
          {
            "v": "2026-12-21",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 77,
            "style": "ctr"
          },
          {
            "v": "House Omaze",
            "style": "td"
          },
          {
            "v": "house.omaze.co.uk",
            "link": "https://house.omaze.co.uk",
            "style": "link"
          },
          {
            "v": "United Kingdom",
            "style": "ctr"
          },
          {
            "v": "英国",
            "style": "td"
          },
          {
            "v": "Campaign",
            "style": "tbd"
          },
          {
            "v": "148",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 414,
            "style": "num"
          },
          {
            "v": "600.00",
            "style": "td"
          },
          {
            "v": "62",
            "style": "ctr"
          },
          {
            "v": "2026-12-20",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 78,
            "style": "ctr"
          },
          {
            "v": "Missouriquiltco",
            "style": "td"
          },
          {
            "v": "www.missouriquiltco.com",
            "link": "https://www.missouriquiltco.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "1.93M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 1006,
            "style": "num"
          },
          {
            "v": "2599.99",
            "style": "td"
          },
          {
            "v": "1000",
            "style": "ctr"
          },
          {
            "v": "2026-12-22",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 79,
            "style": "ctr"
          },
          {
            "v": "Patagonia",
            "style": "td"
          },
          {
            "v": "ec.patagonia.com",
            "link": "https://ec.patagonia.com",
            "style": "link"
          },
          {
            "v": "Ecuador",
            "style": "ctr"
          },
          {
            "v": "厄瓜多尔",
            "style": "td"
          },
          {
            "v": "Books",
            "style": "tbd"
          },
          {
            "v": "4.97M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 2,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 80,
            "style": "ctr"
          },
          {
            "v": "Motherjones",
            "style": "td"
          },
          {
            "v": "store.motherjones.com",
            "link": "https://store.motherjones.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "2.46M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 2,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 81,
            "style": "ctr"
          },
          {
            "v": "Yarnspirations",
            "style": "td"
          },
          {
            "v": "www.yarnspirations.com",
            "link": "https://www.yarnspirations.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Latch Hook",
            "style": "tbd"
          },
          {
            "v": "2.46M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 5,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 2702,
            "style": "num"
          },
          {
            "v": "119.99",
            "style": "td"
          },
          {
            "v": "1000",
            "style": "ctr"
          },
          {
            "v": "2026-12-22",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 82,
            "style": "ctr"
          },
          {
            "v": "Onepeloton",
            "style": "td"
          },
          {
            "v": "boutique.onepeloton.com",
            "link": "https://boutique.onepeloton.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Hats",
            "style": "tbd"
          },
          {
            "v": "4.81M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 2,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 9184,
            "style": "num"
          },
          {
            "v": "1099.00",
            "style": "td"
          },
          {
            "v": "672",
            "style": "ctr"
          },
          {
            "v": "2026-11-02",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 83,
            "style": "ctr"
          },
          {
            "v": "Hitosara",
            "style": "td"
          },
          {
            "v": "ec.hitosara.com",
            "link": "https://ec.hitosara.com",
            "style": "link"
          },
          {
            "v": "Japan",
            "style": "ctr"
          },
          {
            "v": "日本",
            "style": "td"
          },
          {
            "v": "-",
            "style": "tbd"
          },
          {
            "v": "4.75M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 0,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 84,
            "style": "ctr"
          },
          {
            "v": "Thehouseofrare",
            "style": "td"
          },
          {
            "v": "thehouseofrare.com",
            "link": "https://thehouseofrare.com",
            "style": "link"
          },
          {
            "v": "India",
            "style": "ctr"
          },
          {
            "v": "印度",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "1.58M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 3,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 85,
            "style": "ctr"
          },
          {
            "v": "Bcit",
            "style": "td"
          },
          {
            "v": "inventory.bcit.ca",
            "link": "https://inventory.bcit.ca",
            "style": "link"
          },
          {
            "v": "Canada",
            "style": "ctr"
          },
          {
            "v": "加拿大",
            "style": "td"
          },
          {
            "v": "Office & School Supplies",
            "style": "tbd"
          },
          {
            "v": "2.28M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 342,
            "style": "num"
          },
          {
            "v": "1099.95",
            "style": "td"
          },
          {
            "v": "142",
            "style": "ctr"
          },
          {
            "v": "2026-09-01",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 86,
            "style": "ctr"
          },
          {
            "v": "Heydude",
            "style": "td"
          },
          {
            "v": "www.heydude.com",
            "link": "https://www.heydude.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "903.59K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 5,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 87,
            "style": "ctr"
          },
          {
            "v": "Taylorswift",
            "style": "td"
          },
          {
            "v": "store.taylorswift.com",
            "link": "https://store.taylorswift.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "4.53M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 0,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": 1635,
            "style": "num"
          },
          {
            "v": "399.00",
            "style": "td"
          },
          {
            "v": "293",
            "style": "ctr"
          },
          {
            "v": "2026-11-24",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 88,
            "style": "ctr"
          },
          {
            "v": "Dotcards",
            "style": "td"
          },
          {
            "v": "dotcards.net",
            "link": "https://dotcards.net",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Home Improvement",
            "style": "tbd"
          },
          {
            "v": "142.46K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 3,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 202,
            "style": "num"
          },
          {
            "v": "1000.00",
            "style": "td"
          },
          {
            "v": "20",
            "style": "ctr"
          },
          {
            "v": "2026-10-28",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 89,
            "style": "ctr"
          },
          {
            "v": "Princesspolly",
            "style": "td"
          },
          {
            "v": "us.princesspolly.com",
            "link": "https://us.princesspolly.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "24",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 5,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 6098,
            "style": "num"
          },
          {
            "v": "139.00",
            "style": "td"
          },
          {
            "v": "1000",
            "style": "ctr"
          },
          {
            "v": "2026-10-22",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 90,
            "style": "ctr"
          },
          {
            "v": "82e",
            "style": "td"
          },
          {
            "v": "82e.com",
            "link": "https://82e.com",
            "style": "link"
          },
          {
            "v": "India",
            "style": "ctr"
          },
          {
            "v": "印度",
            "style": "td"
          },
          {
            "v": "Test_Hydrate",
            "style": "tbd"
          },
          {
            "v": "222.15K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 3,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 24,
            "style": "num"
          },
          {
            "v": "2900.00",
            "style": "td"
          },
          {
            "v": "15",
            "style": "ctr"
          },
          {
            "v": "2024-12-17",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 91,
            "style": "ctr"
          },
          {
            "v": "Iot-store",
            "style": "td"
          },
          {
            "v": "iot-store.com.au",
            "link": "https://iot-store.com.au",
            "style": "link"
          },
          {
            "v": "Australia",
            "style": "ctr"
          },
          {
            "v": "澳大利亚",
            "style": "td"
          },
          {
            "v": "Consumer Electronics",
            "style": "tbd"
          },
          {
            "v": "18.48K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 2,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 1741,
            "style": "num"
          },
          {
            "v": "30990.00",
            "style": "td"
          },
          {
            "v": "1000",
            "style": "ctr"
          },
          {
            "v": "2026-12-13",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 92,
            "style": "ctr"
          },
          {
            "v": "Stanley1913",
            "style": "td"
          },
          {
            "v": "www.stanley1913.com",
            "link": "https://www.stanley1913.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Mother & Kids",
            "style": "tbd"
          },
          {
            "v": "3.84M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 3,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 2642,
            "style": "num"
          },
          {
            "v": "650.00",
            "style": "td"
          },
          {
            "v": "385",
            "style": "ctr"
          },
          {
            "v": "2026-11-24",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 93,
            "style": "ctr"
          },
          {
            "v": "Hasbropulse",
            "style": "td"
          },
          {
            "v": "hasbropulse.com",
            "link": "https://hasbropulse.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Toys & game",
            "style": "tbd"
          },
          {
            "v": "12.88K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 0,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 94,
            "style": "ctr"
          },
          {
            "v": "Worlddancenewyork",
            "style": "td"
          },
          {
            "v": "worlddancenewyork.com",
            "link": "https://worlddancenewyork.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Novelty & Special Use",
            "style": "tbd"
          },
          {
            "v": "8.33K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": 372,
            "style": "num"
          },
          {
            "v": "50.00",
            "style": "td"
          },
          {
            "v": "237",
            "style": "ctr"
          },
          {
            "v": "2025-11-20",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 95,
            "style": "ctr"
          },
          {
            "v": "Sapphireonline",
            "style": "td"
          },
          {
            "v": "sapphireonline.pk",
            "link": "https://sapphireonline.pk",
            "style": "link"
          },
          {
            "v": "Pakistan",
            "style": "ctr"
          },
          {
            "v": "巴基斯坦",
            "style": "td"
          },
          {
            "v": "Men's Coat",
            "style": "tbd"
          },
          {
            "v": "2.13M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 3,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 96,
            "style": "ctr"
          },
          {
            "v": "Feelunique",
            "style": "td"
          },
          {
            "v": "mena.feelunique.com",
            "link": "https://mena.feelunique.com",
            "style": "link"
          },
          {
            "v": "United Arab Emirates",
            "style": "ctr"
          },
          {
            "v": "阿联酋",
            "style": "td"
          },
          {
            "v": "Beauty & Health",
            "style": "tbd"
          },
          {
            "v": "4.26M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 5,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 97,
            "style": "ctr"
          },
          {
            "v": "Minacolor",
            "style": "td"
          },
          {
            "v": "minacolor.com",
            "link": "https://minacolor.com",
            "style": "link"
          },
          {
            "v": "Japan",
            "style": "ctr"
          },
          {
            "v": "日本",
            "style": "td"
          },
          {
            "v": "Beauty & Health",
            "style": "tbd"
          },
          {
            "v": "2.10M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 3,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 98,
            "style": "ctr"
          },
          {
            "v": "Isawitfirst",
            "style": "td"
          },
          {
            "v": "www.isawitfirst.com",
            "link": "https://www.isawitfirst.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "382.95K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 99,
            "style": "ctr"
          },
          {
            "v": "Amazfit",
            "style": "td"
          },
          {
            "v": "www.amazfit.com",
            "link": "https://www.amazfit.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Lifestylehealth",
            "style": "tbd"
          },
          {
            "v": "2.18M",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 4,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ],
        [
          {
            "v": 100,
            "style": "ctr"
          },
          {
            "v": "Dogsavant",
            "style": "td"
          },
          {
            "v": "dogsavant.com",
            "link": "https://dogsavant.com",
            "style": "link"
          },
          {
            "v": "United States",
            "style": "ctr"
          },
          {
            "v": "美国",
            "style": "td"
          },
          {
            "v": "Clothing, Shoes & Jewelry",
            "style": "tbd"
          },
          {
            "v": "6.09K",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 3,
            "style": "num"
          },
          {
            "v": null,
            "style": "num"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "ctr"
          },
          {
            "v": "",
            "style": "ctr"
          }
        ]
      ],
      "styles": {
        "th": {
          "bold": true,
          "fill": "#4472C4",
          "color": "#FFFFFF",
          "align": "center",
          "valign": "center",
          "wrap": true,
          "border": {
            "bottom": "thin"
          }
        },
        "title": {
          "bold": true,
          "size": 14,
          "color": "#2F5597"
        },
        "sub": {
          "bold": true,
          "size": 12,
          "color": "#2F5597"
        },
        "td": {
          "valign": "top",
          "wrap": true
        },
        "ctr": {
          "align": "center",
          "valign": "top",
          "wrap": true
        },
        "num": {
          "format": "#,##0",
          "align": "right",
          "valign": "top"
        },
        "price": {
          "format": "$#,##0.00",
          "align": "right",
          "valign": "top"
        },
        "calc": {
          "format": "#,##0",
          "align": "right",
          "valign": "top",
          "fill": "#F2F2F2"
        },
        "link": {
          "color": "#0563C1",
          "underline": true,
          "wrap": true,
          "valign": "top"
        },
        "tbd": {
          "color": "#9C6500",
          "fill": "#FFF2CC",
          "align": "center",
          "valign": "top"
        },
        "note": {
          "wrap": true,
          "valign": "top"
        },
        "sumRow": {
          "bold": true,
          "fill": "#D9E2F3",
          "border": {
            "top": "thin"
          }
        },
        "pass": {
          "fill": "#E2EFDA",
          "color": "#375623",
          "valign": "top",
          "wrap": true
        },
        "fail": {
          "fill": "#FCE4D6",
          "color": "#833C0C",
          "valign": "top",
          "wrap": true
        }
      },
      "freeze": {
        "rows": 1,
        "cols": 2
      },
      "filter": "A1:N101",
      "columns": {
        "A": 10,
        "B": 28,
        "C": 34,
        "D": 18,
        "E": 30,
        "F": 16,
        "G": 18,
        "H": 10,
        "I": 20,
        "J": 10,
        "K": 14,
        "L": 18,
        "M": 28,
        "N": 14
      }
    },
    {
      "name": "D4-全球≤10SKU主榜",
      "rows": [
        [
          {
            "v": "排名",
            "style": "th"
          },
          {
            "v": "域名",
            "style": "th"
          },
          {
            "v": "国家/地区",
            "style": "th"
          },
          {
            "v": "网站创建时间",
            "style": "th"
          },
          {
            "v": "客单价",
            "style": "th"
          },
          {
            "v": "SKU 数量",
            "style": "th"
          },
          {
            "v": "预估流量",
            "style": "th"
          },
          {
            "v": "流量月份与来源/证据",
            "style": "th"
          },
          {
            "v": "店铺/品牌",
            "style": "th"
          },
          {
            "v": "主营类目",
            "style": "th"
          },
          {
            "v": "店铺来源渠道",
            "style": "th"
          },
          {
            "v": "建站平台",
            "style": "th"
          },
          {
            "v": "变体数",
            "style": "th"
          },
          {
            "v": "价格下限",
            "style": "th"
          },
          {
            "v": "价格上限",
            "style": "th"
          },
          {
            "v": "客单价口径",
            "style": "th"
          },
          {
            "v": "在投 Meta 广告",
            "style": "th"
          },
          {
            "v": "近2年窗口判定",
            "style": "th"
          },
          {
            "v": "独立站销售情况",
            "style": "th"
          },
          {
            "v": "销售体量估算",
            "style": "th"
          },
          {
            "v": "置信度",
            "style": "th"
          },
          {
            "v": "可入局判定",
            "style": "th"
          },
          {
            "v": "入局方向",
            "style": "th"
          },
          {
            "v": "成长可能性",
            "style": "th"
          },
          {
            "v": "备注/待补",
            "style": "th"
          },
          {
            "v": "产品链接",
            "style": "th"
          },
          {
            "v": "月销代理下限USD",
            "style": "th"
          },
          {
            "v": "月销代理上限USD",
            "style": "th"
          }
        ],
        [
          {
            "v": 1,
            "style": "ctr"
          },
          {
            "v": "metabolae.com",
            "style": "td"
          },
          {
            "v": "美国",
            "style": "ctr"
          },
          {
            "v": "2026-03（ALS）/ 2026-03-14（最早商品）",
            "style": "td"
          },
          {
            "v": 76.73,
            "style": "price"
          },
          {
            "v": 7,
            "style": "ctr"
          },
          {
            "v": 3005000,
            "style": "num"
          },
          {
            "v": "约301万（SimilarWeb 2026-10，+44%）",
            "style": "ctr"
          },
          {
            "v": "Metabolae",
            "style": "td"
          },
          {
            "v": "膳食补充剂/锡兰肉桂+MCT",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy 公开店铺目录 + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify（u8rur3-0x.myshopify.com）",
            "style": "ctr"
          },
          {
            "v": 17,
            "style": "ctr"
          },
          {
            "v": 3.95,
            "style": "price"
          },
          {
            "v": 128.56,
            "style": "price"
          },
          {
            "v": "非真实AOV；products.json 变体均价估算（USD，中低置信）",
            "style": "ctr"
          },
          {
            "v": "16,272 条在投 Meta 广告",
            "style": "ctr"
          },
          {
            "v": "是（2026-03）",
            "style": "ctr"
          },
          {
            "v": "自营 DTC 为主；Amazon 已出现多个同名贴牌跟卖",
            "style": "td"
          },
          {
            "v": "高流量高投放：3.0M 月访问 + 16,272 广告；Amazon 同名 listing 4.4~4.5★/82~317 评论",
            "style": "td"
          },
          {
            "v": "中（流量与SKU实测；营收与转化率未公开）",
            "style": "ctr"
          },
          {
            "v": "不通过（同质化/合规）",
            "style": "fail"
          },
          {
            "v": "不做同名肉桂跟卖；可借鉴「7 SKU + 单成分故事 + 广告素材快换」结构，但需第三方检测与剂量透明",
            "style": "td"
          },
          {
            "v": "低（新入局）/中（结构参考）",
            "style": "ctr"
          },
          {
            "v": "3星评论质疑「标签提取物含量与实物不符」；补充剂功效宣称与 FDA 合规待核；月销代理仅作横向比较",
            "style": "tbd"
          },
          {
            "v": "https://metabolae.com/products/ceylon-cinnamon-7200mg-equivalent-with-mct-oil",
            "link": "https://metabolae.com/products/ceylon-cinnamon-7200mg-equivalent-with-mct-oil",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G2),ISNUMBER(E2)),ROUND(G2*0.012*E2*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G2),ISNUMBER(E2)),ROUND(G2*0.012*E2*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 2,
            "style": "ctr"
          },
          {
            "v": "spnutrition-us.com",
            "style": "td"
          },
          {
            "v": "美国",
            "style": "ctr"
          },
          {
            "v": "2025-05（ALS）/ 2025-05-15（最早商品）",
            "style": "td"
          },
          {
            "v": 66.56,
            "style": "price"
          },
          {
            "v": 7,
            "style": "ctr"
          },
          {
            "v": 1200000,
            "style": "num"
          },
          {
            "v": "约120万（SimilarWeb 2026-10，+23%）",
            "style": "ctr"
          },
          {
            "v": "SPNutrition",
            "style": "td"
          },
          {
            "v": "膳食补充剂/镁+睡眠套装",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy 公开店铺目录 + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify",
            "style": "ctr"
          },
          {
            "v": 13,
            "style": "ctr"
          },
          {
            "v": 24.95,
            "style": "price"
          },
          {
            "v": 119.95,
            "style": "price"
          },
          {
            "v": "非真实AOV；products.json 变体均价估算（USD，中低置信）",
            "style": "ctr"
          },
          {
            "v": "4,888 条在投 Meta 广告",
            "style": "ctr"
          },
          {
            "v": "是（2025-05）",
            "style": "ctr"
          },
          {
            "v": "自营 DTC 为主；第三方独立站与 Amazon 供给待核",
            "style": "tbd"
          },
          {
            "v": "高流量中高投放：1.2M 月访问 + 4,888 广告；真实销量/营收未公开",
            "style": "td"
          },
          {
            "v": "中（流量与SKU实测；销量未公开）",
            "style": "ctr"
          },
          {
            "v": "未知→待补证",
            "style": "pass"
          },
          {
            "v": "可研究「睡眠组合装 + 订阅复购」结构；须先补第三方检测、剂量透明与广告素材寿命",
            "style": "td"
          },
          {
            "v": "中（取决于复购与合规）",
            "style": "ctr"
          },
          {
            "v": "站名含 -us，仍按美国 DTC 归类；权威第三方销量与评论数待补",
            "style": "tbd"
          },
          {
            "v": "https://spnutrition-us.com",
            "link": "https://spnutrition-us.com",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G3),ISNUMBER(E3)),ROUND(G3*0.012*E3*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G3),ISNUMBER(E3)),ROUND(G3*0.012*E3*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 3,
            "style": "ctr"
          },
          {
            "v": "nydcrv-yr.myshopify.com",
            "style": "td"
          },
          {
            "v": "美国（售日本品牌）",
            "style": "ctr"
          },
          {
            "v": "2026-08（ALS）/ 2026-07-01（最早商品）",
            "style": "td"
          },
          {
            "v": 17.06,
            "style": "price"
          },
          {
            "v": 8,
            "style": "ctr"
          },
          {
            "v": 103095,
            "style": "num"
          },
          {
            "v": "103,095（SimilarWeb 2026-11，+68%，美国访客100%）",
            "style": "ctr"
          },
          {
            "v": "nydcrv-yr（ma:nyo 等韩/日品牌分销）",
            "style": "td"
          },
          {
            "v": "美妆护肤/低价分销",
            "style": "td"
          },
          {
            "v": "搜索 .myshopify.com + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify（.myshopify.com 未绑主域）",
            "style": "ctr"
          },
          {
            "v": 8,
            "style": "ctr"
          },
          {
            "v": 8,
            "style": "price"
          },
          {
            "v": 34,
            "style": "price"
          },
          {
            "v": "非真实AOV；products.json 变体均价估算（USD，中低置信）",
            "style": "ctr"
          },
          {
            "v": "59 条在投 Meta 广告",
            "style": "ctr"
          },
          {
            "v": "是（2026-07）",
            "style": "ctr"
          },
          {
            "v": "第三方低价分销成熟品牌（ma:nyo 等），非自有品牌",
            "style": "td"
          },
          {
            "v": "10.3万月访问、+68% 增长，但低客单 $17.06、品牌授权与真伪风险高",
            "style": "td"
          },
          {
            "v": "中（流量与SKU实测；授权与营收未公开）",
            "style": "ctr"
          },
          {
            "v": "不通过（品牌授权/真伪）",
            "style": "fail"
          },
          {
            "v": "避开成熟品牌无授权低价分销；可借鉴「单类目 8 SKU + 快速上新」运营节奏做自有品牌",
            "style": "td"
          },
          {
            "v": "低（新入局）",
            "style": "ctr"
          },
          {
            "v": "品牌授权链路待核；.myshopify.com 裸域通常代表测试或短期投放站",
            "style": "tbd"
          },
          {
            "v": "https://nydcrv-yr.myshopify.com",
            "link": "https://nydcrv-yr.myshopify.com",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G4),ISNUMBER(E4)),ROUND(G4*0.012*E4*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G4),ISNUMBER(E4)),ROUND(G4*0.012*E4*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 4,
            "style": "ctr"
          },
          {
            "v": "aqualo.store",
            "style": "td"
          },
          {
            "v": "阿根廷（西语）",
            "style": "ctr"
          },
          {
            "v": "2025-01（ALS）/ 2026-02-18（最早商品）",
            "style": "td"
          },
          {
            "v": "待补（ARS；均值 51,653.64）",
            "style": "tbd"
          },
          {
            "v": 9,
            "style": "ctr"
          },
          {
            "v": 101045,
            "style": "num"
          },
          {
            "v": "101,045（SimilarWeb 2026-10，+52%）；ALS 估月销约 US$51.5K",
            "style": "ctr"
          },
          {
            "v": "AQUALO",
            "style": "td"
          },
          {
            "v": "防脱洗发/功效护发",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy 公开店铺目录 + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify（ARS 计价）",
            "style": "ctr"
          },
          {
            "v": 11,
            "style": "ctr"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "非真实AOV；原币 ARS，products.json 变体均值 51,653.64 ARS，未核实汇率不折算 USD",
            "style": "ctr"
          },
          {
            "v": "124 条在投 Meta 广告",
            "style": "ctr"
          },
          {
            "v": "是（首批商品 2026-02）",
            "style": "ctr"
          },
          {
            "v": "自营西语 DTC；Amazon 与第三方独立站供给待核",
            "style": "tbd"
          },
          {
            "v": "10.1万月访问、+52%，ALS 估月销约 US$51.5K（第三方估算）",
            "style": "td"
          },
          {
            "v": "中低（流量实测；营收为第三方估算）",
            "style": "ctr"
          },
          {
            "v": "不通过（区域市场/功效宣称）",
            "style": "fail"
          },
          {
            "v": "不做防脱功效话术；若看西语市场，须先解决当地监管、支付与物流后再谈选品",
            "style": "td"
          },
          {
            "v": "低（新入局/跨区门槛）",
            "style": "ctr"
          },
          {
            "v": "上一轮按「异常报价」误判，本轮经 homepage og:price:currency 核实为 ARS，51,653.64 ARS 属正常价带，改列主榜",
            "style": "td"
          },
          {
            "v": "https://aqualo.store",
            "link": "https://aqualo.store",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G5),ISNUMBER(E5)),ROUND(G5*0.012*E5*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G5),ISNUMBER(E5)),ROUND(G5*0.012*E5*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 5,
            "style": "ctr"
          },
          {
            "v": "origindrops.com",
            "style": "td"
          },
          {
            "v": "美国",
            "style": "ctr"
          },
          {
            "v": "2025-12（ALS）/ 2025-12-21（最早商品）",
            "style": "td"
          },
          {
            "v": 51.1,
            "style": "price"
          },
          {
            "v": 10,
            "style": "ctr"
          },
          {
            "v": 26329,
            "style": "num"
          },
          {
            "v": "26,329（SimilarWeb 2026-10，-52%，美国92%/加拿大4%/澳洲4%）",
            "style": "ctr"
          },
          {
            "v": "Origin Drops",
            "style": "td"
          },
          {
            "v": "草本滴剂/毛蕊花（西语+英语）",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy 公开店铺目录 + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify（USD）",
            "style": "ctr"
          },
          {
            "v": 10,
            "style": "ctr"
          },
          {
            "v": 24.95,
            "style": "price"
          },
          {
            "v": 89.95,
            "style": "price"
          },
          {
            "v": "非真实AOV；products.json 变体均价估算（USD，中低置信）",
            "style": "ctr"
          },
          {
            "v": "170 条在投 Meta 广告",
            "style": "ctr"
          },
          {
            "v": "是（2025-12）",
            "style": "ctr"
          },
          {
            "v": "自营 DTC；Amazon 同名与合规标签待核",
            "style": "tbd"
          },
          {
            "v": "2.6万月访问但环比 -52%，170 条广告仍在投，属投放驱动下滑样本",
            "style": "td"
          },
          {
            "v": "中低（流量实测；销量未公开）",
            "style": "ctr"
          },
          {
            "v": "未知→待补证",
            "style": "pass"
          },
          {
            "v": "仅作「10 SKU 草本滴剂 + 双语页面」反面参照；需补复购、评论与合规证据",
            "style": "td"
          },
          {
            "v": "低（流量下行）",
            "style": "ctr"
          },
          {
            "v": "草本功效宣称需核 FDA/膳食补充剂标签合规",
            "style": "td"
          },
          {
            "v": "https://origindrops.com",
            "link": "https://origindrops.com",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G6),ISNUMBER(E6)),ROUND(G6*0.012*E6*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G6),ISNUMBER(E6)),ROUND(G6*0.012*E6*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 6,
            "style": "ctr"
          },
          {
            "v": "voltrax.store",
            "style": "td"
          },
          {
            "v": "巴基斯坦（PKR）",
            "style": "ctr"
          },
          {
            "v": "2025-06（ALS）/ 2026-09-01（最早商品）",
            "style": "td"
          },
          {
            "v": "待补（PKR；均值 3,782.33）",
            "style": "tbd"
          },
          {
            "v": 1,
            "style": "ctr"
          },
          {
            "v": 22353,
            "style": "num"
          },
          {
            "v": "22,353（SimilarWeb 2026-10，+538%）；ALS 估月销约 US$9.7K",
            "style": "ctr"
          },
          {
            "v": "VOLTRAX",
            "style": "td"
          },
          {
            "v": "迷你 UPS/WiFi 备电（1 SKU）",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy 公开店铺目录 + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify（PKR 计价）",
            "style": "ctr"
          },
          {
            "v": 6,
            "style": "ctr"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "非真实AOV；原币 PKR，products.json 变体均值 3,782.33 PKR，未核实汇率不折算 USD",
            "style": "ctr"
          },
          {
            "v": "9 条在投 Meta 广告",
            "style": "ctr"
          },
          {
            "v": "是（首批商品 2026-09）",
            "style": "ctr"
          },
          {
            "v": "自营单品站；第三方独立站供给待核",
            "style": "tbd"
          },
          {
            "v": "2.2万月访问、+538% 低基数；ALS 估月销约 US$9.7K（第三方估算）",
            "style": "td"
          },
          {
            "v": "中低（流量实测；营收为第三方估算）",
            "style": "ctr"
          },
          {
            "v": "通过（条件性）",
            "style": "pass"
          },
          {
            "v": "最有产品切口：Amazon 同类 SKE/TalentCell 差评集中在「5.5×2.1 vs 2.5 接口不兼容」「USB-C 带不动」「无说明书」；用 1~3 SKU 做「全接头随箱+明确兼容清单+多语言说明书」，先卖兼容线束/配件验证，再评估带电认证与空运成本",
            "style": "td"
          },
          {
            "v": "中高（需求可迁移、差评可直改）",
            "style": "ctr"
          },
          {
            "v": "巴基斯坦负载 shedding 场景，需求迁移到北美/欧洲须验证；带电产品认证与空运成本未取得",
            "style": "td"
          },
          {
            "v": "https://voltrax.store/products/voltrax-wifi-mini-ups",
            "link": "https://voltrax.store/products/voltrax-wifi-mini-ups",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G7),ISNUMBER(E7)),ROUND(G7*0.012*E7*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G7),ISNUMBER(E7)),ROUND(G7*0.012*E7*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 7,
            "style": "ctr"
          },
          {
            "v": "caadrl.com",
            "style": "td"
          },
          {
            "v": "德语区（EUR）",
            "style": "ctr"
          },
          {
            "v": "2026-07（ALS）/ 2026-07-10（最早商品）",
            "style": "td"
          },
          {
            "v": "待补（EUR；均值 50.20）",
            "style": "tbd"
          },
          {
            "v": 9,
            "style": "ctr"
          },
          {
            "v": 12347,
            "style": "num"
          },
          {
            "v": "12,347（SimilarWeb 2026-11，-23%，ALS 曾标新加坡站待核）",
            "style": "tbd"
          },
          {
            "v": "caadrl（Natravor）",
            "style": "td"
          },
          {
            "v": "德语区皮肤护理/功效霜",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy 公开店铺目录 + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify（EUR 计价）",
            "style": "ctr"
          },
          {
            "v": 45,
            "style": "ctr"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "非真实AOV；原币 EUR，products.json 变体均值 50.20 EUR，未核实汇率不折算 USD",
            "style": "ctr"
          },
          {
            "v": "4 条在投 Meta 广告",
            "style": "ctr"
          },
          {
            "v": "是（2026-07）",
            "style": "ctr"
          },
          {
            "v": "自营 DTC；授权与第三方供给待核",
            "style": "tbd"
          },
          {
            "v": "1.2万月访问但环比 -23%，4 条广告，体量小且下滑",
            "style": "td"
          },
          {
            "v": "中低（流量实测；销量与归属市场待核）",
            "style": "tbd"
          },
          {
            "v": "不通过（功效宣称/授权）",
            "style": "fail"
          },
          {
            "v": "避开皮肤赘生物/色斑等医疗暗示类目；可借鉴德语区「多规格变体（45 变体/9 SKU）」陈列方式",
            "style": "td"
          },
          {
            "v": "低",
            "style": "ctr"
          },
          {
            "v": "上一轮把 50.20 EUR 当作 USD 记为 $50.27，本轮经 homepage og:price:currency 纠正为 EUR；站点归属市场待核",
            "style": "tbd"
          },
          {
            "v": "https://caadrl.com",
            "link": "https://caadrl.com",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G8),ISNUMBER(E8)),ROUND(G8*0.012*E8*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G8),ISNUMBER(E8)),ROUND(G8*0.012*E8*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 8,
            "style": "ctr"
          },
          {
            "v": "bahtana.com",
            "style": "td"
          },
          {
            "v": "美国（洪都拉斯原料）",
            "style": "ctr"
          },
          {
            "v": "2025-03-10（Shopify 记录）/ 2026-09-09（现售商品）",
            "style": "td"
          },
          {
            "v": 59.5,
            "style": "price"
          },
          {
            "v": 2,
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "SimilarWeb/ALS 未取得精确域名月访问，标待补；改用第一方披露销售额",
            "style": "tbd"
          },
          {
            "v": "BAHTANA",
            "style": "td"
          },
          {
            "v": "100% 纯 Batana 护发油（单品订阅）",
            "style": "td"
          },
          {
            "v": "品牌/代理商公开案例（Shopify/Google Ads 报表）+ products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify（USD）",
            "style": "ctr"
          },
          {
            "v": 2,
            "style": "ctr"
          },
          {
            "v": 42.3,
            "style": "price"
          },
          {
            "v": 84,
            "style": "price"
          },
          {
            "v": "非真实AOV；products.json 变体均值 $59.50；案例披露 2026-07~08 实际在线客单 $80~87",
            "style": "ctr"
          },
          {
            "v": "投放状态待补（案例以 SEO/GEO+EDM/SMS 为主）",
            "style": "tbd"
          },
          {
            "v": "是（2025-03-10 建店）",
            "style": "ctr"
          },
          {
            "v": "自营单品 Shopify 站；同类 batana oil 在 Amazon 与独立站已有大量竞品",
            "style": "td"
          },
          {
            "v": "第一方披露：截至 2026-09-28 累计 3,066 单、$130,749、2,486 付费客户；首单 2025-06-13；月均约 $8.7K（按15个月粗算）",
            "style": "td"
          },
          {
            "v": "高（Shopify 订单与销售报表，代理商公开逐项来源）",
            "style": "ctr"
          },
          {
            "v": "未知→待补证（结构参考强）",
            "style": "pass"
          },
          {
            "v": "最可复制的「1~2 SKU + 单成分溯源 + 检测报告(COA)页 + llms.txt/GEO + 订阅复购 + 12 条 Klaviyo 自动化」打法；切入须避开同名 batana 红海，换成有产地/检测背书的其他单成分油脂，并用 4 个问答页+9 篇文章承接 Google/ChatGPT 提问",
            "style": "td"
          },
          {
            "v": "中高（低SKU高内容复购模型已验证）",
            "style": "ctr"
          },
          {
            "v": "案例方注明「客单上升与新offer/付费广告同时发生，不归因于单一改动」；店铺创建 2025-03-10 与现售商品 2026-09-09 相差较大，属商品重建而非新店",
            "style": "td"
          },
          {
            "v": "https://bahtana.com",
            "link": "https://bahtana.com",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G9),ISNUMBER(E9)),ROUND(G9*0.012*E9*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G9),ISNUMBER(E9)),ROUND(G9*0.012*E9*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 9,
            "style": "ctr"
          },
          {
            "v": "skinnica.com",
            "style": "td"
          },
          {
            "v": "澳大利亚（AUD）",
            "style": "ctr"
          },
          {
            "v": "2026-01（案例上线）/ 2026-02-12（最早商品）",
            "style": "td"
          },
          {
            "v": "待补（AUD；均值 444.00）",
            "style": "tbd"
          },
          {
            "v": 2,
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "SimilarWeb/ALS 未取得精确域名月访问，标待补；改用第一方披露销售额",
            "style": "tbd"
          },
          {
            "v": "SKINNICA",
            "style": "td"
          },
          {
            "v": "高端家用美容仪 OMNI + 精华",
            "style": "td"
          },
          {
            "v": "品牌/代理商公开案例（Shopify/Google Ads 报表）+ products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify（AUD）",
            "style": "ctr"
          },
          {
            "v": 2,
            "style": "ctr"
          },
          {
            "v": 89,
            "style": "price"
          },
          {
            "v": 799,
            "style": "price"
          },
          {
            "v": "非真实AOV；原币 AUD，products.json 变体均值 444.00 AUD；案例披露在线客单约 $650",
            "style": "ctr"
          },
          {
            "v": "Google Ads 为唯一付费渠道（2026-03~09 花费 $67K）",
            "style": "ctr"
          },
          {
            "v": "是（2026-01）",
            "style": "ctr"
          },
          {
            "v": "自营 Shopify 站；澳洲高端美容仪竞品与 Amazon 供给待核",
            "style": "tbd"
          },
          {
            "v": "第一方披露：2026-03~09 销售额 $209K、300+ 单、约 $650/单、Google Ads $67K（约 3x 收入 ROAS）、EDM 增量 $13K；90% 为首购",
            "style": "td"
          },
          {
            "v": "高（Shopify + Google Ads 报表，代理商含逐周明细）",
            "style": "ctr"
          },
          {
            "v": "未知→待补证（高客单需算毛利）",
            "style": "pass"
          },
          {
            "v": "「单台高客单设备 + 5 项技术讲清 + 购后邮件交叉销售耗材」结构可借鉴；但 3x ROAS 是收入不是利润，须先拿 landed cost、退货率与认证成本再判",
            "style": "td"
          },
          {
            "v": "中（首购90%，复购与耗材.attach 待验证）",
            "style": "ctr"
          },
          {
            "v": "案例方持品牌股权，数据自报但附逐周表；澳大利亚市场与北美消费/认证环境不同",
            "style": "td"
          },
          {
            "v": "https://skinnica.com",
            "link": "https://skinnica.com",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G10),ISNUMBER(E10)),ROUND(G10*0.012*E10*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G10),ISNUMBER(E10)),ROUND(G10*0.012*E10*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 10,
            "style": "ctr"
          },
          {
            "v": "shwink.com.au",
            "style": "td"
          },
          {
            "v": "澳大利亚（AUD）",
            "style": "ctr"
          },
          {
            "v": "2026-08（案例上线）/ 2026-02-22（最早商品）",
            "style": "td"
          },
          {
            "v": "待补（AUD；均值 78.67）",
            "style": "tbd"
          },
          {
            "v": 1,
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "SimilarWeb/ALS 未取得月访问，标待补",
            "style": "tbd"
          },
          {
            "v": "Shwink",
            "style": "td"
          },
          {
            "v": "随身去渍喷雾（1 SKU，多包装变体）",
            "style": "td"
          },
          {
            "v": "品牌/代理商公开案例（Shopify/Google Ads 报表）+ products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify（AUD，Dawn 主题）",
            "style": "ctr"
          },
          {
            "v": 6,
            "style": "ctr"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "非真实AOV；原币 AUD，products.json 变体均值 78.67 AUD，未核实汇率不折算 USD",
            "style": "ctr"
          },
          {
            "v": "投放状态待补（案例为预上线建站）",
            "style": "tbd"
          },
          {
            "v": "是（2026-02 / 2026-08 上线）",
            "style": "ctr"
          },
          {
            "v": "自营单品站；Amazon/线下供给待核",
            "style": "tbd"
          },
          {
            "v": "预上线建站案例，未披露销量；后续已追加补充装（refill）产品",
            "style": "td"
          },
          {
            "v": "低（有建站与SKU实测，销量完全待补）",
            "style": "tbd"
          },
          {
            "v": "未知→待补证",
            "style": "pass"
          },
          {
            "v": "可借鉴「1 SKU + 单/3/5 装变体卡片 + 包装 QR 码预选规格落地」的转化设计；需补销量与复购才谈体量",
            "style": "td"
          },
          {
            "v": "未知（无销售数据）",
            "style": "ctr"
          },
          {
            "v": "案例方为建站服务商，未披露经营数据；不臆测销量",
            "style": "td"
          },
          {
            "v": "https://shwink.com.au",
            "link": "https://shwink.com.au",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G11),ISNUMBER(E11)),ROUND(G11*0.012*E11*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G11),ISNUMBER(E11)),ROUND(G11*0.012*E11*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 11,
            "style": "ctr"
          },
          {
            "v": "fybellebeauty.com",
            "style": "td"
          },
          {
            "v": "新西兰（NZD）",
            "style": "ctr"
          },
          {
            "v": "2025-04-29（最早商品）/ 2026-09-30（最新上架）",
            "style": "td"
          },
          {
            "v": "待补（NZD；均值 217.21）",
            "style": "tbd"
          },
          {
            "v": 10,
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "SimilarWeb/ALS 未取得月访问，标待补",
            "style": "tbd"
          },
          {
            "v": "Fybelle",
            "style": "td"
          },
          {
            "v": "家用 IPL 脱毛仪 + LED 颈膜等美容仪",
            "style": "td"
          },
          {
            "v": "全球单品Shopify店榜单（Omnisend/GemPages/Shopify Blog/SiteBuilderReport）+ products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify（NZD，宣称全球免邮）",
            "style": "ctr"
          },
          {
            "v": 14,
            "style": "ctr"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "非真实AOV；原币 NZD，products.json 变体均值 217.21 NZD，未核实汇率不折算 USD",
            "style": "ctr"
          },
          {
            "v": "投放状态待补",
            "style": "tbd"
          },
          {
            "v": "是（2025-04 起持续上新至 2026-09）",
            "style": "ctr"
          },
          {
            "v": "自营 DTC；同类 IPL 在 Amazon 与独立站已高度拥挤",
            "style": "td"
          },
          {
            "v": "流量、评论、销量均未取得，标待补；仅确认 10 SKU 且近 18 个月持续上新",
            "style": "tbd"
          },
          {
            "v": "低（SKU与上新节奏实测；销量待补）",
            "style": "tbd"
          },
          {
            "v": "未知→待补证",
            "style": "pass"
          },
          {
            "v": "IPL 品类红海且需 FDA/CE 与眼部安全合规；先看其「90天试用+1年保修+FDA宣称」页面信任结构，不跟同款",
            "style": "td"
          },
          {
            "v": "未知",
            "style": "ctr"
          },
          {
            "v": "GemPages/Shopify Blog 单品店案例；官网宣称 FDA approved 与 90-day trial，合规真实性待核",
            "style": "tbd"
          },
          {
            "v": "https://fybellebeauty.com",
            "link": "https://fybellebeauty.com",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G12),ISNUMBER(E12)),ROUND(G12*0.012*E12*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G12),ISNUMBER(E12)),ROUND(G12*0.012*E12*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 12,
            "style": "ctr"
          },
          {
            "v": "glowchase.shop",
            "style": "td"
          },
          {
            "v": "美国",
            "style": "ctr"
          },
          {
            "v": "2026-12（ALS）/ 2026-11-29（最早商品）",
            "style": "td"
          },
          {
            "v": 116.14,
            "style": "price"
          },
          {
            "v": 2,
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "新站未入 SimilarWeb，标待补（不写0）",
            "style": "tbd"
          },
          {
            "v": "GlowChase",
            "style": "td"
          },
          {
            "v": "投影互动游戏/亲子玩具（2 SKU）",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy 公开店铺目录 + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify（USD）",
            "style": "ctr"
          },
          {
            "v": 7,
            "style": "ctr"
          },
          {
            "v": 59,
            "style": "price"
          },
          {
            "v": 169,
            "style": "price"
          },
          {
            "v": "非真实AOV；products.json 变体均价估算（USD，中低置信）",
            "style": "ctr"
          },
          {
            "v": "10 条在投 Meta 广告（最长12天，自2026-12-05）",
            "style": "ctr"
          },
          {
            "v": "是（2026-11）",
            "style": "ctr"
          },
          {
            "v": "自营新站；Amazon 同类投影游戏供给待核",
            "style": "tbd"
          },
          {
            "v": "刚上线不足1个月，流量与销量均待补，仅 10 条初期广告",
            "style": "tbd"
          },
          {
            "v": "低（SKU与广告实测；销量待补）",
            "style": "tbd"
          },
          {
            "v": "未知→待补证",
            "style": "pass"
          },
          {
            "v": "亲子互动投影是 D1 众筹常见任务；可跟「2 SKU 起步 + 场景扩展包」结构，但需等 60~90 天评论与退货率",
            "style": "td"
          },
          {
            "v": "未知（新品测试期）",
            "style": "ctr"
          },
          {
            "v": "不因新站有广告就判为已验证需求",
            "style": "td"
          },
          {
            "v": "https://glowchase.shop",
            "link": "https://glowchase.shop",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G13),ISNUMBER(E13)),ROUND(G13*0.012*E13*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G13),ISNUMBER(E13)),ROUND(G13*0.012*E13*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 13,
            "style": "ctr"
          },
          {
            "v": "solcey.com",
            "style": "td"
          },
          {
            "v": "美国",
            "style": "ctr"
          },
          {
            "v": "2026-02（ALS）/ 2026-02-02（最早商品）",
            "style": "td"
          },
          {
            "v": 77.71,
            "style": "price"
          },
          {
            "v": 8,
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "ALS 公开档案未显示 SimilarWeb 月访问，标待补",
            "style": "tbd"
          },
          {
            "v": "Solcey",
            "style": "td"
          },
          {
            "v": "便携设备/配件组合",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy 公开店铺目录 + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify（USD）",
            "style": "ctr"
          },
          {
            "v": 8,
            "style": "ctr"
          },
          {
            "v": 29.95,
            "style": "price"
          },
          {
            "v": 149,
            "style": "price"
          },
          {
            "v": "非真实AOV；products.json 变体均价估算（USD，中低置信）",
            "style": "ctr"
          },
          {
            "v": "224 条在投 Meta 广告",
            "style": "ctr"
          },
          {
            "v": "是（2026-02）",
            "style": "ctr"
          },
          {
            "v": "自营 DTC；Amazon 与第三方独立站供给待核",
            "style": "tbd"
          },
          {
            "v": "224 条在投 Meta 广告属中高投放，但无实测流量与销量，体量待补",
            "style": "tbd"
          },
          {
            "v": "低（SKU与广告实测；销量待补）",
            "style": "tbd"
          },
          {
            "v": "未知→待补证",
            "style": "pass"
          },
          {
            "v": "需先补产品差评、退货与流量来源，再判断是否可从配件/替换件切入",
            "style": "td"
          },
          {
            "v": "未知",
            "style": "ctr"
          },
          {
            "v": "站内含 Shipping Protection 等 Bogus/附加 SKU，计入产品条目数时需注意口径",
            "style": "td"
          },
          {
            "v": "https://solcey.com",
            "link": "https://solcey.com",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G14),ISNUMBER(E14)),ROUND(G14*0.012*E14*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G14),ISNUMBER(E14)),ROUND(G14*0.012*E14*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 14,
            "style": "ctr"
          },
          {
            "v": "designrules.co",
            "style": "td"
          },
          {
            "v": "美国",
            "style": "ctr"
          },
          {
            "v": "待核（最早商品 2025-10-29）",
            "style": "tbd"
          },
          {
            "v": 174.89,
            "style": "price"
          },
          {
            "v": 9,
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "暂无 SimilarWeb 实测，标待补",
            "style": "tbd"
          },
          {
            "v": "Design Rules / Transit Trading Cards",
            "style": "td"
          },
          {
            "v": "城市地铁收藏卡/众筹衍生",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy 公开店铺目录 + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify（USD）",
            "style": "ctr"
          },
          {
            "v": 9,
            "style": "ctr"
          },
          {
            "v": 24,
            "style": "price"
          },
          {
            "v": 395,
            "style": "price"
          },
          {
            "v": "非真实AOV；products.json 变体均价估算（USD，中低置信）",
            "style": "ctr"
          },
          {
            "v": "付费投放状态待补",
            "style": "tbd"
          },
          {
            "v": "是（首批商品 2025-10）",
            "style": "ctr"
          },
          {
            "v": "自营 DTC + Kickstarter 众筹（$1,008,749）；无第三方分销证据",
            "style": "td"
          },
          {
            "v": "众筹阶段 $1,008,749；独立站日常销量与流量待补",
            "style": "tbd"
          },
          {
            "v": "中（众筹金额与SKU实测；独立站日常销量待补）",
            "style": "tbd"
          },
          {
            "v": "未知→待补证",
            "style": "pass"
          },
          {
            "v": "D1 众筹→小 SKU 官方站承接范例：用「城市扩展包 + 替换件 + 内容 SEO/GEO」吃长尾；须核 IP/城市授权与履约口碑",
            "style": "td"
          },
          {
            "v": "中（内容长尾+扩展包）",
            "style": "ctr"
          },
          {
            "v": "众筹金额来自前轮 D1/近2年稀缺池核验；站点创建日待补",
            "style": "tbd"
          },
          {
            "v": "https://designrules.co",
            "link": "https://designrules.co",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G15),ISNUMBER(E15)),ROUND(G15*0.012*E15*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G15),ISNUMBER(E15)),ROUND(G15*0.012*E15*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 15,
            "style": "ctr"
          },
          {
            "v": "pixelmug.com",
            "style": "td"
          },
          {
            "v": "澳大利亚（AUD）",
            "style": "ctr"
          },
          {
            "v": "待核（最早商品 2025-06-03）",
            "style": "tbd"
          },
          {
            "v": "待补（AUD；均值 139.20）",
            "style": "tbd"
          },
          {
            "v": 3,
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "暂无 SimilarWeb 实测，标待补",
            "style": "tbd"
          },
          {
            "v": "PixelMug",
            "style": "td"
          },
          {
            "v": "可玩像素显示杯/众筹硬件（3 SKU）",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy 公开店铺目录 + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify（AUD）",
            "style": "ctr"
          },
          {
            "v": 5,
            "style": "ctr"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "非真实AOV；原币 AUD，products.json 变体均值 139.20 AUD，未核实汇率不折算 USD",
            "style": "ctr"
          },
          {
            "v": "付费投放状态待补",
            "style": "tbd"
          },
          {
            "v": "是（首批商品 2025-06）",
            "style": "ctr"
          },
          {
            "v": "自营 DTC + Kickstarter 众筹（$296,736）；第三方独立站供给待核",
            "style": "tbd"
          },
          {
            "v": "众筹阶段 $296,736；独立站日常销量与流量待补",
            "style": "tbd"
          },
          {
            "v": "中（众筹金额与SKU实测；独立站日常销量待补）",
            "style": "tbd"
          },
          {
            "v": "未知→待补证",
            "style": "pass"
          },
          {
            "v": "D1 众筹→3 SKU 官方站承接；可做替换杯盖/充电底座/配件包提升复购，需核专利与售后故障率",
            "style": "td"
          },
          {
            "v": "中（配件复购）",
            "style": "ctr"
          },
          {
            "v": "上一轮把 139.20 AUD 当作 USD 记为 $139.20，本轮经 homepage og:price:currency 纠正为 AUD；站点创建日待补",
            "style": "tbd"
          },
          {
            "v": "https://pixelmug.com",
            "link": "https://pixelmug.com",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G16),ISNUMBER(E16)),ROUND(G16*0.012*E16*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G16),ISNUMBER(E16)),ROUND(G16*0.012*E16*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 16,
            "style": "ctr"
          },
          {
            "v": "getorvi.com",
            "style": "td"
          },
          {
            "v": "美国（待核）",
            "style": "tbd"
          },
          {
            "v": "2026-03（ALS）",
            "style": "td"
          },
          {
            "v": "待补（ALS 估 $120.42）",
            "style": "tbd"
          },
          {
            "v": "7（ALS）",
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "ALS 未显示 SimilarWeb 月访问，标待补；本轮官网直连失败",
            "style": "tbd"
          },
          {
            "v": "GetOrvi",
            "style": "td"
          },
          {
            "v": "体重管理补充剂（Weight Loss）",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy 公开店铺目录 + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify（待核）",
            "style": "tbd"
          },
          {
            "v": "待核",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "ALS 第三方快照，本轮 products.json 未取到，标待补",
            "style": "tbd"
          },
          {
            "v": "53 条 Meta 广告（含在投与历史）",
            "style": "ctr"
          },
          {
            "v": "是（2026-03，ALS）",
            "style": "ctr"
          },
          {
            "v": "自营 DTC；第三方供给待核",
            "style": "tbd"
          },
          {
            "v": "53 条 Meta 广告但无流量与销量，体量待补",
            "style": "tbd"
          },
          {
            "v": "低（本轮直连失败，沿用 ALS 快照）",
            "style": "ctr"
          },
          {
            "v": "不通过（Weight Loss 合规）",
            "style": "fail"
          },
          {
            "v": "不做体重管理功效宣称；无产品与流量实证",
            "style": "td"
          },
          {
            "v": "低",
            "style": "ctr"
          },
          {
            "v": "本轮首页/products.json 直连返回 0，数据沿用 ALS 快照并标待核，不臆补",
            "style": "tbd"
          },
          {
            "v": "https://getorvi.com",
            "link": "https://getorvi.com",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G17),ISNUMBER(E17)),ROUND(G17*0.012*E17*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G17),ISNUMBER(E17)),ROUND(G17*0.012*E17*1.3,0),\"待补\")",
            "style": "calc"
          }
        ]
      ],
      "styles": {
        "th": {
          "bold": true,
          "fill": "#4472C4",
          "color": "#FFFFFF",
          "align": "center",
          "valign": "center",
          "wrap": true,
          "border": {
            "bottom": "thin"
          }
        },
        "title": {
          "bold": true,
          "size": 14,
          "color": "#2F5597"
        },
        "sub": {
          "bold": true,
          "size": 12,
          "color": "#2F5597"
        },
        "td": {
          "valign": "top",
          "wrap": true
        },
        "ctr": {
          "align": "center",
          "valign": "top",
          "wrap": true
        },
        "num": {
          "format": "#,##0",
          "align": "right",
          "valign": "top"
        },
        "price": {
          "format": "$#,##0.00",
          "align": "right",
          "valign": "top"
        },
        "calc": {
          "format": "#,##0",
          "align": "right",
          "valign": "top",
          "fill": "#F2F2F2"
        },
        "link": {
          "color": "#0563C1",
          "underline": true,
          "wrap": true,
          "valign": "top"
        },
        "tbd": {
          "color": "#9C6500",
          "fill": "#FFF2CC",
          "align": "center",
          "valign": "top"
        },
        "note": {
          "wrap": true,
          "valign": "top"
        },
        "sumRow": {
          "bold": true,
          "fill": "#D9E2F3",
          "border": {
            "top": "thin"
          }
        },
        "pass": {
          "fill": "#E2EFDA",
          "color": "#375623",
          "valign": "top",
          "wrap": true
        },
        "fail": {
          "fill": "#FCE4D6",
          "color": "#833C0C",
          "valign": "top",
          "wrap": true
        }
      },
      "freeze": {
        "rows": 1,
        "cols": 2
      },
      "filter": "A1:AB17",
      "columns": {
        "A": 7,
        "B": 28,
        "C": 18,
        "D": 36,
        "E": 24,
        "F": 10,
        "G": 16,
        "H": 42,
        "I": 30,
        "J": 30,
        "K": 34,
        "L": 30,
        "M": 10,
        "N": 14,
        "O": 14,
        "P": 44,
        "Q": 28,
        "R": 28,
        "S": 52,
        "T": 58,
        "U": 30,
        "V": 28,
        "W": 66,
        "X": 20,
        "Y": 60,
        "Z": 46,
        "AA": 18,
        "AB": 18
      }
    },
    {
      "name": "边界对照与异常站",
      "rows": [
        [
          {
            "v": "排名",
            "style": "th"
          },
          {
            "v": "域名",
            "style": "th"
          },
          {
            "v": "国家/地区",
            "style": "th"
          },
          {
            "v": "网站创建时间",
            "style": "th"
          },
          {
            "v": "客单价",
            "style": "th"
          },
          {
            "v": "SKU 数量",
            "style": "th"
          },
          {
            "v": "预估流量",
            "style": "th"
          },
          {
            "v": "流量月份与来源/证据",
            "style": "th"
          },
          {
            "v": "店铺/品牌",
            "style": "th"
          },
          {
            "v": "主营类目",
            "style": "th"
          },
          {
            "v": "店铺来源渠道",
            "style": "th"
          },
          {
            "v": "建站平台",
            "style": "th"
          },
          {
            "v": "变体数",
            "style": "th"
          },
          {
            "v": "价格下限",
            "style": "th"
          },
          {
            "v": "价格上限",
            "style": "th"
          },
          {
            "v": "客单价口径",
            "style": "th"
          },
          {
            "v": "在投 Meta 广告",
            "style": "th"
          },
          {
            "v": "近2年窗口判定",
            "style": "th"
          },
          {
            "v": "独立站销售情况",
            "style": "th"
          },
          {
            "v": "销售体量估算",
            "style": "th"
          },
          {
            "v": "置信度",
            "style": "th"
          },
          {
            "v": "可入局判定",
            "style": "th"
          },
          {
            "v": "入局方向",
            "style": "th"
          },
          {
            "v": "成长可能性",
            "style": "th"
          },
          {
            "v": "备注/待补",
            "style": "th"
          },
          {
            "v": "产品链接",
            "style": "th"
          },
          {
            "v": "月销代理下限USD",
            "style": "th"
          },
          {
            "v": "月销代理上限USD",
            "style": "th"
          }
        ],
        [
          {
            "v": 1,
            "style": "ctr"
          },
          {
            "v": "resilia.shop",
            "style": "td"
          },
          {
            "v": "美国",
            "style": "ctr"
          },
          {
            "v": "2024-09（ALS，早于2年窗口约3个月）/ 现售商品 2026-07-03 起",
            "style": "td"
          },
          {
            "v": 77.77,
            "style": "price"
          },
          {
            "v": 3,
            "style": "ctr"
          },
          {
            "v": 25473795,
            "style": "num"
          },
          {
            "v": "约25.47M（ALS 2026-11 附近）；另 18.1M（SimilarWeb 2026-09，+83%）",
            "style": "ctr"
          },
          {
            "v": "Resilia",
            "style": "td"
          },
          {
            "v": "单成分复购补充剂（肉桂/大蒜/牛至油，3 SKU）",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy 公开店铺目录 + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify（USD）",
            "style": "ctr"
          },
          {
            "v": 9,
            "style": "ctr"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "非真实AOV；products.json 变体均价估算（USD，中低置信）",
            "style": "ctr"
          },
          {
            "v": "3,420 条在投 Meta 广告",
            "style": "ctr"
          },
          {
            "v": "否（建店早于窗口3个月，现售商品在窗口内）",
            "style": "ctr"
          },
          {
            "v": "自营 DTC + Amazon 牛至类 #1（4.2★/17K+ 评论）",
            "style": "td"
          },
          {
            "v": "3 SKU 做到 18.1M~25.5M 月访问 + 3,420 广告 + Amazon 类目 #1，是「极少SKU+复购耗材」最强结构样本",
            "style": "td"
          },
          {
            "v": "中高（流量与广告实测，Amazon 评论可核）",
            "style": "ctr"
          },
          {
            "v": "不通过（不跟同款）/ 高价值结构参照",
            "style": "fail"
          },
          {
            "v": "证明 ≤10 SKU + 复购耗材可跑出大体量；但补充剂已高度同质化，新入局必须做第三方检测公开与剂量透明，避开功效暗示",
            "style": "td"
          },
          {
            "v": "高（结构）/低（同款跟卖）",
            "style": "ctr"
          },
          {
            "v": "按「近2年创建或首批商品上架」严格规则列边界对照，不入主榜；结论中重点引用",
            "style": "td"
          },
          {
            "v": "https://resilia.shop",
            "link": "https://resilia.shop",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G2),ISNUMBER(E2)),ROUND(G2*0.012*E2*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G2),ISNUMBER(E2)),ROUND(G2*0.012*E2*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 2,
            "style": "ctr"
          },
          {
            "v": "neckhammock.com",
            "style": "td"
          },
          {
            "v": "美国",
            "style": "ctr"
          },
          {
            "v": "待核（最早商品 2024-06-19，早于2年窗口约6个月；2025-09-29 有上新）",
            "style": "tbd"
          },
          {
            "v": 27.41,
            "style": "price"
          },
          {
            "v": 10,
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "暂无 SimilarWeb 实测，标待补",
            "style": "tbd"
          },
          {
            "v": "The Original Neck Hammock",
            "style": "td"
          },
          {
            "v": "颈部牵引吊带+按摩配件",
            "style": "td"
          },
          {
            "v": "全球单品Shopify店榜单（Omnisend/GemPages/Shopify Blog/SiteBuilderReport）+ products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify（USD）",
            "style": "ctr"
          },
          {
            "v": 38,
            "style": "ctr"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "非真实AOV；products.json 变体均价估算（USD）",
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "否（首批商品早于窗口，窗口内有上新）",
            "style": "ctr"
          },
          {
            "v": "自营 DTC；Amazon 同类供给待核",
            "style": "tbd"
          },
          {
            "v": "流量与销量待补",
            "style": "tbd"
          },
          {
            "v": "低",
            "style": "ctr"
          },
          {
            "v": "未知→待补证",
            "style": "pass"
          },
          {
            "v": "仅作 10 SKU 上限边界样本",
            "style": "td"
          },
          {
            "v": "未知",
            "style": "ctr"
          },
          {
            "v": "Shopify Blog / GemPages 单品店名单；按首批商品时间归边界对照",
            "style": "td"
          },
          {
            "v": "https://neckhammock.com",
            "link": "https://neckhammock.com",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G3),ISNUMBER(E3)),ROUND(G3*0.012*E3*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G3),ISNUMBER(E3)),ROUND(G3*0.012*E3*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 3,
            "style": "ctr"
          },
          {
            "v": "bleame.com",
            "style": "td"
          },
          {
            "v": "美国",
            "style": "ctr"
          },
          {
            "v": "2022-01-10（最早商品）",
            "style": "td"
          },
          {
            "v": 32.33,
            "style": "price"
          },
          {
            "v": 5,
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "Bleame",
            "style": "td"
          },
          {
            "v": "水晶脱毛/美容工具",
            "style": "td"
          },
          {
            "v": "全球单品Shopify店榜单（Omnisend/GemPages/Shopify Blog/SiteBuilderReport）+ products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify（USD）",
            "style": "ctr"
          },
          {
            "v": 6,
            "style": "ctr"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "非真实AOV；products.json 变体均价估算（USD）",
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "否（2022）",
            "style": "ctr"
          },
          {
            "v": "自营 DTC",
            "style": "td"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "低",
            "style": "ctr"
          },
          {
            "v": "不通过（品类红海/窗口外）",
            "style": "fail"
          },
          {
            "v": "窗口外老站对照",
            "style": "td"
          },
          {
            "v": "低",
            "style": "ctr"
          },
          {
            "v": "Omnisend/SiteBuilderReport 单品店案例，2022 起盘，不在近2年窗口",
            "style": "td"
          },
          {
            "v": "https://bleame.com",
            "link": "https://bleame.com",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G4),ISNUMBER(E4)),ROUND(G4*0.012*E4*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G4),ISNUMBER(E4)),ROUND(G4*0.012*E4*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 4,
            "style": "ctr"
          },
          {
            "v": "trimmerboss.com",
            "style": "td"
          },
          {
            "v": "美国",
            "style": "ctr"
          },
          {
            "v": "2020-09-23（最早商品）",
            "style": "td"
          },
          {
            "v": 117.57,
            "style": "price"
          },
          {
            "v": 5,
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "Trimmer Boss",
            "style": "td"
          },
          {
            "v": "电动修剪器+配件",
            "style": "td"
          },
          {
            "v": "全球单品Shopify店榜单（Omnisend/GemPages/Shopify Blog/SiteBuilderReport）+ products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify（USD）",
            "style": "ctr"
          },
          {
            "v": 83,
            "style": "ctr"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "非真实AOV；products.json 变体均价估算（USD）",
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "否（2020）",
            "style": "ctr"
          },
          {
            "v": "自营 DTC",
            "style": "td"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "低",
            "style": "ctr"
          },
          {
            "v": "不通过（窗口外）",
            "style": "fail"
          },
          {
            "v": "窗口外老站对照；83 变体/5 SKU 说明变体膨胀不算多 SKU",
            "style": "td"
          },
          {
            "v": "低",
            "style": "ctr"
          },
          {
            "v": "Shopify Blog / Omnisend 单品店案例",
            "style": "td"
          },
          {
            "v": "https://trimmerboss.com",
            "link": "https://trimmerboss.com",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G5),ISNUMBER(E5)),ROUND(G5*0.012*E5*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G5),ISNUMBER(E5)),ROUND(G5*0.012*E5*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 5,
            "style": "ctr"
          },
          {
            "v": "aerflo.co",
            "style": "td"
          },
          {
            "v": "美国（待核）",
            "style": "tbd"
          },
          {
            "v": "2022-03-11（最早商品）/ 2025-03-18（最新上架）",
            "style": "td"
          },
          {
            "v": 36.26,
            "style": "price"
          },
          {
            "v": 4,
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "Aerflo",
            "style": "td"
          },
          {
            "v": "便携碳酸化器+气瓶置换",
            "style": "td"
          },
          {
            "v": "全球单品Shopify店榜单（Omnisend/GemPages/Shopify Blog/SiteBuilderReport）+ products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify（USD）",
            "style": "ctr"
          },
          {
            "v": 7,
            "style": "ctr"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "非真实AOV；products.json 变体均价估算（USD）",
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "否（2022 起盘，2025 有上新）",
            "style": "ctr"
          },
          {
            "v": "自营 DTC",
            "style": "td"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "低",
            "style": "ctr"
          },
          {
            "v": "未知→待补证",
            "style": "pass"
          },
          {
            "v": "窗口外对照；气瓶置换属复购设计",
            "style": "td"
          },
          {
            "v": "未知",
            "style": "ctr"
          },
          {
            "v": "Shopify Blog 单品店案例",
            "style": "td"
          },
          {
            "v": "https://aerflo.co",
            "link": "https://aerflo.co",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G6),ISNUMBER(E6)),ROUND(G6*0.012*E6*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G6),ISNUMBER(E6)),ROUND(G6*0.012*E6*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 6,
            "style": "ctr"
          },
          {
            "v": "dripsie.com",
            "style": "td"
          },
          {
            "v": "美国",
            "style": "ctr"
          },
          {
            "v": "2019-09-02（最早商品）",
            "style": "td"
          },
          {
            "v": 19.15,
            "style": "price"
          },
          {
            "v": 1,
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "Dripsie",
            "style": "td"
          },
          {
            "v": "水槽滤网（1 SKU）",
            "style": "td"
          },
          {
            "v": "全球单品Shopify店榜单（Omnisend/GemPages/Shopify Blog/SiteBuilderReport）+ products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify（USD）",
            "style": "ctr"
          },
          {
            "v": 10,
            "style": "ctr"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "非真实AOV；products.json 变体均价估算（USD）",
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "否（2019）",
            "style": "ctr"
          },
          {
            "v": "自营 DTC",
            "style": "td"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "低",
            "style": "ctr"
          },
          {
            "v": "不通过（窗口外/极低客单）",
            "style": "fail"
          },
          {
            "v": "窗口外老站对照",
            "style": "td"
          },
          {
            "v": "低",
            "style": "ctr"
          },
          {
            "v": "GemPages 单品店案例",
            "style": "td"
          },
          {
            "v": "https://dripsie.com",
            "link": "https://dripsie.com",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G7),ISNUMBER(E7)),ROUND(G7*0.012*E7*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G7),ISNUMBER(E7)),ROUND(G7*0.012*E7*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 7,
            "style": "ctr"
          },
          {
            "v": "yearsbeer.com",
            "style": "td"
          },
          {
            "v": "待核",
            "style": "tbd"
          },
          {
            "v": "2025-01-03（最早商品）",
            "style": "td"
          },
          {
            "v": 48.29,
            "style": "price"
          },
          {
            "v": 11,
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "Years",
            "style": "td"
          },
          {
            "v": "精酿啤酒/订阅",
            "style": "td"
          },
          {
            "v": "全球单品Shopify店榜单（Omnisend/GemPages/Shopify Blog/SiteBuilderReport）+ products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify",
            "style": "ctr"
          },
          {
            "v": "待核",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "是（窗口内）但 SKU=11 >10",
            "style": "ctr"
          },
          {
            "v": "自营 DTC",
            "style": "td"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "低",
            "style": "ctr"
          },
          {
            "v": "不通过（SKU超阈值）",
            "style": "fail"
          },
          {
            "v": "11 SKU 边界对照（>10 不入主榜）",
            "style": "td"
          },
          {
            "v": "未知",
            "style": "ctr"
          },
          {
            "v": "Shopify Blog 单品店案例，实测已扩至 11 SKU",
            "style": "td"
          },
          {
            "v": "https://yearsbeer.com",
            "link": "https://yearsbeer.com",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G8),ISNUMBER(E8)),ROUND(G8*0.012*E8*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G8),ISNUMBER(E8)),ROUND(G8*0.012*E8*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 8,
            "style": "ctr"
          },
          {
            "v": "roccofridge.com",
            "style": "td"
          },
          {
            "v": "美国",
            "style": "ctr"
          },
          {
            "v": "2024-04-30（最早商品）",
            "style": "td"
          },
          {
            "v": 1014.98,
            "style": "price"
          },
          {
            "v": 14,
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "Rocco",
            "style": "td"
          },
          {
            "v": "智能饮料冰箱",
            "style": "td"
          },
          {
            "v": "全球单品Shopify店榜单（Omnisend/GemPages/Shopify Blog/SiteBuilderReport）+ products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify",
            "style": "ctr"
          },
          {
            "v": "待核",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "是（窗口内）但 SKU=14 >10",
            "style": "ctr"
          },
          {
            "v": "自营 DTC",
            "style": "td"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "低",
            "style": "ctr"
          },
          {
            "v": "不通过（SKU超阈值/高客单重货）",
            "style": "fail"
          },
          {
            "v": "14 SKU 边界对照",
            "style": "td"
          },
          {
            "v": "未知",
            "style": "ctr"
          },
          {
            "v": "Shopify Blog 单品店案例，实测已扩至 14 SKU",
            "style": "td"
          },
          {
            "v": "https://roccofridge.com",
            "link": "https://roccofridge.com",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G9),ISNUMBER(E9)),ROUND(G9*0.012*E9*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G9),ISNUMBER(E9)),ROUND(G9*0.012*E9*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 9,
            "style": "ctr"
          },
          {
            "v": "uk.gear.blizzard.com",
            "style": "td"
          },
          {
            "v": "英国",
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": 19510000,
            "style": "num"
          },
          {
            "v": "Sellercenter 全球Top100 #14，榜单月访问 19.51M、月销售额 780.36K",
            "style": "ctr"
          },
          {
            "v": "Blizzard Gear UK",
            "style": "td"
          },
          {
            "v": "Statues/游戏周边",
            "style": "td"
          },
          {
            "v": "Sellercenter 全球Top100（2026-12-22）",
            "style": "ctr"
          },
          {
            "v": "Shopify（英国区域站）",
            "style": "ctr"
          },
          {
            "v": 0,
            "style": "ctr"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "待核",
            "style": "tbd"
          },
          {
            "v": "品牌授权区域站",
            "style": "td"
          },
          {
            "v": "Sellercenter 榜单高流量，但 products.json 返回 0 产品（区域/地理限制或空目录）",
            "style": "td"
          },
          {
            "v": "低（公开接口无产品）",
            "style": "ctr"
          },
          {
            "v": "不通过（授权/区域站）",
            "style": "fail"
          },
          {
            "v": "Top100 全量核验中的「0 产品区域站」异常对照，不冒充 ≤10 SKU 小站",
            "style": "td"
          },
          {
            "v": "低",
            "style": "ctr"
          },
          {
            "v": "Sellercenter Top100 中唯一 products.json ≤10 的域名，经核验为 0 产品空壳，故 Top100 有效 ≤10 SKU 样本 = 0",
            "style": "td"
          },
          {
            "v": "https://uk.gear.blizzard.com",
            "link": "https://uk.gear.blizzard.com",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G10),ISNUMBER(E10)),ROUND(G10*0.012*E10*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G10),ISNUMBER(E10)),ROUND(G10*0.012*E10*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 10,
            "style": "ctr"
          },
          {
            "v": "tankfightgear.myshopify.com",
            "style": "td"
          },
          {
            "v": "待核",
            "style": "tbd"
          },
          {
            "v": "2026-11（ALS）/ 2026-09-14（最早商品）",
            "style": "td"
          },
          {
            "v": "待补（报价异常）",
            "style": "tbd"
          },
          {
            "v": 1,
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "ALS 公开页无 SimilarWeb 实测，标待补",
            "style": "tbd"
          },
          {
            "v": "Tank Fight Gear / Vita Blend",
            "style": "td"
          },
          {
            "v": "类目与商品不符",
            "style": "td"
          },
          {
            "v": "搜索 .myshopify.com + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify（.myshopify.com）",
            "style": "ctr"
          },
          {
            "v": 6,
            "style": "ctr"
          },
          {
            "v": 4741.82,
            "style": "price"
          },
          {
            "v": 5581.13,
            "style": "price"
          },
          {
            "v": "异常报价，不采信",
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "是（但异常站）",
            "style": "ctr"
          },
          {
            "v": "疑似演示/异常报价站",
            "style": "td"
          },
          {
            "v": "无评价无流量",
            "style": "td"
          },
          {
            "v": "低",
            "style": "ctr"
          },
          {
            "v": "不通过（异常站）",
            "style": "fail"
          },
          {
            "v": "单列异常对照，不入主榜",
            "style": "td"
          },
          {
            "v": "低",
            "style": "ctr"
          },
          {
            "v": "1 SKU「6-Blade Portable Blender」标价 $4,741.82~$5,581.13，分类为 Small Kitchen Appliances，明显偏离合理价带",
            "style": "td"
          },
          {
            "v": "https://tankfightgear.myshopify.com",
            "link": "https://tankfightgear.myshopify.com",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(G11),ISNUMBER(E11)),ROUND(G11*0.012*E11*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(G11),ISNUMBER(E11)),ROUND(G11*0.012*E11*1.3,0),\"待补\")",
            "style": "calc"
          }
        ]
      ],
      "styles": {
        "th": {
          "bold": true,
          "fill": "#4472C4",
          "color": "#FFFFFF",
          "align": "center",
          "valign": "center",
          "wrap": true,
          "border": {
            "bottom": "thin"
          }
        },
        "title": {
          "bold": true,
          "size": 14,
          "color": "#2F5597"
        },
        "sub": {
          "bold": true,
          "size": 12,
          "color": "#2F5597"
        },
        "td": {
          "valign": "top",
          "wrap": true
        },
        "ctr": {
          "align": "center",
          "valign": "top",
          "wrap": true
        },
        "num": {
          "format": "#,##0",
          "align": "right",
          "valign": "top"
        },
        "price": {
          "format": "$#,##0.00",
          "align": "right",
          "valign": "top"
        },
        "calc": {
          "format": "#,##0",
          "align": "right",
          "valign": "top",
          "fill": "#F2F2F2"
        },
        "link": {
          "color": "#0563C1",
          "underline": true,
          "wrap": true,
          "valign": "top"
        },
        "tbd": {
          "color": "#9C6500",
          "fill": "#FFF2CC",
          "align": "center",
          "valign": "top"
        },
        "note": {
          "wrap": true,
          "valign": "top"
        },
        "sumRow": {
          "bold": true,
          "fill": "#D9E2F3",
          "border": {
            "top": "thin"
          }
        },
        "pass": {
          "fill": "#E2EFDA",
          "color": "#375623",
          "valign": "top",
          "wrap": true
        },
        "fail": {
          "fill": "#FCE4D6",
          "color": "#833C0C",
          "valign": "top",
          "wrap": true
        }
      },
      "freeze": {
        "rows": 1,
        "cols": 2
      },
      "filter": "A1:AB11",
      "columns": {
        "A": 7,
        "B": 28,
        "C": 18,
        "D": 36,
        "E": 22,
        "F": 10,
        "G": 16,
        "H": 42,
        "I": 30,
        "J": 30,
        "K": 34,
        "L": 30,
        "M": 10,
        "N": 14,
        "O": 14,
        "P": 40,
        "Q": 24,
        "R": 30,
        "S": 52,
        "T": 58,
        "U": 28,
        "V": 28,
        "W": 62,
        "X": 20,
        "Y": 60,
        "Z": 46,
        "AA": 18,
        "AB": 18
      }
    },
    {
      "name": "说明与待补",
      "rows": [
        [
          {
            "v": "项目",
            "style": "th"
          },
          {
            "v": "内容",
            "style": "th"
          }
        ],
        [
          {
            "v": "本轮修正",
            "style": "td"
          },
          {
            "v": "用户指出上一轮 D4 候选池偏美国，要求统计全球并按 2026-12-22 更新的 Sellercenter 全球 Top100 重新抓取与分析；本轮把全球 Top100 全量核验独立成 Sheet，并把 ≤10 SKU 主榜扩展到美/澳/新/德/阿根廷/巴基斯坦等市场。",
            "style": "note"
          }
        ],
        [
          {
            "v": "全球 Top100 来源与更新时间",
            "style": "td"
          },
          {
            "v": "https://sellercenter.io/top-shopify-stores/cn，页面标注「最近更新: 2026-12-22，数据每日更新」。HTML 内嵌 const dataList 共 100 条，覆盖 17 个国家/地区：美国58、英国8、印度7、澳洲5、日本4、加拿大4、巴基斯坦3、法国2，另意大利/菲律宾/德国/捷克/新西兰/墨西哥/巴西/厄瓜多尔/阿联酋各1。",
            "style": "note"
          }
        ],
        [
          {
            "v": "Top100 关键发现（必须记住）",
            "style": "td"
          },
          {
            "v": "100 个域名中 63 个 /products.json 可读，37 个因 403/404/超时/地区限制不可读；63 个可读站产品数分布：>250 共33、51~250 共21、11~50 共8、0 共1。最小可读站 82e.com（印度）为 15 SKU；uk.gear.blizzard.com 返回 0 产品（区域空壳）。因此 Sellercenter 全球 Top100 中真正的 ≤10 SKU 小站 = 0，该榜单本质是大站榜，只能作全球覆盖基准与发现入口，不能直接当小 SKU 候选池。",
            "style": "note"
          }
        ],
        [
          {
            "v": "全球小 SKU 补充发现路径",
            "style": "td"
          },
          {
            "v": "Omnisend 20 best one-product Shopify stores (2026)、GemPages 18 个单品店示例、Shopify Blog 15 single-product website examples、SiteBuilderReport 21 例、公开建站/投放案例（Bahtana / SKINNICA / Shwink / Resource Electrical），加前轮 AdLibrarySpy + .myshopify.com 索引 + D1–D3 反向找站；共核验 68 个全球候选域名，48 个可读，21 个 ≤10 SKU，其中 15 个首批商品落在近 2 年窗口。",
            "style": "note"
          }
        ],
        [
          {
            "v": "核心列",
            "style": "td"
          },
          {
            "v": "域名、国家/地区、网站创建时间、客单价、SKU 数量、预估流量（+ 流量月份与来源/证据）。本次按用户要求补「国家/地区」以体现全球口径。",
            "style": "note"
          }
        ],
        [
          {
            "v": "时间窗口",
            "style": "td"
          },
          {
            "v": "2024-12-23 ~ 2026-12-23（近2年创建或首批商品上架）。创建时间双证据并列：第三方档案 Created（DNS+WHOIS 启发式，月精度）与 products.json 最早商品 created_at（日精度），不取单一值冒充精确开户日。",
            "style": "note"
          }
        ],
        [
          {
            "v": "SKU 口径",
            "style": "td"
          },
          {
            "v": "Shopify /products.json?limit=250 翻页，取 products 数组长度作为产品条目数（SKU 数）；variants 变体总数单列，不把变体数当 SKU 数（例：trimmerboss.com 5 SKU / 83 变体）。",
            "style": "note"
          }
        ],
        [
          {
            "v": "客单价口径",
            "style": "td"
          },
          {
            "v": "真实 AOV 不公开。USD 站用 products.json 变体均价估算并标「非真实AOV」；非 USD 站（ARS/PKR/EUR/AUD/NZD）按 homepage og:price:currency 核实原币，客单价栏写「待补（原币；均值 X 原币）」，不擅自按未核实汇率折算。本轮据此纠正上一轮 caadrl.com（EUR 误记 USD）、pixelmug.com（AUD 误记 USD），并把 aqualo.store（ARS）从异常表改列主榜。",
            "style": "note"
          }
        ],
        [
          {
            "v": "预估流量口径",
            "style": "td"
          },
          {
            "v": "优先取 AdLibrarySpy 展示的 SimilarWeb 精确域名月访问，并标月份与环比；未测得一律「待补」，绝不写 0。本轮 AdLibrarySpy 批量读取触发 403/Cloudflare，新增站点流量大多标待补；其中 Bahtana、SKINNICA 改用品牌/代理商公开的第一方 Shopify/Google Ads 报表给出高置信销售体量。",
            "style": "note"
          }
        ],
        [
          {
            "v": "榜单月销售额口径",
            "style": "td"
          },
          {
            "v": "Sellercenter 全球 Top100 内嵌字段 month_order_num（页面表头「月销售额 / Monthly Sales」）为第三方估算，与 monthly_visit 一并列原始值供横向参考，不作为店铺真实营收；部分站访问低而销售估值高，口径未在页面说明，引用须谨慎。",
            "style": "note"
          }
        ],
        [
          {
            "v": "月销代理公式",
            "style": "td"
          },
          {
            "v": "月销代理下限 USD = 预估流量 × 1.2%（DTC 中位转化率代理）× 客单价估算 × 0.7；上限 = × 1.3。仅用于有实测流量且 USD 计价的站点横向比较，低置信、非真实营收，不输出保本 CPA；任一输入为「待补」即输出「待补」。",
            "style": "note"
          }
        ],
        [
          {
            "v": "异常站与边界排除规则",
            "style": "td"
          },
          {
            "v": "异常高价/价格偏离合理价带、分类与商品不符、演示/测试站、无评价无流量的 .myshopify.com 样本、窗口外创建且首批商品亦在窗口外、SKU=11~14 的边界站，全部单列「边界对照与异常站」，不进主榜。",
            "style": "note"
          }
        ],
        [
          {
            "v": "数据缺口与受限项",
            "style": "td"
          },
          {
            "v": "① Sellercenter Top100 有 37 个域名 products.json 不可读（403/404/超时/地区限制），按规则不臆补；② AdLibrarySpy 403/Cloudflare，新增站点精确流量与在投广告多数待补；③ 商品页评论批量抓取触发 local_rate_limited，站内评论数待补，口碑代理取 Amazon/Trustpilot；④ 真实 AOV、转化率、CPC、landed cost、退货率与认证成本均未取得。",
            "style": "note"
          }
        ],
        [
          {
            "v": "可复算文件",
            "style": "td"
          },
          {
            "v": "data/selections 目录内附 Sellercenter 原始 HTML、sellercenter_top100.csv、global_top100_checked.csv（100 站全量核验）、global_candidates.csv（68 全球候选核验）、data_d4_global.mjs、build_d4_global.mjs、collect_global.py、parse_sellercenter.py 与 domains_global.txt；只读取公开接口，不绕过登录或权限。",
            "style": "note"
          }
        ]
      ],
      "styles": {
        "th": {
          "bold": true,
          "fill": "#4472C4",
          "color": "#FFFFFF",
          "align": "center",
          "valign": "center",
          "wrap": true,
          "border": {
            "bottom": "thin"
          }
        },
        "title": {
          "bold": true,
          "size": 14,
          "color": "#2F5597"
        },
        "sub": {
          "bold": true,
          "size": 12,
          "color": "#2F5597"
        },
        "td": {
          "valign": "top",
          "wrap": true
        },
        "ctr": {
          "align": "center",
          "valign": "top",
          "wrap": true
        },
        "num": {
          "format": "#,##0",
          "align": "right",
          "valign": "top"
        },
        "price": {
          "format": "$#,##0.00",
          "align": "right",
          "valign": "top"
        },
        "calc": {
          "format": "#,##0",
          "align": "right",
          "valign": "top",
          "fill": "#F2F2F2"
        },
        "link": {
          "color": "#0563C1",
          "underline": true,
          "wrap": true,
          "valign": "top"
        },
        "tbd": {
          "color": "#9C6500",
          "fill": "#FFF2CC",
          "align": "center",
          "valign": "top"
        },
        "note": {
          "wrap": true,
          "valign": "top"
        },
        "sumRow": {
          "bold": true,
          "fill": "#D9E2F3",
          "border": {
            "top": "thin"
          }
        },
        "pass": {
          "fill": "#E2EFDA",
          "color": "#375623",
          "valign": "top",
          "wrap": true
        },
        "fail": {
          "fill": "#FCE4D6",
          "color": "#833C0C",
          "valign": "top",
          "wrap": true
        }
      },
      "freeze": {
        "rows": 1,
        "cols": 0
      },
      "filter": "A1:B15",
      "columns": {
        "A": 28,
        "B": 140
      }
    }
  ]
};
