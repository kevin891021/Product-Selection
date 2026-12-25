import { writeFileSync, mkdirSync } from "node:fs";
import { RUN_TIME, WINDOW, KEYWORDS, ROWS, EDGE, GATES } from "./data_d5.mjs";

const BASE = "D:/workbuddy/2026-12-23-09-10-06/.d5_run";
const OUT = `${BASE}/data`;
mkdirSync(OUT, { recursive: true });
const MAIN = "D5-Etsy类平台TOP10";
const HI = "高客单价≥$200或€200";
const ENTRY = "入局评估";
const EDGE_SHEET = "边界对照与异常站";
const LAST = ROWS.length + 1;
const ELAST = EDGE.length + 1;

function csv(s) {
  if (s == null) return "";
  const t = String(s);
  return /[",\r\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
}

const HEAD = ["排名", "重点查看", "产品", "平台", "店铺名", "店铺国家/发货地", "关键词命中",
  "日期（上架/开店）", "客单价/产品单价", "币种", "销量/销售额代理", "评论数", "徽章/销量证据",
  "热度代理口径", "热度三档判定", "是否≥$200/€200", "近2年窗口判定", "独立站销售情况",
  "销售体量估算", "置信度", "可入局判定", "入局方向", "成长可能性", "备注", "产品链接"];

function rowOf(r, i) {
  return [i, "重点查看", r.product, r.platform, r.shop, r.country, r.kw, r.date,
    r.price, r.currency, r.sales, r.reviews, r.badge, r.heatCal, "过门槛", r.judge200,
    r.window, r.indie, r.volume, r.confidence, r.entry, r.direction, r.growth, r.note, r.link];
}

writeFileSync(`${OUT}/D5_主榜.csv`, "﻿" + [HEAD.join(","),
  ...ROWS.map((r, i) => rowOf(r, i + 1).map(csv).join(","))].join("\r\n") + "\r\n", "utf8");
writeFileSync(`${OUT}/D5_边界对照.csv`, "﻿" + [HEAD.join(","),
  ...EDGE.map((r, i) => rowOf(r, i + 1).map(csv).join(","))].join("\r\n") + "\r\n", "utf8");

const STYLES = {
  th: { bold: true, fill: "#4472C4", color: "#FFFFFF", align: "center", valign: "center", wrap: true, border: { bottom: "thin" } },
  title: { bold: true, size: 14, color: "#2F5597" },
  sub: { bold: true, size: 12, color: "#2F5597" },
  td: { valign: "top", wrap: true },
  ctr: { align: "center", valign: "top", wrap: true },
  num: { format: "#,##0", align: "right", valign: "top" },
  price: { format: "#,##0.00", align: "right", valign: "top" },
  calc: { format: "#,##0", align: "right", valign: "top", fill: "#F2F2F2" },
  link: { color: "#0563C1", underline: true, wrap: true, valign: "top" },
  note: { wrap: true, valign: "top" },
  pass: { fill: "#E2EFDA", color: "#375623", valign: "top", wrap: true },
  fail: { fill: "#FCE4D6", color: "#833C0C", valign: "top", wrap: true },
  star: { bold: true, fill: "#E2EFDA", color: "#375623", align: "center", valign: "top" },
};
// v1.7.0：缺失 "/" 不加底色、不带背景
function cell(v, kind = "td") {
  if (v == null) return null;
  if (typeof v === "object") return v;
  return { v, style: kind };
}

function buildTable(rowsData) {
  const header = HEAD.map((h) => ({ v: h, style: "th" }));
  return [header, ...rowsData.map((r, i) => rowOf(r, i + 1).map((v, c) => {
    if (c === 1) return { v, style: "star" };
    if (c === 0 || c === 3 || c === 6 || c === 9 || c === 14 || c === 19 || c === 22) return cell(v, "ctr");
    if (c === 8) return cell(v, typeof v === "number" ? "price" : "ctr");
    if (c === 11) return cell(v, typeof v === "number" ? "num" : "ctr");
    if (c === 24) return v && v !== "/" ? { v, link: v, style: "link" } : cell("/", "ctr");
    if (c === 20) return { v, style: /^不通过/.test(v) ? "fail" : "pass" };
    if (c === 15) return { v, style: /^是/.test(String(v)) ? "pass" : /^否/.test(String(v)) ? "fail" : "ctr" };
    return cell(v, "td");
  }))];
}

// 达标筛选
const HI_HEAD = ["产品", "客单价/产品单价", "币种", "口径", "来源", "是否≥$200/€200", "备注"];
const hiRows = ROWS.map((r) => [r.product, r.price, r.currency,
  r.currency.includes("USD") ? "收入代理（收入÷销量）" : "平台本地化快照价",
  r.heatCal.includes("EtsyHunt") ? "EtsyHunt 榜单" : "Etsy 产品页快照", r.judge200, r.note]);

// 入局评估（3 组）
const ENTRY_HEAD = ["产品组", "独立站是否在售", "销售体量估算", "需求可迁移", "进入位置可解释", "实现能力",
  "单位经济与资源", "可入局判定", "入局方向", "最低成本验证", "成功条件", "停止条件", "dropshipping框架打分", "置信度", "备注"];
const entryRows = [
  ["定制皮革包（Leatherfarmdesign/lePelou/Londo）", "是：Saddleback Leather、Satchel & Page 等真皮包独立站成熟",
    "Etsy 店铺 4,652~30,410 评；促销价带 SGD 191~349（快照）", "通过：差旅/礼赠需求真实且跨区",
    "通过：刻字礼赠（伴郎团/父亲节）+ 轻量差旅位可解释", "通过：广州/泉州箱包产业带全粒面+刻字成熟",
    "未知：SGD 未核实汇率、landed cost/退货率未取得", "通过（条件性）",
    "小规模验证后再尝试：切「刻字礼赠 + 轻量差旅」位，3 款 SKU 先投 Etsy+独立站双轨测转化，避开 30k 评大店白牌位",
    "3 款打样 SKU 小批量上架测点击/转化", "周转化达类目基线且退货 <10%", "4 周 CPA > 毛利 60% 或退货 >15%",
    "毛利中高/重量高（大包抛货）⚠️/退货风险中（尺寸预期）/供应商可靠性高（产业带成熟）/营销角度：礼赠场景内容+刻字个性化", "中", "lePelou 高价带的意大利叙事是壁垒，国内做平替不做同款"],
  ["宠物定制肖像（JesseHotshoePhoto 及独立站群）", "是：RomaLenaArt.com、moeart.cc、WarmPawelle 独立站实证",
    "EtsyHunt：总销 3,470 / 收入 $67,422（代理）；WarmPawelle 独立站 4.96★/46 评在营",
    "通过：宠物纪念/礼赠需求真实（上轮宠物定制调研）", "通过：拟人化/复古风格+人宠同框+装裱套装提客单",
    "通过：画师外包+POD 装裱链路成熟", "未知：定制产能爬坡与返工成本未取得", "未知",
    "小规模验证后再尝试：避开 $19 低价肖像价格战，先测「拟人复古 + 装裱套装」$69~129 价位带",
    "2 个风格 × 50 单小批量投放", "套装客单 ≥$69 且返工率 <10%", "返工率 >20% 或 CPA > 毛利 60% 连续 4 周",
    "毛利高/重量低/退货低（定制件）/供应商可靠性中（画师产能）/营销角度：TikTok 开箱+纪念场景内容", "中", "WarmPawelle 独立站打法（免运门槛+套装折扣）可直接参考"],
  ["婚庆手捧花（MerciGarden/VictoriaSilk/TheFauxBouquets/FeltnFings）", "是：Rinlong、Ling's Moment 等（上轮手捧花调研已核）",
    "Etsy 店铺 2,725~50.1k sales；评论 173~1,883", "通过：婚庆刚需（上轮 The Knot 口径已证）",
    "通过：色系套装 + 色卡/防压包装信任层（上轮结论）", "通过：义乌/潮州仿真花产业带成熟",
    "未知：色差退货率与 landed cost 是生死变量（上轮反证情景 ROAS 4.16）", "通过（条件性）",
    "小规模验证后再尝试：按上轮结论做色系套装+色卡寄样；可叠加 TheFauxBouquets 的「租赁抵扣」模式降低尝试门槛",
    "1 色系 × 50 套试点（含色卡）", "色差退货 <15% 且套装客单 $199~299 达标", "退货 >25% 或 CPA > 毛利 60% 连续 4 周",
    "毛利高/重量低/退货风险高（色差）⚠️/供应商可靠性高（产业带）/营销角度：真实婚礼 UGC+教程内容", "中", "MerciGarden 证明中国直发已规模化，入局须走信任层差异不打价格战"],
];

const sum = [];
sum.push([{ v: `D5 Etsy 类平台 · 关键词定向验证跑批（${RUN_TIME}）`, style: "title" }, null, null, null, null]);
sum.push([{ v: "本轮关键词", style: "th" }, { v: KEYWORDS, style: "note" }, { v: "近2年窗口", style: "th" }, { v: WINDOW, style: "ctr" }, null]);
sum.push([{ v: "热度代理三档", style: "th" }, { v: "评论≥50 或畅销/Star Seller 徽章或公开销量≥100 → 入表+重点查看；不过门槛不需要；无代理数据不入表（批次 README「热度待补」）", style: "note" }, null, null, null]);
sum.push([{ v: "缺失与表达", style: "th" }, { v: "缺失只写 /（无背景无底色）；置信度只写高/中/低；入局方向=判定×置信度清晰建议", style: "note" }, { v: "Sheet 结构", style: "th" }, { v: "汇总/主榜/达标筛选/入局评估/边界对照；无「说明与待补」", style: "ctr" }, null]);
sum.push([]);
sum.push([{ v: "一、关键词与热度门槛执行结果", style: "sub" }, null, null, null, null]);
sum.push([{ v: "指标", style: "th" }, { v: "数量", style: "th" }, { v: "明细", style: "th" }, null, null]);
for (const [k, v, d] of GATES) sum.push([{ v: k, style: "td" }, { v, style: "num" }, { v: d, style: "note" }, null, null]);
sum.push([]);
sum.push([{ v: "二、主榜量化指标", style: "sub" }, null, null, null, null]);
sum.push([{ v: "指标", style: "th" }, { v: "数值", style: "th" }, { v: "口径", style: "th" }, null, null]);
for (const [k, f, d] of [
  ["主榜产品数", `=COUNTA('${MAIN}'!C2:C${LAST})`, "热度过门槛 + 关键词命中"],
  ["「重点查看」标注数", `=COUNTIF('${MAIN}'!B2:B${LAST},"重点查看")`, "过门槛全部标注"],
  ["≥$200/€200 达标数", `=COUNTIF('${MAIN}'!P2:P${LAST},"是*")`, "阈值仅 USD/EUR 直接比较"],
  ["≥$200/€200 否", `=COUNTIF('${MAIN}'!P2:P${LAST},"否*")`, "USD 收入代理可判"],
  ["≥$200/€200 待判（/）", `=COUNTIF('${MAIN}'!P2:P${LAST},"/*")`, "SGD/GBP 未核实汇率不判"],
]) sum.push([{ v: k, style: "td" }, { f, style: "calc" }, { v: d, style: "note" }, null, null]);
sum.push([]);
sum.push([{ v: "关键结论", style: "sub" }, null, null, null, null]);
sum.push([{ v: "1", style: "ctr" }, { v: "三组关键词 10 个候选，9 个过热度门槛全部标「重点查看」——Etsy 各细分均有成熟高热供给，入局空档不在「有没有需求」而在信任层与套装结构", style: "note" }, null, null, null]);
sum.push([{ v: "2", style: "ctr" }, { v: "≥$200/€200：本轮唯一 USD 可判项为宠物肖像均价代理 $19.43（否）；SGD/GBP 项按规则不折算待判——高客单验证集中在皮革包（SGD 191~349 快照，约合 $140~260 待核实汇率后判）", style: "note" }, null, null, null]);
sum.push([{ v: "3", style: "ctr" }, { v: "入局方向（判定×置信度）：皮革包=小规模验证后再尝试（刻字礼赠位）；宠物肖像=小规模验证后再尝试（拟人复古+装裱套装避开 $19 价格战）；手捧花=小规模验证后再尝试（色系套装+色卡，衔接上轮结论）", style: "note" }, null, null, null]);

const spec = {
  sheets: [
    { name: "汇总", styles: STYLES, rows: sum },
    { name: MAIN, styles: STYLES, rows: buildTable(ROWS) },
    { name: HI, styles: STYLES, rows: [HI_HEAD.map((h) => ({ v: h, style: "th" })),
      ...hiRows.map((r) => r.map((v, c) => {
        if (c === 1) return cell(v, typeof v === "number" ? "price" : "ctr");
        if (c === 5) return { v, style: /^是/.test(String(v)) ? "pass" : /^否/.test(String(v)) ? "fail" : "ctr" };
        return cell(v, c === 2 || c === 4 ? "ctr" : "td");
      }))] },
    { name: ENTRY, styles: STYLES, rows: [ENTRY_HEAD.map((h) => ({ v: h, style: "th" })),
      ...entryRows.map((r) => r.map((v, c) => {
        if (c === 7) return { v, style: /^不通过/.test(v) ? "fail" : "pass" };
        return cell(v, [3, 4, 5, 6, 13].includes(c) ? "ctr" : "td");
      }))] },
    { name: EDGE_SHEET, styles: STYLES, rows: buildTable(EDGE) },
  ],
};

writeFileSync(`${BASE}/spec_d5.mjs`, "export default " + JSON.stringify(spec) + ";\n", "utf8");
console.log("spec written", ROWS.length, "main /", EDGE.length, "edge");
