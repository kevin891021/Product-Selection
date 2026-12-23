export default {
  "sheets": [
    {
      "name": "汇总",
      "rows": [
        [
          {
            "v": "D4 Shopify ≤10 SKU 小站（近2年）汇总（2026-12-23 14:49）",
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
            "v": "店铺来源",
            "style": "th"
          },
          {
            "v": "Storeleads US + Sellercenter CN（核验为头部大站，仅作发现入口）+ AdLibrarySpy + .myshopify.com 索引 + D1-D3 反向",
            "style": "note"
          },
          {
            "v": "流量口径",
            "style": "th"
          },
          {
            "v": "SimilarWeb 精确域名月访问（未测标待补，不写0）",
            "style": "ctr"
          },
          null
        ],
        [],
        [
          {
            "v": "主榜量化指标（12 个近2年 ≤10 SKU 站）",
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
          "主榜站点数",
          {
            "f": "=COUNTA('D4-近2年≤10SKU主榜'!B2:B13)",
            "style": "calc"
          },
          {
            "v": "已排除异常价格站、演示站、窗口外样本",
            "style": "note"
          },
          null,
          null
        ],
        [
          "SKU 数量合计",
          {
            "f": "=SUM('D4-近2年≤10SKU主榜'!E2:E13)",
            "style": "calc"
          },
          {
            "v": "全站产品条目数求和，平均每站约 6 SKU",
            "style": "note"
          },
          null,
          null
        ],
        [
          "SKU 数量均值",
          {
            "f": "=AVERAGE('D4-近2年≤10SKU主榜'!E2:E13)",
            "style": "calc"
          },
          {
            "v": "按产品数计，不含变体",
            "style": "note"
          },
          null,
          null
        ],
        [
          "有 SimilarWeb 实测流量的站点数",
          {
            "f": "=COUNT('D4-近2年≤10SKU主榜'!F2:F13)",
            "style": "calc"
          },
          {
            "v": "仅数字计入；标「待补」的不计、不按 0 处理",
            "style": "note"
          },
          null,
          null
        ],
        [
          "有实测流量站点月访问合计",
          {
            "f": "=SUM('D4-近2年≤10SKU主榜'!F2:F13)",
            "style": "calc"
          },
          {
            "v": "7 站合计；其中 Metabole/SPNutrition 两站占绝大部分",
            "style": "note"
          },
          null,
          null
        ],
        [
          "月销代理下限合计（USD）",
          {
            "f": "=SUM('D4-近2年≤10SKU主榜'!Z2:Z13)",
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
          "月销代理上限合计（USD）",
          {
            "f": "=SUM('D4-近2年≤10SKU主榜'!AA2:AA13)",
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
            "v": "可入局判定分布（四门槛）",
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
            "f": "=COUNTIF('D4-近2年≤10SKU主榜'!U2:U13,A17)",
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
            "v": "不通过（同质化/合规）",
            "style": "td"
          },
          {
            "f": "=COUNTIF('D4-近2年≤10SKU主榜'!U2:U13,A18)",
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
            "f": "=COUNTIF('D4-近2年≤10SKU主榜'!U2:U13,A19)",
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
            "f": "=COUNTIF('D4-近2年≤10SKU主榜'!U2:U13,A20)",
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
            "f": "=COUNTIF('D4-近2年≤10SKU主榜'!U2:U13,A21)",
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
            "f": "=COUNTIF('D4-近2年≤10SKU主榜'!U2:U13,A22)",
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
            "f": "=SUM(B17:B22)",
            "style": "sumRow"
          },
          null,
          null,
          null
        ],
        [],
        [
          {
            "v": "主榜速览（域名 / SKU / 预估月流量 / 可入局判定）",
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
          },
          null
        ],
        [
          {
            "f": "='D4-近2年≤10SKU主榜'!B2",
            "style": "td"
          },
          {
            "f": "='D4-近2年≤10SKU主榜'!E2",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-近2年≤10SKU主榜'!F2),'D4-近2年≤10SKU主榜'!F2,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-近2年≤10SKU主榜'!U2",
            "style": "td"
          },
          null
        ],
        [
          {
            "f": "='D4-近2年≤10SKU主榜'!B3",
            "style": "td"
          },
          {
            "f": "='D4-近2年≤10SKU主榜'!E3",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-近2年≤10SKU主榜'!F3),'D4-近2年≤10SKU主榜'!F3,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-近2年≤10SKU主榜'!U3",
            "style": "td"
          },
          null
        ],
        [
          {
            "f": "='D4-近2年≤10SKU主榜'!B4",
            "style": "td"
          },
          {
            "f": "='D4-近2年≤10SKU主榜'!E4",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-近2年≤10SKU主榜'!F4),'D4-近2年≤10SKU主榜'!F4,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-近2年≤10SKU主榜'!U4",
            "style": "td"
          },
          null
        ],
        [
          {
            "f": "='D4-近2年≤10SKU主榜'!B5",
            "style": "td"
          },
          {
            "f": "='D4-近2年≤10SKU主榜'!E5",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-近2年≤10SKU主榜'!F5),'D4-近2年≤10SKU主榜'!F5,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-近2年≤10SKU主榜'!U5",
            "style": "td"
          },
          null
        ],
        [
          {
            "f": "='D4-近2年≤10SKU主榜'!B6",
            "style": "td"
          },
          {
            "f": "='D4-近2年≤10SKU主榜'!E6",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-近2年≤10SKU主榜'!F6),'D4-近2年≤10SKU主榜'!F6,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-近2年≤10SKU主榜'!U6",
            "style": "td"
          },
          null
        ],
        [
          {
            "f": "='D4-近2年≤10SKU主榜'!B7",
            "style": "td"
          },
          {
            "f": "='D4-近2年≤10SKU主榜'!E7",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-近2年≤10SKU主榜'!F7),'D4-近2年≤10SKU主榜'!F7,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-近2年≤10SKU主榜'!U7",
            "style": "td"
          },
          null
        ],
        [
          {
            "f": "='D4-近2年≤10SKU主榜'!B8",
            "style": "td"
          },
          {
            "f": "='D4-近2年≤10SKU主榜'!E8",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-近2年≤10SKU主榜'!F8),'D4-近2年≤10SKU主榜'!F8,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-近2年≤10SKU主榜'!U8",
            "style": "td"
          },
          null
        ],
        [
          {
            "f": "='D4-近2年≤10SKU主榜'!B9",
            "style": "td"
          },
          {
            "f": "='D4-近2年≤10SKU主榜'!E9",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-近2年≤10SKU主榜'!F9),'D4-近2年≤10SKU主榜'!F9,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-近2年≤10SKU主榜'!U9",
            "style": "td"
          },
          null
        ],
        [
          {
            "f": "='D4-近2年≤10SKU主榜'!B10",
            "style": "td"
          },
          {
            "f": "='D4-近2年≤10SKU主榜'!E10",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-近2年≤10SKU主榜'!F10),'D4-近2年≤10SKU主榜'!F10,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-近2年≤10SKU主榜'!U10",
            "style": "td"
          },
          null
        ],
        [
          {
            "f": "='D4-近2年≤10SKU主榜'!B11",
            "style": "td"
          },
          {
            "f": "='D4-近2年≤10SKU主榜'!E11",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-近2年≤10SKU主榜'!F11),'D4-近2年≤10SKU主榜'!F11,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-近2年≤10SKU主榜'!U11",
            "style": "td"
          },
          null
        ],
        [
          {
            "f": "='D4-近2年≤10SKU主榜'!B12",
            "style": "td"
          },
          {
            "f": "='D4-近2年≤10SKU主榜'!E12",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-近2年≤10SKU主榜'!F12),'D4-近2年≤10SKU主榜'!F12,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-近2年≤10SKU主榜'!U12",
            "style": "td"
          },
          null
        ],
        [
          {
            "f": "='D4-近2年≤10SKU主榜'!B13",
            "style": "td"
          },
          {
            "f": "='D4-近2年≤10SKU主榜'!E13",
            "style": "calc"
          },
          {
            "f": "=IF(ISNUMBER('D4-近2年≤10SKU主榜'!F13),'D4-近2年≤10SKU主榜'!F13,\"待补\")",
            "style": "calc"
          },
          {
            "f": "='D4-近2年≤10SKU主榜'!U13",
            "style": "td"
          },
          null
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
        "A5:E5",
        "A15:E15",
        "A25:E25"
      ],
      "columns": {
        "A": 38,
        "B": 24,
        "C": 30,
        "D": 34,
        "E": 24
      },
      "charts": [
        {
          "type": "clusteredBar",
          "data": "A26:B38",
          "at": "G2",
          "title": "D4 主榜各站 SKU 数量（均 ≤10）",
          "width": 520,
          "height": 360,
          "firstRowHeader": true,
          "firstColCategory": true
        }
      ]
    },
    {
      "name": "D4-近2年≤10SKU主榜",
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
            "v": "流量月份与来源",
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
            "v": "AdLibrarySpy + products.json",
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
            "v": "非真实AOV；products.json 变体均价估算（中低置信）",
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
            "v": "自营 DTC 为主；Amazon 已出现 Jqewlg/DRECILOR/Nukupuns 等多个同名贴牌跟卖",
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
            "v": "不做同名肉桂跟卖；可借鉴「7 SKU + 单成分故事 + 广告素材快换」结构，但需第三方检测与剂量透明才有差异",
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
            "f": "=IF(AND(ISNUMBER(F2),ISNUMBER(D2)),ROUND(F2*0.012*D2*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(F2),ISNUMBER(D2)),ROUND(F2*0.012*D2*1.3,0),\"待补\")",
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
            "v": "膳食补充剂/镁软糖·睡眠套装",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify（r5wqym-xs.myshopify.com）",
            "style": "ctr"
          },
          {
            "v": 13,
            "style": "ctr"
          },
          {
            "v": 14.99,
            "style": "price"
          },
          {
            "v": 123.53,
            "style": "price"
          },
          {
            "v": "非真实AOV；products.json 变体均价估算（中低置信）",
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
            "v": "自营 DTC；Trustpilot 4.2/24 条（ALS 口径）；Amazon 供给待补",
            "style": "tbd"
          },
          {
            "v": "高流量高投放：1.2M 月访问 + 4,888 广告；Trustpilot 样本量小，无法直接推 GMV",
            "style": "td"
          },
          {
            "v": "中高（流量/SKU/Trustpilot 实测；AOV 与广告花费待补）",
            "style": "tbd"
          },
          {
            "v": "未知→待补证",
            "style": "pass"
          },
          {
            "v": "从「睡眠/镁」耗材复购切入，7 SKU 做单场景组合；需补 landed cost、CPC、退货率与检测报告后再定",
            "style": "td"
          },
          {
            "v": "中高",
            "style": "ctr"
          },
          {
            "v": "7 SKU 支撑 1.2M 月访问，是「少 SKU + 高广告 + 复购」典型样本；但高广告量本身不等于盈利",
            "style": "td"
          },
          {
            "v": "https://spnutrition-us.com/products/his-hers-sleep-kit-christmas-edition",
            "link": "https://spnutrition-us.com/products/his-hers-sleep-kit-christmas-edition",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(F3),ISNUMBER(D3)),ROUND(F3*0.012*D3*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(F3),ISNUMBER(D3)),ROUND(F3*0.012*D3*1.3,0),\"待补\")",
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
            "v": "[KOREA NO.1] Dark Spot Serum（MANYO 转售）",
            "style": "td"
          },
          {
            "v": "韩系护肤/淡斑精华·卸妆油",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy + .myshopify.com 公开索引 + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify 原生域名",
            "style": "ctr"
          },
          {
            "v": 8,
            "style": "ctr"
          },
          {
            "v": 11.2,
            "style": "price"
          },
          {
            "v": 20.9,
            "style": "price"
          },
          {
            "v": "非真实AOV；products.json 变体均价估算（中低置信）",
            "style": "ctr"
          },
          {
            "v": "59 条在投 Meta 广告",
            "style": "ctr"
          },
          {
            "v": "是（2026-08）",
            "style": "ctr"
          },
          {
            "v": "第三方低价分销 ma:nyo（MANYO）品牌货；品牌官方站与 Amazon 官方店并存，Amazon 卸妆油 7,033 评论 4.6★",
            "style": "td"
          },
          {
            "v": "中高增长：103K 月访问、环比 +68%、59 条广告；低价位通常对应分销毛利薄",
            "style": "td"
          },
          {
            "v": "中高（流量/SKU/品牌对照实测；授权状态与真实订单待补）",
            "style": "tbd"
          },
          {
            "v": "不通过（品牌授权/真伪）",
            "style": "fail"
          },
          {
            "v": "不跟卖成熟韩妆；反向看「美国消费者买不到/买不起的正品小规格」是否可由授权经销商做合规内容站",
            "style": "td"
          },
          {
            "v": "低（转售）/中（授权服务位）",
            "style": "ctr"
          },
          {
            "v": "ALS 曾录 10 件商品，2026-12-23 products.json 实核为 8 件；品牌授权未公开，仿冒/串货风险高",
            "style": "td"
          },
          {
            "v": "https://nydcrv-yr.myshopify.com/products/jp-manyo-pure-soybean-cleansing-oil",
            "link": "https://nydcrv-yr.myshopify.com/products/jp-manyo-pure-soybean-cleansing-oil",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(F4),ISNUMBER(D4)),ROUND(F4*0.012*D4*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(F4),ISNUMBER(D4)),ROUND(F4*0.012*D4*1.3,0),\"待补\")",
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
            "v": "2025-01（ALS）/ 2026-02-18（最早商品）",
            "style": "td"
          },
          {
            "v": "待补（原币ARS）",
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
            "v": "个护/防脱洗发水·胶囊（阿根廷）",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify",
            "style": "ctr"
          },
          {
            "v": 11,
            "style": "ctr"
          },
          {
            "v": "ARS 17,500",
            "style": "tbd"
          },
          {
            "v": "ARS 79,900",
            "style": "tbd"
          },
          {
            "v": "站内以阿根廷比索计价，未取可信即期汇率，不折算 USD；客单价标待补",
            "style": "tbd"
          },
          {
            "v": "124 条在投 Meta 广告",
            "style": "ctr"
          },
          {
            "v": "是（店铺2025-01；现售商品均2026-02起）",
            "style": "ctr"
          },
          {
            "v": "自营 DTC（阿根廷市场）；美国/北美同款供给未核实",
            "style": "td"
          },
          {
            "v": "中：101K 月访问 + 124 广告，ALS 估月销约 $51.5K（按访问价值模型，非报告营收）",
            "style": "td"
          },
          {
            "v": "中（流量与SKU实测；汇率、转化率与功效合规待补）",
            "style": "tbd"
          },
          {
            "v": "不通过（区域市场/功效宣称）",
            "style": "fail"
          },
          {
            "v": "不直接照搬防脱功效话术；只借「9 SKU 套装+订阅」结构，迁移到合规的头皮护理品类",
            "style": "td"
          },
          {
            "v": "低",
            "style": "ctr"
          },
          {
            "v": "价格区间为 ARS 原值，不可与 USD 站直接比较；防脱功效宣称在各市场均有合规风险",
            "style": "td"
          },
          {
            "v": "https://aqualo.store/products/kit-completo",
            "link": "https://aqualo.store/products/kit-completo",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(F5),ISNUMBER(D5)),ROUND(F5*0.012*D5*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(F5),ISNUMBER(D5)),ROUND(F5*0.012*D5*1.3,0),\"待补\")",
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
            "v": "origindrops",
            "style": "td"
          },
          {
            "v": "草本补充剂/毛蕊花滴剂",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify",
            "style": "ctr"
          },
          {
            "v": 10,
            "style": "ctr"
          },
          {
            "v": 43,
            "style": "price"
          },
          {
            "v": 68,
            "style": "price"
          },
          {
            "v": "非真实AOV；products.json 变体均价估算（中低置信）",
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
            "v": "自营 DTC；定价带 $43–68 且 10 SKU 高度集中在同成分不同规格",
            "style": "td"
          },
          {
            "v": "中低且下行：26.3K 月访问、环比 -52%，170 条广告仍在投",
            "style": "td"
          },
          {
            "v": "中高（流量/SKU/访客国别实测；营收与退货率待补）",
            "style": "tbd"
          },
          {
            "v": "未知→待补证",
            "style": "pass"
          },
          {
            "v": "补证流量下滑原因（素材老化/受众收窄/政策）后再判断；若切入需做单一来源与第三方检测，避免同成分 10 变体堆砌",
            "style": "td"
          },
          {
            "v": "中低（当前下行）",
            "style": "ctr"
          },
          {
            "v": "同成分拆 10 SKU 属「SKU 数达标但产品宽度不足」，并非真正的多品结构",
            "style": "td"
          },
          {
            "v": "https://origindrops.com/products/wildcrafted-mullein-drops",
            "link": "https://origindrops.com/products/wildcrafted-mullein-drops",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(F6),ISNUMBER(D6)),ROUND(F6*0.012*D6*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(F6),ISNUMBER(D6)),ROUND(F6*0.012*D6*1.3,0),\"待补\")",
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
            "v": "2025-06（ALS）/ 2026-09-01（最早商品）",
            "style": "td"
          },
          {
            "v": "待补（原币PKR）",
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
            "v": "迷你 UPS/WiFi 路由器备电（巴基斯坦）",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy + .myshopify.com 索引 + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify",
            "style": "ctr"
          },
          {
            "v": 6,
            "style": "ctr"
          },
          {
            "v": "PKR 2,399",
            "style": "tbd"
          },
          {
            "v": "PKR 5,299",
            "style": "tbd"
          },
          {
            "v": "站内以巴基斯坦卢比计价，未取可信即期汇率，客单价标待补",
            "style": "tbd"
          },
          {
            "v": "9 条在投 Meta 广告",
            "style": "ctr"
          },
          {
            "v": "是（店铺2025-06；商品2026-09起）",
            "style": "ctr"
          },
          {
            "v": "自营 DTC；Amazon 同类已被 SKE（4.2~4.5★/187~339 评论）、TalentCell（4.1★/735）占据",
            "style": "td"
          },
          {
            "v": "低基数高增速：22.4K 月访问、+538%，9 条广告，ALS 估月销约 $9.7K",
            "style": "td"
          },
          {
            "v": "中高（流量/SKU/同类差评实测；本站真实订单待补）",
            "style": "tbd"
          },
          {
            "v": "未知→待补证",
            "style": "pass"
          },
          {
            "v": "最有产品切口的样本：针对 Amazon 同类差评做「5.5×2.1/2.5 全接头随箱 + USB-C 真实供电标注 + 多语言图文说明书」1~3 SKU，先做非电池配件/兼容线束验证，再评估带电认证",
            "style": "td"
          },
          {
            "v": "中高（若过认证/物流）",
            "style": "ctr"
          },
          {
            "v": "锂电池空运与 UN38.3/CE/FCC 认证是硬门槛；+538% 为低基数增长，不等于已盈利",
            "style": "td"
          },
          {
            "v": "https://voltrax.store/products/voltrax-wifi-mini-ups-wifi-during-load-shedding",
            "link": "https://voltrax.store/products/voltrax-wifi-mini-ups-wifi-during-load-shedding",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(F7),ISNUMBER(D7)),ROUND(F7*0.012*D7*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(F7),ISNUMBER(D7)),ROUND(F7*0.012*D7*1.3,0),\"待补\")",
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
            "v": "2026-07（ALS）/ 2026-07-10（最早商品）",
            "style": "td"
          },
          {
            "v": 50.27,
            "style": "price"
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
            "v": "12,347（SimilarWeb 2026-11，-23%，新加坡站）",
            "style": "ctr"
          },
          {
            "v": "DE/AT（Natravor 德系护肤分销）",
            "style": "td"
          },
          {
            "v": "护肤/皮肤赘生物护理霜",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify",
            "style": "ctr"
          },
          {
            "v": 45,
            "style": "ctr"
          },
          {
            "v": 23.98,
            "style": "price"
          },
          {
            "v": 78.98,
            "style": "price"
          },
          {
            "v": "非真实AOV；products.json 变体均价估算（与 ALS 均价 $50.27 一致，中低置信）",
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
            "v": "自营 DTC（新加坡）；Natravor 品牌授权与第三方售卖状态待补",
            "style": "tbd"
          },
          {
            "v": "低且下行：12.3K 月访问、-23%，仅 4 条广告",
            "style": "td"
          },
          {
            "v": "中（流量/SKU实测；授权与真实订单待补）",
            "style": "tbd"
          },
          {
            "v": "不通过（功效宣称/授权）",
            "style": "fail"
          },
          {
            "v": "不做「无痛去赘生物」类高风险医疗暗示；仅参考其德语区成分叙事与小 SKU 组合",
            "style": "td"
          },
          {
            "v": "低",
            "style": "ctr"
          },
          {
            "v": "9 个产品共 45 个变体，页面主打『schmerzfreie Formel / ohne Narben』，合规风险高",
            "style": "td"
          },
          {
            "v": "https://caadrl.com/products/natravor-7-tage-pflegecreme",
            "link": "https://caadrl.com/products/natravor-7-tage-pflegecreme",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(F8),ISNUMBER(D8)),ROUND(F8*0.012*D8*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(F8),ISNUMBER(D8)),ROUND(F8*0.012*D8*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 8,
            "style": "ctr"
          },
          {
            "v": "glowchase.shop",
            "style": "td"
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
            "v": "待补（新站未入SimilarWeb）",
            "style": "tbd"
          },
          {
            "v": "暂无 SimilarWeb 实测，标待补（不写0）",
            "style": "tbd"
          },
          {
            "v": "GlowChase",
            "style": "td"
          },
          {
            "v": "儿童/家庭互动游戏/地板投影游戏",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify",
            "style": "ctr"
          },
          {
            "v": 7,
            "style": "ctr"
          },
          {
            "v": 59.99,
            "style": "price"
          },
          {
            "v": 192,
            "style": "price"
          },
          {
            "v": "非真实AOV；2款商品变体均价估算（中低置信）",
            "style": "ctr"
          },
          {
            "v": "10 条在投 Meta 广告（最长12天，自2026-12-05）",
            "style": "ctr"
          },
          {
            "v": "是（2026-12 新店）",
            "style": "ctr"
          },
          {
            "v": "仅自营站；新店无第三方独立站与平台铺货证据",
            "style": "td"
          },
          {
            "v": "待补：仅有 10 条在投广告与 2 款上架商品，无流量/评论/销量可核",
            "style": "tbd"
          },
          {
            "v": "低（新站，仅 SKU 与广告实测）",
            "style": "ctr"
          },
          {
            "v": "未知→待补证",
            "style": "pass"
          },
          {
            "v": "2 SKU + $60–192 价位适合最小成本测款；先核投影硬件认证、退货率与广告素材，再决定是否扩至替换卡/配件",
            "style": "td"
          },
          {
            "v": "中（观察，需先过验证期）",
            "style": "ctr"
          },
          {
            "v": "创建不足1个月，不可因有广告就判为已跑通；建议 30 天后复测流量与评价",
            "style": "td"
          },
          {
            "v": "https://glowchase.shop/products/cardio-beam-floor-projector-game",
            "link": "https://glowchase.shop/products/cardio-beam-floor-projector-game",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(F9),ISNUMBER(D9)),ROUND(F9*0.012*D9*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(F9),ISNUMBER(D9)),ROUND(F9*0.012*D9*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 9,
            "style": "ctr"
          },
          {
            "v": "solcey.com",
            "style": "td"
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
            "v": "SOLCEY SUPPLEMENT",
            "style": "td"
          },
          {
            "v": "膳食补充剂/舌下喷雾·套装",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify",
            "style": "ctr"
          },
          {
            "v": 8,
            "style": "ctr"
          },
          {
            "v": 3.97,
            "style": "price"
          },
          {
            "v": 119.91,
            "style": "price"
          },
          {
            "v": "非真实AOV；products.json 变体均价估算（ALS 均价约 $88.24，中低置信）",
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
            "v": "自营 DTC；SKU 含 Shipping Protection 与多档套装，实际核心品约 3~4 个",
            "style": "td"
          },
          {
            "v": "待补：224 条在投广告说明在买量，但无实测流量与营收",
            "style": "tbd"
          },
          {
            "v": "低中（SKU/广告实测；流量与合规待补）",
            "style": "tbd"
          },
          {
            "v": "未知→待补证",
            "style": "pass"
          },
          {
            "v": "补充剂赛道需先过 GMP/第三方检测与功效话术审查；8 SKU 中运费险与多档套装是 AOV 手段，可复用结构",
            "style": "td"
          },
          {
            "v": "中低（合规前置）",
            "style": "ctr"
          },
          {
            "v": "最低价 $3.97 为运费险/加购项，非独立商品；与同批 Metabole/Orvi 同属高广告补充剂模式",
            "style": "td"
          },
          {
            "v": "https://solcey.com/products/x2-solcey",
            "link": "https://solcey.com/products/x2-solcey",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(F10),ISNUMBER(D10)),ROUND(F10*0.012*D10*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(F10),ISNUMBER(D10)),ROUND(F10*0.012*D10*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 10,
            "style": "ctr"
          },
          {
            "v": "getorvi.com",
            "style": "td"
          },
          {
            "v": "2026-03（ALS）",
            "style": "td"
          },
          {
            "v": 120.42,
            "style": "price"
          },
          {
            "v": 7,
            "style": "ctr"
          },
          {
            "v": "待补",
            "style": "tbd"
          },
          {
            "v": "ALS 未显示 SimilarWeb 月访问，标待补",
            "style": "tbd"
          },
          {
            "v": "Orvi",
            "style": "td"
          },
          {
            "v": "体重管理补充剂",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy（products.json 本轮未通，SKU 与均价按 ALS 口径）",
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
            "v": "待核",
            "style": "tbd"
          },
          {
            "v": "待核",
            "style": "tbd"
          },
          {
            "v": "ALS 披露平均售价约 US$120.42（非真实AOV，中低置信）",
            "style": "ctr"
          },
          {
            "v": "53 条 Meta 广告（含在投与历史）",
            "style": "ctr"
          },
          {
            "v": "是（2026-03）",
            "style": "ctr"
          },
          {
            "v": "自营 DTC；Weight Loss 高监管类目",
            "style": "td"
          },
          {
            "v": "待补：无实测流量、评论或销量",
            "style": "tbd"
          },
          {
            "v": "低（SKU与价格仅 ALS 快照，本轮接口未复核）",
            "style": "ctr"
          },
          {
            "v": "不通过（Weight Loss 合规）",
            "style": "fail"
          },
          {
            "v": "不进入体重管理功效宣称；仅作为「7 SKU 高客单 $120 结构」的负面参考",
            "style": "td"
          },
          {
            "v": "低",
            "style": "ctr"
          },
          {
            "v": "products.json 本轮返回非有效商品数据；SKU=7 与均价 $120.42 均来自 AdLibrarySpy 2026-12 快照，待复核",
            "style": "td"
          },
          {
            "v": "https://getorvi.com/",
            "link": "https://getorvi.com/",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(F11),ISNUMBER(D11)),ROUND(F11*0.012*D11*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(F11),ISNUMBER(D11)),ROUND(F11*0.012*D11*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 11,
            "style": "ctr"
          },
          {
            "v": "designrules.co",
            "style": "td"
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
            "v": "Design Rules Co.（Metroboard）",
            "style": "td"
          },
          {
            "v": "家居装饰/实时地铁地图·交通卡牌",
            "style": "td"
          },
          {
            "v": "D1 Kickstarter 项目官方站 + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify",
            "style": "ctr"
          },
          {
            "v": 9,
            "style": "ctr"
          },
          {
            "v": 10,
            "style": "price"
          },
          {
            "v": 269,
            "style": "price"
          },
          {
            "v": "非真实AOV；products.json 变体均价估算（含 $10 卡牌拉低均值，中低置信）",
            "style": "ctr"
          },
          {
            "v": "付费投放状态待核",
            "style": "tbd"
          },
          {
            "v": "是（最早商品 2025-10-29）",
            "style": "ctr"
          },
          {
            "v": "仅品牌官方站；D1 记录 Metroboard 众筹 $1,008,749 / 5,764 支持者",
            "style": "td"
          },
          {
            "v": "中低（众筹已验证需求）：$1.0M 众筹为历史一次性收入，不等于站点持续销量；站点流量/评论待补",
            "style": "tbd"
          },
          {
            "v": "中高（SKU/价格/众筹实测；站点流量与复购待补）",
            "style": "tbd"
          },
          {
            "v": "未知→待补证",
            "style": "pass"
          },
          {
            "v": "D1→D4 联动首选：9 SKU 围绕「城市交通数据艺术」做城市扩展包与替换件，用内容 SEO/GEO 承接众筹长尾；须核城市交通 API 授权与地图合规",
            "style": "td"
          },
          {
            "v": "中",
            "style": "ctr"
          },
          {
            "v": "城市交通 API 授权依赖、地图/数据合规是硬约束；不可直接复制城市线路数据",
            "style": "td"
          },
          {
            "v": "https://designrules.co/products/metroboard-a-mid-century-live-subway-map",
            "link": "https://designrules.co/products/metroboard-a-mid-century-live-subway-map",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(F12),ISNUMBER(D12)),ROUND(F12*0.012*D12*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(F12),ISNUMBER(D12)),ROUND(F12*0.012*D12*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 12,
            "style": "ctr"
          },
          {
            "v": "pixelmug.com",
            "style": "td"
          },
          {
            "v": "待核（最早商品 2025-06-03）",
            "style": "tbd"
          },
          {
            "v": 139.2,
            "style": "price"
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
            "v": "智能生活/AI像素杯",
            "style": "td"
          },
          {
            "v": "D1 Kickstarter 项目官方站 + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify",
            "style": "ctr"
          },
          {
            "v": 5,
            "style": "ctr"
          },
          {
            "v": 109,
            "style": "price"
          },
          {
            "v": 200,
            "style": "price"
          },
          {
            "v": "非真实AOV；3款商品变体均价估算（中低置信）",
            "style": "ctr"
          },
          {
            "v": "付费投放状态待核",
            "style": "tbd"
          },
          {
            "v": "是（最早商品 2025-06-03）",
            "style": "ctr"
          },
          {
            "v": "仅品牌官方站（美国仓）；D1 记录众筹 $296,736 / 2,826 支持者",
            "style": "td"
          },
          {
            "v": "低中（众筹已验证需求）：$296.7K 众筹为历史收入；站流量/评价/出货完成率待补",
            "style": "tbd"
          },
          {
            "v": "中高（SKU/价格/众筹实测；站点流量与履约待补）",
            "style": "tbd"
          },
          {
            "v": "未知→待补证",
            "style": "pass"
          },
          {
            "v": "3 SKU 极窄结构适合「主机 + 替换杯盖/充电底座 + 礼品包装」延伸，补齐众筹后长尾；先核交付口碑与固件/售后能力",
            "style": "td"
          },
          {
            "v": "中",
            "style": "ctr"
          },
          {
            "v": "S1 Pro 商品名仍挂 Pre-Order，需核是否实际发货；电子杯具涉及电池与食品接触材料合规",
            "style": "td"
          },
          {
            "v": "https://pixelmug.com/products/pixelmug-p1",
            "link": "https://pixelmug.com/products/pixelmug-p1",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(F13),ISNUMBER(D13)),ROUND(F13*0.012*D13*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(F13),ISNUMBER(D13)),ROUND(F13*0.012*D13*1.3,0),\"待补\")",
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
      "filter": "A1:AA13",
      "columns": {
        "A": 7,
        "B": 28,
        "C": 34,
        "D": 15,
        "E": 10,
        "F": 16,
        "G": 40,
        "H": 34,
        "I": 30,
        "J": 34,
        "K": 30,
        "L": 10,
        "M": 14,
        "N": 14,
        "O": 42,
        "P": 26,
        "Q": 26,
        "R": 52,
        "S": 52,
        "T": 30,
        "U": 24,
        "V": 62,
        "W": 18,
        "X": 56,
        "Y": 46,
        "Z": 18,
        "AA": 18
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
            "v": "流量月份与来源",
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
            "v": "2024-09（ALS，略早于2年窗口约3个月）/ 现售商品均 2026-07-03 起",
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
            "v": "膳食补充剂/牛至油·黑籽油·锡兰肉桂",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy + crxstats 扩展快照 + products.json + Amazon",
            "style": "ctr"
          },
          {
            "v": "Shopify",
            "style": "ctr"
          },
          {
            "v": 9,
            "style": "ctr"
          },
          {
            "v": 39.99,
            "style": "price"
          },
          {
            "v": 119.99,
            "style": "price"
          },
          {
            "v": "非真实AOV；products.json 变体均价 $77.77（ALS 均价 $72.40，中低置信）",
            "style": "ctr"
          },
          {
            "v": "3,420 条在投 Meta 广告",
            "style": "ctr"
          },
          {
            "v": "边界（店铺超2年3个月，但3款现售商品均近2年新上）",
            "style": "ctr"
          },
          {
            "v": "自营 DTC + Amazon 品牌旗舰店（牛至类 #1，4.2★/17,614~18,938 评论）+ eBay 第三方跟卖",
            "style": "td"
          },
          {
            "v": "极高：18.1M~25.5M 月访问、3,420 广告；Amazon 主 listing 17K+ 评论，是「3 SKU 跑出大类目第一」的最强实证",
            "style": "td"
          },
          {
            "v": "高（流量/SKU/Amazon评论实测；DTC 真实订单未公开）",
            "style": "ctr"
          },
          {
            "v": "不通过（已形成品牌与评论壁垒）",
            "style": "fail"
          },
          {
            "v": "最重要的结构性启示：3 SKU + 复购耗材 + 单成分清晰命名即可做到极大体量；新入局需避开同成分正面竞争，改做剂量与第三方检测透明化",
            "style": "td"
          },
          {
            "v": "高（已验证）/ 低（同款再入）",
            "style": "ctr"
          },
          {
            "v": "Amazon 差评集中「颗粒比预期小/价格偏高」「气味与口味」「不是真锡兰肉桂」「胃部不适」，可作为反向切口",
            "style": "td"
          },
          {
            "v": "https://resilia.shop/products/resilia-oil-of-oregano-softgels",
            "link": "https://resilia.shop/products/resilia-oil-of-oregano-softgels",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(F2),ISNUMBER(D2)),ROUND(F2*0.012*D2*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(F2),ISNUMBER(D2)),ROUND(F2*0.012*D2*1.3,0),\"待补\")",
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
            "v": "待核（最早商品 2024-06-19，早于2年窗口约6个月）",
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
            "v": "Neck Hammock",
            "style": "td"
          },
          {
            "v": "颈部放松/理疗小工具",
            "style": "td"
          },
          {
            "v": "GemPages 单品店榜单 + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify",
            "style": "ctr"
          },
          {
            "v": 38,
            "style": "ctr"
          },
          {
            "v": 12.99,
            "style": "price"
          },
          {
            "v": 69.99,
            "style": "price"
          },
          {
            "v": "非真实AOV；products.json 变体均价估算（中低置信）",
            "style": "ctr"
          },
          {
            "v": "付费投放状态待核",
            "style": "tbd"
          },
          {
            "v": "窗口外（2024-06 首批商品）",
            "style": "ctr"
          },
          {
            "v": "仅品牌官方站；单品店榜单常青样本",
            "style": "td"
          },
          {
            "v": "待补：无实测流量与销量",
            "style": "tbd"
          },
          {
            "v": "中低（SKU/价格实测；创建时间仅以最早商品为下限）",
            "style": "ctr"
          },
          {
            "v": "未知→待补证（窗口外，仅对照）",
            "style": "pass"
          },
          {
            "v": "10 SKU 以 1 个主品 + 9 个筋膜球/配件扩 AOV，是「单品店第二曲线」结构参考",
            "style": "td"
          },
          {
            "v": "中（结构参考）",
            "style": "ctr"
          },
          {
            "v": "不纳入近2年主榜，仅作单品→多SKU扩展对照",
            "style": "td"
          },
          {
            "v": "https://neckhammock.com/products/the-original-neck-hammock",
            "link": "https://neckhammock.com/products/the-original-neck-hammock",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(F3),ISNUMBER(D3)),ROUND(F3*0.012*D3*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(F3),ISNUMBER(D3)),ROUND(F3*0.012*D3*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 3,
            "style": "ctr"
          },
          {
            "v": "dripsie.com",
            "style": "td"
          },
          {
            "v": "待核（最早商品 2019-09-02）",
            "style": "tbd"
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
            "v": "暂无 SimilarWeb 实测，标待补",
            "style": "tbd"
          },
          {
            "v": "Dripsie",
            "style": "td"
          },
          {
            "v": "厨房/水槽滤网",
            "style": "td"
          },
          {
            "v": "GemPages 单品店榜单 + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify",
            "style": "ctr"
          },
          {
            "v": 10,
            "style": "ctr"
          },
          {
            "v": 13.95,
            "style": "price"
          },
          {
            "v": 23.95,
            "style": "price"
          },
          {
            "v": "非真实AOV；10 个变体均价估算（中低置信）",
            "style": "ctr"
          },
          {
            "v": "付费投放状态待核",
            "style": "tbd"
          },
          {
            "v": "窗口外（2019 首批商品，老站常青样本）",
            "style": "ctr"
          },
          {
            "v": "仅品牌官方站；极低 SKU 长周期运营",
            "style": "td"
          },
          {
            "v": "待补：无实测流量与销量",
            "style": "tbd"
          },
          {
            "v": "中低（SKU/价格实测；创建时间仅以最早商品为下限）",
            "style": "ctr"
          },
          {
            "v": "未知→待补证（窗口外，仅对照）",
            "style": "pass"
          },
          {
            "v": "1 个产品 × 10 个变体、低客单 $13.95–23.95 长跑 7 年，说明超窄 SKU 可长期存在，但依赖复购/低价与自然流量",
            "style": "td"
          },
          {
            "v": "低（老站对照）",
            "style": "ctr"
          },
          {
            "v": "不纳入近2年主榜",
            "style": "td"
          },
          {
            "v": "https://dripsie.com/products/dripsie-sink-strainer",
            "link": "https://dripsie.com/products/dripsie-sink-strainer",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(F4),ISNUMBER(D4)),ROUND(F4*0.012*D4*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(F4),ISNUMBER(D4)),ROUND(F4*0.012*D4*1.3,0),\"待补\")",
            "style": "calc"
          }
        ],
        [
          {
            "v": 4,
            "style": "ctr"
          },
          {
            "v": "tankfightgear.myshopify.com",
            "style": "td"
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
            "v": "Vita Blend",
            "style": "td"
          },
          {
            "v": "小家电/6刀便携榨汁机（分类与商品不符）",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy + .myshopify.com 公开索引 + products.json",
            "style": "ctr"
          },
          {
            "v": "Shopify 原生域名",
            "style": "ctr"
          },
          {
            "v": 6,
            "style": "ctr"
          },
          {
            "v": "$4,741.82",
            "style": "tbd"
          },
          {
            "v": "$5,581.13",
            "style": "tbd"
          },
          {
            "v": "标价 $4,741–5,581 明显偏离便携榨汁机合理价带，疑似测试/异常站，不折算客单价",
            "style": "ctr"
          },
          {
            "v": "投放状态待核",
            "style": "tbd"
          },
          {
            "v": "是（但作为异常站剔除主榜）",
            "style": "ctr"
          },
          {
            "v": "无第三方正规供给与买家评价可核",
            "style": "td"
          },
          {
            "v": "待补且异常：1 SKU、分类标 Small Kitchen Appliances、所在地标佛得角、报价近 $5,000",
            "style": "tbd"
          },
          {
            "v": "低（异常样本）",
            "style": "ctr"
          },
          {
            "v": "不通过（异常/疑似测试站）",
            "style": "fail"
          },
          {
            "v": "剔除，不作为选品或定价参考；提醒后续采集需设价格合理性与品牌一致性过滤",
            "style": "td"
          },
          {
            "v": "—",
            "style": "ctr"
          },
          {
            "v": "典型 myshopify 公开索引噪音，写入规则作为排除项",
            "style": "td"
          },
          {
            "v": "https://tankfightgear.myshopify.com/products/6-blade-portable-blender",
            "link": "https://tankfightgear.myshopify.com/products/6-blade-portable-blender",
            "style": "link"
          },
          {
            "f": "=IF(AND(ISNUMBER(F5),ISNUMBER(D5)),ROUND(F5*0.012*D5*0.7,0),\"待补\")",
            "style": "calc"
          },
          {
            "f": "=IF(AND(ISNUMBER(F5),ISNUMBER(D5)),ROUND(F5*0.012*D5*1.3,0),\"待补\")",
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
      "filter": "A1:AA5",
      "columns": {
        "A": 7,
        "B": 28,
        "C": 36,
        "D": 16,
        "E": 10,
        "F": 16,
        "G": 40,
        "H": 30,
        "I": 30,
        "J": 34,
        "K": 20,
        "L": 10,
        "M": 14,
        "N": 14,
        "O": 42,
        "P": 26,
        "Q": 30,
        "R": 52,
        "S": 52,
        "T": 30,
        "U": 26,
        "V": 62,
        "W": 18,
        "X": 56,
        "Y": 46,
        "Z": 18,
        "AA": 18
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
            "v": "运行时间",
            "style": "td"
          },
          {
            "v": "2026-12-23 14:49",
            "style": "note"
          }
        ],
        [
          {
            "v": "近2年窗口",
            "style": "td"
          },
          {
            "v": "2024-12-23 ~ 2026-12-23（近2年创建或首批商品上架）；同时看店铺 Created（ALS/Storeleads DNS+WHOIS 近似）与 products.json 最早商品 created_at（日精度）",
            "style": "note"
          }
        ],
        [
          {
            "v": "用户指定来源1核验",
            "style": "td"
          },
          {
            "v": "https://storeleads.app/reports/shopify/US/top-stores：2026-12-18 更新，美国 1,419,438 家 Shopify 店；免费 Top5 均为 Barnes & Noble、EA、Levi's、Wendy's、QVC 等大站，不含 SKU 数、创建时间仅近似，无法直接筛 ≤10 SKU。其「New Shopify Stores」与地区/类目/App 免费页可补创建时间，作为交叉验证源。",
            "style": "note"
          }
        ],
        [
          {
            "v": "用户指定来源2核验",
            "style": "td"
          },
          {
            "v": "https://sellercenter.io/top-shopify-stores/cn：2026-12-22 更新，全球 Top100 Shopify 站，仅公开月浏览量与社媒，不含 SKU 数与创建时间，头部如 Ign/Gymshark/Stanford 亦非小站；作为店铺发现入口，不单独作为 ≤10 SKU 证据。",
            "style": "note"
          }
        ],
        [
          {
            "v": "主力发现路径",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy 公开店铺目录（https://adlibraryspy.com/zh/stores，含 Created、SimilarWeb 月访问、商品数、Meta 广告）+ site:*.myshopify.com 公开索引 公开索引 + GemPages 单品店榜单 + D1/D2/D3 已核实候选反向找站。",
            "style": "note"
          }
        ],
        [
          {
            "v": "SKU 核验口径",
            "style": "td"
          },
          {
            "v": "以 https://<domain>/products.json?limit=250 返回 products 数组长度为准（产品 SKU 数，非变体数），另记录 variants 总数；本轮共核验候选 64 个域名，接口可读 44 个，其中 ≤10 SKU 共 20 个，近2年主榜 12 个、边界对照 4 个、其余为重复镜像或窗口外样本。",
            "style": "note"
          }
        ],
        [
          {
            "v": "创建时间口径",
            "style": "td"
          },
          {
            "v": "两层证据并列：① AdLibrarySpy/Storeleads 的 Created（DNS+WHOIS 启发式，月精度，非 Shopify 后台开户日）；② products.json 最早商品 created_at（日精度，代表公开上架下限）。两者不一致时如实并列，不取单一值冒充精确开店日。",
            "style": "note"
          }
        ],
        [
          {
            "v": "预估流量口径",
            "style": "td"
          },
          {
            "v": "优先引用 AdLibrarySpy 展示的 SimilarWeb 精确域名月访问（标注月份与环比）；未测得流量一律填「待补」，绝不写 0 或编造。SimilarWeb 为面板估算，方向可靠、绝对值非后台真实访问。",
            "style": "note"
          }
        ],
        [
          {
            "v": "客单价口径",
            "style": "td"
          },
          {
            "v": "独立站真实 AOV 不公开。本表按 products.json 全站变体价格均值估算，明确标「非真实AOV」与中低置信；非 USD 站（aqualo.store 阿根廷比索、voltrax.store 巴基斯坦卢比）与异常报价站标「待补（原币）」，不臆造汇率折算。",
            "style": "note"
          }
        ],
        [
          {
            "v": "销售体量代理公式",
            "style": "td"
          },
          {
            "v": "Z/AA 列「月销代理区间」= 预估月流量 × 1.2%（DTC 中位转化率代理假设）× 客单价估算 × [0.7, 1.3]；仅在流量与客单价均为数字时计算，否则返回「待补」。这是横向比较用的低置信代理，不是店铺报告营收，不可用于保本 CPA。",
            "style": "note"
          }
        ],
        [
          {
            "v": "风险与排除规则",
            "style": "td"
          },
          {
            "v": "异常高价（如 tankfightgear $4.7K 便携榨汁机）、分类与商品不符、无评价无流量的 myshopify 演示站/测试站，单列异常对照，不入主榜；品牌授权不明的第三方转售（nydcrv-yr）、高风险功效宣称（getorvi、caadrl、aqualo）直接判不通过。",
            "style": "note"
          }
        ],
        [
          {
            "v": "本轮受限项",
            "style": "td"
          },
          {
            "v": "AdLibrarySpy 公开页在批量读取时触发限流/Cloudflare，部分店铺（solcey/getorvi 等）缺 SimilarWeb 流量；本机 curl 批量抓商品页评论触发 local_rate_limited，商品页 JSON-LD 评论数未取得，统一标「待补」，改用 Amazon/Trustpilot 公开评论做口碑代理。",
            "style": "note"
          }
        ],
        [
          {
            "v": "与 D1-D3 的交叉印证",
            "style": "td"
          },
          {
            "v": "D1 众筹 → D4 官方站：pixelmug（3 SKU）、designrules（9 SKU）承接已验证需求；D2 亚马逊增长 → D4 小站：resilia（3 SKU，牛至类 #1）、metabolae（7 SKU）印证「少 SKU + 高复购/高投放」；D3 长期投流 → D4：resilia 3,420 条在投广告，是少 SKU 也能长期买量的反例与实证。",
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
      "filter": "A1:B14",
      "columns": {
        "A": 26,
        "B": 130
      }
    }
  ]
};
