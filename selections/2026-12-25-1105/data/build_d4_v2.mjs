import { writeFileSync, mkdirSync } from "node:fs";
import { RUN_TIME, WINDOW, KEYWORDS, STORES, EDGE, GATES } from "./data_d4_v2.mjs";

const BASE = "D:/workbuddy/2026-12-23-09-10-06/.d4_run_v2";
const OUT = `${BASE}/data`;
mkdirSync(OUT, { recursive: true });
const MAIN = "D4-全球≤10SKU主榜";
const EDGE_SHEET = "边界对照与异常站";
const HI = "高客单价≥$200或€200";
const ENTRY = "入局评估";
const LAST = STORES.length + 1;
const ELAST = EDGE.length + 1;

function csv(s) {
  if (s == null) return "";
  const t = String(s);
  return /[",\r\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
}

// v1.6.0 核心列 + 重点查看 + 币种 + 关键词命中 + ≥$200/€200 判定
const HEAD = ["排名", "重点查看", "域名", "国家/地区", "网站创建时间", "客单价", "币种", "SKU 数量",
  "预估流量", "流量月份与来源/证据", "是否≥$200/€200", "店铺/品牌", "主营类目", "关键词命中",
  "店铺来源渠道", "建站平台", "变体数", "价格下限", "价格上限", "客单价口径", "在投 Meta 广告",
  "近2年窗口判定", "独立站销售情况", "销售体量估算", "置信度", "可入局判定", "入局方向",
  "成长可能性", "备注", "产品链接", "月销代理下限USD", "月销代理上限USD"];

function rowOf(r, idx) {
  return [idx, r.flag || "/", r.domain, r.country, r.created, r.aov, r.currency, r.sku,
    r.traffic, r.trafficNote, r.judge200, r.brand, r.category, r.kw, r.source, r.platform,
    r.variants, r.priceLow, r.priceHigh, r.aovCaliber, r.ads, r.window, r.indie, r.volume,
    r.confidence, r.entry, r.direction, r.growth, r.note, r.link, "/", "/"];
}

// 可复算 CSV（缺失打 /）
writeFileSync(`${OUT}/D4_主榜.csv`, "﻿" + [HEAD.join(","),
  ...STORES.map((r, i) => rowOf(r, i + 1).map(csv).join(","))].join("\r\n") + "\r\n", "utf8");
writeFileSync(`${OUT}/D4_边界对照与异常站.csv`, "﻿" + [HEAD.join(","),
  ...EDGE.map((r, i) => rowOf(r, i + 1).map(csv).join(","))].join("\r\n") + "\r\n", "utf8");
writeFileSync(`${OUT}/D4_流量待补清单_见批次README.csv`, "﻿" + [["域名", "关键词命中", "产品数据", "流量缺口", "备注"].join(","),
  [["pixelmug.com", "家居/厨房用品", "3 SKU（窗口内）", "SimilarWeb/ALS 未取得", "主候选，流量取得后可入主榜"],
   ["dripsie.com", "家居/厨房用品", "1 SKU（窗口外）", "SimilarWeb/ALS 未取得", "窗口外"],
   ["trimmerboss.com", "工具/五金/户外", "5 SKU（窗口外）", "SimilarWeb/ALS 未取得", "窗口外"],
   ["neckhammock.com", "工具/五金/户外（边缘）", "10 SKU（窗口内）", "SimilarWeb/ALS 未取得", "品类边缘待定"]].map((r) => r.map(csv).join(","))].join("\r\n") + "\r\n", "utf8");

const STYLES = {
  th: { bold: true, fill: "#4472C4", color: "#FFFFFF", align: "center", valign: "center", wrap: true, border: { bottom: "thin" } },
  title: { bold: true, size: 14, color: "#2F5597" },
  sub: { bold: true, size: 12, color: "#2F5597" },
  td: { valign: "top", wrap: true },
  ctr: { align: "center", valign: "top", wrap: true },
  num: { format: "#,##0", align: "right", valign: "top" },
  price: { format: "$#,##0.00", align: "right", valign: "top" },
  calc: { format: "#,##0", align: "right", valign: "top", fill: "#F2F2F2" },
  link: { color: "#0563C1", underline: true, wrap: true, valign: "top" },
  tbd: { color: "#9C6500", fill: "#FFF2CC", align: "center", valign: "top" },
  note: { wrap: true, valign: "top" },
  pass: { fill: "#E2EFDA", color: "#375623", valign: "top", wrap: true },
  fail: { fill: "#FCE4D6", color: "#833C0C", valign: "top", wrap: true },
  star: { bold: true, fill: "#E2EFDA", color: "#375623", align: "center", valign: "top" },
};
function cell(v, kind = "td") {
  if (v == null) return null;
  if (typeof v === "object") return v;
  const s = v === "/" ? "tbd" : kind;
  return { v, style: s };
}

const header = HEAD.map((h) => ({ v: h, style: "th" }));
function buildTable(rowsData) {
  return [header, ...rowsData.map((r, i) => {
    const n = i + 2;
    const out = rowOf(r, i + 1).map((v, c) => {
      if (c === 1) return { v: v || "/", style: v === "重点查看" ? "star" : "tbd" };
      if (c === 0 || c === 7 || c === 16) return cell(v, "ctr");
      if (c === 5 || c === 17 || c === 18) return cell(v, typeof v === "number" ? "price" : "tbd");
      if (c === 8) return cell(v, typeof v === "number" ? "num" : "tbd");
      if (c === 29) return v && v !== "/" ? { v, link: v, style: "link" } : cell("/");
      if (c === 25) return { v, style: /^不通过/.test(v) ? "fail" : "pass" };
      if (c === 10) return { v, style: /^是/.test(String(v)) ? "pass" : /^否/.test(String(v)) ? "fail" : "tbd" };
      if ([3, 6, 13, 21, 24, 27].includes(c)) return cell(v, "ctr");
      return cell(v, "td");
    });
    out[30] = { f: `=IF(AND(ISNUMBER(I${n}),ISNUMBER(F${n})),ROUND(I${n}*0.012*F${n}*0.7,0),"/")`, style: "calc" };
    out[31] = { f: `=IF(AND(ISNUMBER(I${n}),ISNUMBER(F${n})),ROUND(I${n}*0.012*F${n}*1.3,0),"/")`, style: "calc" };
    return out;
  })];
}

// ---------- 入局评估 Sheet（dropshipping-product-research 框架） ----------
const ENTRY_HEAD = ["域名", "产品/定位", "独立站是否在售", "销售体量估算", "需求可迁移", "进入位置可解释",
  "实现能力", "单位经济与资源", "可入局判定", "入局方向", "最低成本验证", "成功条件", "停止条件",
  "dropshipping框架打分", "置信度", "备注"];
const entryRows = [
  ["voltrax.store", "VOLTRAX WiFi Mini UPS（1 SKU，PKR 2,399~5,299）", "是：自营 DTC voltrax.store",
    "ALS 估月销约 US$9.7K；SimilarWeb 22,353 月访问（+538%）", "通过：停电备电+户外 WiFi 是真实跨区需求（巴基斯坦场景验证）",
    "通过：白牌差评集中在接口不兼容/带不动/无说明书，「全接头+兼容清单+多语言说明书」可解释",
    "通过：深圳电源方案成熟，1688 同类公模充足",
    "未知：PKR 未核实汇率、landed cost/退货率/CPA 未取得（/）",
    "通过（条件性）", "不跟卖同款；切兼容性信任位，先卖线束配件验证；场景内容投 TikTok+SEO",
    "线束/接头配件包（低值低重）小批量投放测转化", "配件包 CTR/转化达类目基线且退货 <10%",
    "配件包投放 4 周 CPA > 毛利 60% 或退货 >15% 即停",
    "毛利中（电子件）/重量高（UPS 含电池，空运受限）⚠️/退货风险中/供应商可靠性高（公模成熟）/营销角度：停电场景内容+兼容清单 SEO",
    "中", "含电池运输与目的国认证（如 CE/FCC）需先核；本表不输出保本 CPA"],
  ["frywall.com", "Frywall 防溅挡板 + Brooklyn Griddle（7 SKU，$29~$263）", "是：自营 DTC + Amazon",
    "Amazon 3,514 评（4.1★）口碑代理；站内销量 /", "通过（对照）：厨房清洁痛点普适",
    "通过（对照）：Shark Tank 背书 + 单一痛点品",
    "通过（对照）：硅胶制品供应链成熟",
    "/（超出窗口不做单位经济）", "不通过（超出近2年窗口，仅作结构对照）",
    "结构启示：痛点品+尺寸矩阵+背书；新做需找窗口内新痛点品", "—", "—", "—",
    "毛利中高/重量低/退货低/供应商可靠性高/营销角度：演示型短视频", "中", "2026-11 扩煎盘线，SKU 已 7"],
];

// ---------- 高客单价 Sheet ----------
const HI_HEAD = ["域名", "产品/主营", "客单价/口径", "币种", "档位口径", "来源", "是否≥$200/€200", "备注"];
const hiRows = [
  ["voltrax.store", "迷你 UPS", "/", "PKR", "products.json 变体均价 3,782.33 PKR（区间 2,399~5,299）", "products.json 实抓", "/（PKR 未核实汇率不判）", "需已核实汇率后判"],
  ["frywall.com", "防溅挡板+煎盘", 49.96, "USD", "products.json 变体均价（27 变体，$29~$263）", "products.json 实抓", "否", "单件 Brooklyn Griddle+Set $263 达标，但客单价口径为否"],
  ["cheerble.com", "智能宠物玩具", "/", "USD", "/（截断不计算）", "products.json 实抓（截断）", "否（可见价 $14~$179）", "SKU>10 剔除，仅作对照"],
  ["muddymats.com", "宠物吸尘门垫", "/", "USD", "/（接口受阻）", "首页价 From $18.00", "否", "核验受阻"],
];

// ---------- 汇总 ----------
const sum = [];
const nextRow = () => sum.length + 1;
sum.push([{ v: `D4 全球 ≤10 SKU 小站 · 关键词定向验证跑批（${RUN_TIME}）`, style: "title" }, null, null, null, null]);
sum.push([{ v: "本轮关键词", style: "th" }, { v: KEYWORDS, style: "note" }, { v: "近2年窗口", style: "th" }, { v: WINDOW, style: "ctr" }, null]);
sum.push([{ v: "流量三档规则", style: "th" }, { v: ">3,000 入表并标「重点查看」；<3,000 不需要；无流量数据/抓取不到不入表，单列「流量待补」清单（批次 README）", style: "note" }, null, null, null]);
sum.push([{ v: "缺失值口径", style: "th" }, { v: "抓不到不标「待补」不编造，直接打 /（v1.6.0）", style: "note" }, { v: "Sheet 结构", style: "th" }, { v: "汇总/主榜/达标筛选/入局评估/边界对照；无「说明与待补」", style: "ctr" }, null]);
sum.push([]);
sum.push([{ v: "一、关键词与流量门槛执行结果", style: "sub" }, null, null, null, null]);
sum.push([{ v: "指标", style: "th" }, { v: "数量", style: "th" }, { v: "明细", style: "th" }, null, null]);
const gStart = nextRow();
for (const [k, v, d] of GATES) sum.push([{ v: k, style: "td" }, { v, style: "num" }, { v: d, style: "note" }, null, null]);
sum.push([]);
sum.push([{ v: "二、主榜量化指标", style: "sub" }, null, null, null, null]);
sum.push([{ v: "指标", style: "th" }, { v: "数值", style: "th" }, { v: "口径", style: "th" }, null, null]);
for (const [k, f, d] of [
  ["主榜站点数", `=COUNTA('${MAIN}'!C2:C${LAST})`, "仅流量>3,000 且 ≤10 SKU 且窗口内"],
  ["「重点查看」标注数", `=COUNTIF('${MAIN}'!B2:B${LAST},"重点查看")`, "流量>3,000 全部标注"],
  ["SKU 合计", `=SUM('${MAIN}'!H2:H${LAST})`, "products.json 产品条目数"],
  ["实测流量合计", `=SUM('${MAIN}'!I2:I${LAST})`, "SimilarWeb/ALS 同源实测"],
  ["≥$200/€200 达标数", `=COUNTIF('${MAIN}'!K2:K${LAST},"是*")`, "阈值仅 USD/EUR 直接比较"],
  ["≥$200/€200 待判数（/）", `=COUNTIF('${MAIN}'!K2:K${LAST},"/*")`, "PKR 未核实汇率不判"],
]) sum.push([{ v: k, style: "td" }, { f, style: "calc" }, { v: d, style: "note" }, null, null]);
sum.push([]);
sum.push([{ v: "三、边界对照与剔除", style: "sub" }, null, null, null, null]);
sum.push([{ v: "指标", style: "th" }, { v: "数值", style: "th" }, { v: "口径", style: "th" }, null, null]);
for (const [k, f, d] of [
  ["边界对照与异常站数", `=COUNTA('${EDGE_SHEET}'!C2:C${ELAST})`, "窗口外/SKU>10/停放/核验受阻，全部不入主榜"],
]) sum.push([{ v: k, style: "td" }, { f, style: "calc" }, { v: d, style: "note" }, null, null]);
for (const [k, v, d] of [
  ["其中 SKU>10 剔除", 2, "cheerble(≥19)、lickimat(30+)"],
  ["其中窗口外/停放/核验受阻", 4, "frywall(2017 窗口外)、scrubba(停放)、muddymats(Cloudflare)、dogsavant(404)"],
]) sum.push([{ v: k, style: "td" }, { v, style: "num" }, { v: d, style: "note" }, null, null]);
sum.push([]);
sum.push([{ v: "关键结论", style: "sub" }, null, null, null, null]);
sum.push([{ v: "1", style: "ctr" }, { v: "三组关键词共命中 12 个候选，过全部门槛进主榜的仅 voltrax.store 1 站（22,353 月访问 +538%，1 SKU Mini UPS）——新规则下主榜只留高置信样本", style: "note" }, null, null, null]);
sum.push([{ v: "2", style: "ctr" }, { v: "4 站因无 SimilarWeb/ALS 实测流量不入表（pixelmug 等，见批次 README 流量待补清单）；6 站因 SKU>10/域名停放/核验受阻剔除", style: "note" }, null, null, null]);
sum.push([{ v: "3", style: "ctr" }, { v: "本轮无 ≥$200/€200 达标样本：voltrax 为 PKR 未核实汇率不判，frywall/cheerble 均价低于 $200", style: "note" }, null, null, null]);

const spec = {
  styles: undefined,
  sheets: [
    { name: "汇总", styles: STYLES, rows: sum },
    { name: MAIN, styles: STYLES, rows: buildTable(STORES) },
    { name: HI, styles: STYLES, rows: [HI_HEAD.map((h) => ({ v: h, style: "th" })),
      ...hiRows.map((r) => r.map((v, c) => {
        if (c === 2) return cell(v, typeof v === "number" ? "price" : "tbd");
        if (c === 6) return { v, style: /^是/.test(String(v)) ? "pass" : /^否/.test(String(v)) ? "fail" : "tbd" };
        return cell(v, c === 3 || c === 4 ? "ctr" : "td");
      }))] },
    { name: ENTRY, styles: STYLES, rows: [ENTRY_HEAD.map((h) => ({ v: h, style: "th" })),
      ...entryRows.map((r) => r.map((v, c) => {
        if (c === 8) return { v, style: /^不通过/.test(v) ? "fail" : "pass" };
        return cell(v, [4, 5, 6, 7, 14].includes(c) ? "ctr" : "td");
      }))] },
    { name: EDGE_SHEET, styles: STYLES, rows: buildTable(EDGE) },
  ],
};

writeFileSync(`${BASE}/spec_d4_v2.mjs`, "export default " + JSON.stringify(spec) + ";\n", "utf8");
console.log("spec written", STORES.length, "main /", EDGE.length, "edge");
