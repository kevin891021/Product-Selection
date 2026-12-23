import { writeFileSync } from "node:fs";
import { RUN_TIME, WINDOW, SOURCES, STORES, EDGE, NOTES } from "./data_d4.mjs";

const OUT = "D:/workbuddy/2026-12-23-09-10-06/.d4_run/data";
const MAIN = "D4-近2年≤10SKU主榜";
const EDGE_SHEET = "边界对照与异常站";
const N = STORES.length; // 12
const LAST = N + 1;      // 13

function csv(s) {
  if (s == null) return "";
  const t = String(s);
  return /[",\r\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
}
function proxy(low, high, aov) {
  if (typeof low !== "number" || typeof aov !== "number") return "待补";
  return `$${Math.round(low * 0.012 * aov * 0.7).toLocaleString()}~$${Math.round(low * 0.012 * aov * 1.3).toLocaleString()} / 月（代理）`;
}

const HEAD = ["排名", "域名", "网站创建时间", "客单价", "SKU 数量", "预估流量", "流量月份与来源",
  "店铺/品牌", "主营类目", "店铺来源渠道", "建站平台", "变体数", "价格下限", "价格上限",
  "客单价口径", "在投 Meta 广告", "近2年窗口判定", "独立站销售情况", "销售体量估算",
  "置信度", "可入局判定", "入局方向", "成长可能性", "备注/待补", "产品链接",
  "月销代理下限USD", "月销代理上限USD"];

function rowOf(r, idx) {
  return [idx, r.domain, r.created, r.aov, r.sku, r.traffic, r.trafficNote,
    r.brand, r.category, r.source, r.platform, r.variants, r.priceLow, r.priceHigh,
    r.aovCaliber, r.ads, r.window, r.indie, r.volume, r.confidence, r.entry,
    r.direction, r.growth, r.note, r.link,
    typeof r.traffic === "number" && typeof r.aov === "number" ? Math.round(r.traffic * 0.012 * r.aov * 0.7) : "待补",
    typeof r.traffic === "number" && typeof r.aov === "number" ? Math.round(r.traffic * 0.012 * r.aov * 1.3) : "待补"];
}

// 可复算 CSV
{
  const lines = [HEAD.join(",")];
  STORES.forEach((r, i) => lines.push(rowOf(r, i + 1).map(csv).join(",")));
  writeFileSync(`${OUT}/D4_近2年≤10SKU主榜.csv`, "\uFEFF" + lines.join("\r\n") + "\r\n", "utf8");
}
{
  const lines = [HEAD.join(",")];
  EDGE.forEach((r, i) => lines.push(rowOf(r, i + 1).map(csv).join(",")));
  writeFileSync(`${OUT}/D4_边界对照与异常站.csv`, "\uFEFF" + lines.join("\r\n") + "\r\n", "utf8");
}
{
  const lines = [["项目", "内容"].join(",")];
  for (const [k, v] of NOTES) lines.push([k, v].map(csv).join(","));
  writeFileSync(`${OUT}/D4_说明与待补.csv`, "\uFEFF" + lines.join("\r\n") + "\r\n", "utf8");
}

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
  sumRow: { bold: true, fill: "#D9E2F3", border: { top: "thin" } },
  pass: { fill: "#E2EFDA", color: "#375623", valign: "top", wrap: true },
  fail: { fill: "#FCE4D6", color: "#833C0C", valign: "top", wrap: true },
};

function styleFor(v, kind = "td") {
  if (typeof v === "string" && /待补|待核|待核（/.test(v) && !/待补证/.test(v)) return "tbd";
  return kind;
}
function cell(v, kind = "td") {
  if (v == null) return null;
  if (typeof v === "object") return v;
  return { v, style: styleFor(v, kind) };
}

const header = HEAD.map((h) => ({ v: h, style: "th" }));
const mainRows = [header, ...STORES.map((r, i) => {
  const n = i + 2;
  const out = rowOf(r, i + 1).map((v, c) => {
    if (c === 0 || c === 4 || c === 11) return cell(v, "ctr");
    if (c === 3 || c === 12 || c === 13) return cell(v, typeof v === "number" ? "price" : "tbd");
    if (c === 5 || c === 25 || c === 26) return cell(v, typeof v === "number" ? "num" : "tbd");
    if (c === 24) return v ? { v, link: v, style: "link" } : null;
    if (c === 20) return { v, style: /^不通过/.test(v) ? "fail" : "pass" };
    if ([6, 9, 10, 14, 15, 16, 19, 22].includes(c)) return cell(v, "ctr");
    return cell(v, "td");
  });
  out[25] = { f: `=IF(AND(ISNUMBER(F${n}),ISNUMBER(D${n})),ROUND(F${n}*0.012*D${n}*0.7,0),"待补")`, style: "calc" };
  out[26] = { f: `=IF(AND(ISNUMBER(F${n}),ISNUMBER(D${n})),ROUND(F${n}*0.012*D${n}*1.3,0),"待补")`, style: "calc" };
  return out;
})];

const edgeRows = [header, ...EDGE.map((r, i) => {
  const n = i + 2;
  const out = rowOf(r, i + 1).map((v, c) => {
    if (c === 0 || c === 4 || c === 11) return cell(v, "ctr");
    if (c === 3 || c === 12 || c === 13) return cell(v, typeof v === "number" ? "price" : "tbd");
    if (c === 5 || c === 25 || c === 26) return cell(v, typeof v === "number" ? "num" : "tbd");
    if (c === 24) return v ? { v, link: v, style: "link" } : null;
    if (c === 20) return { v, style: /^不通过/.test(v) ? "fail" : "pass" };
    if ([6, 9, 10, 14, 15, 16, 19, 22].includes(c)) return cell(v, "ctr");
    return cell(v, "td");
  });
  out[25] = { f: `=IF(AND(ISNUMBER(F${n}),ISNUMBER(D${n})),ROUND(F${n}*0.012*D${n}*0.7,0),"待补")`, style: "calc" };
  out[26] = { f: `=IF(AND(ISNUMBER(F${n}),ISNUMBER(D${n})),ROUND(F${n}*0.012*D${n}*1.3,0),"待补")`, style: "calc" };
  return out;
})];

// 汇总
const sumRows = [];
const nextRow = () => sumRows.length + 1;
sumRows.push([{ v: `D4 Shopify ≤10 SKU 小站（近2年）汇总（${RUN_TIME}）`, style: "title" }, null, null, null, null]);
sumRows.push([{ v: "近2年窗口", style: "th" }, { v: WINDOW, style: "note" },
  { v: "SKU 口径", style: "th" }, { v: "products.json 产品数（非变体数）", style: "ctr" }, null]);
sumRows.push([{ v: "店铺来源", style: "th" },
  { v: "Storeleads US + Sellercenter CN（核验为头部大站，仅作发现入口）+ AdLibrarySpy + .myshopify.com 索引 + D1-D3 反向", style: "note" },
  { v: "流量口径", style: "th" }, { v: "SimilarWeb 精确域名月访问（未测标待补，不写0）", style: "ctr" }, null]);
sumRows.push([]);
const t1 = nextRow();
sumRows.push([{ v: "主榜量化指标（12 个近2年 ≤10 SKU 站）", style: "sub" }, null, null, null, null]);
sumRows.push([{ v: "指标", style: "th" }, { v: "数值", style: "th" }, { v: "说明", style: "th" }, null, null]);
sumRows.push(["主榜站点数", { f: `=COUNTA('${MAIN}'!B2:B${LAST})`, style: "calc" },
  { v: "已排除异常价格站、演示站、窗口外样本", style: "note" }, null, null]);
sumRows.push(["SKU 数量合计", { f: `=SUM('${MAIN}'!E2:E${LAST})`, style: "calc" },
  { v: "全站产品条目数求和，平均每站约 6 SKU", style: "note" }, null, null]);
sumRows.push(["SKU 数量均值", { f: `=AVERAGE('${MAIN}'!E2:E${LAST})`, style: "calc" },
  { v: "按产品数计，不含变体", style: "note" }, null, null]);
sumRows.push(["有 SimilarWeb 实测流量的站点数", { f: `=COUNT('${MAIN}'!F2:F${LAST})`, style: "calc" },
  { v: "仅数字计入；标「待补」的不计、不按 0 处理", style: "note" }, null, null]);
sumRows.push(["有实测流量站点月访问合计", { f: `=SUM('${MAIN}'!F2:F${LAST})`, style: "calc" },
  { v: "7 站合计；其中 Metabole/SPNutrition 两站占绝大部分", style: "note" }, null, null]);
sumRows.push(["月销代理下限合计（USD）", { f: `=SUM('${MAIN}'!Z2:Z${LAST})`, style: "calc" },
  { v: "流量×1.2%×客单价估算×0.7；低置信代理，非报告营收", style: "note" }, null, null]);
sumRows.push(["月销代理上限合计（USD）", { f: `=SUM('${MAIN}'!AA2:AA${LAST})`, style: "calc" },
  { v: "流量×1.2%×客单价估算×1.3；不可用于保本 CPA", style: "note" }, null, null]);
sumRows.push([]);
const t2 = nextRow();
sumRows.push([{ v: "可入局判定分布（四门槛）", style: "sub" }, null, null, null, null]);
sumRows.push([{ v: "判定", style: "th" }, { v: "站点数", style: "th" }, { v: "口径", style: "th" }, null, null]);
const eStart = nextRow();
for (const [k, desc] of [
  ["未知→待补证", "需求可迁移但需补流量、转化率、CPC、认证/合规与 landed cost"],
  ["不通过（同质化/合规）", "高广告同质化、功效宣称或品牌授权/真伪壁垒"],
  ["不通过（品牌授权/真伪）", "成熟品牌第三方低价分销，无授权护城河"],
  ["不通过（区域市场/功效宣称）", "非目标市场或高监管功效话术"],
  ["不通过（功效宣称/授权）", "医疗暗示 + 品牌授权不明"],
  ["不通过（Weight Loss 合规）", "体重管理功效宣称高监管类目"],
]) {
  const r = nextRow();
  sumRows.push([{ v: k, style: "td" },
    { f: `=COUNTIF('${MAIN}'!U2:U${LAST},A${r})`, style: "calc" },
    { v: desc, style: "note" }, null, null]);
}
const eEnd = nextRow() - 1;
sumRows.push([{ v: "合计", style: "sumRow" }, { f: `=SUM(B${eStart}:B${eEnd})`, style: "sumRow" }, null, null, null]);
sumRows.push([]);
const t3 = nextRow();
sumRows.push([{ v: "主榜速览（域名 / SKU / 预估月流量 / 可入局判定）", style: "sub" }, null, null, null, null]);
sumRows.push([{ v: "域名", style: "th" }, { v: "SKU 数量", style: "th" },
  { v: "预估流量(有实测)", style: "th" }, { v: "可入局判定", style: "th" }, null]);
const cStart = nextRow();
for (let i = 2; i <= LAST; i++) {
  sumRows.push([
    { f: `='${MAIN}'!B${i}`, style: "td" },
    { f: `='${MAIN}'!E${i}`, style: "calc" },
    { f: `=IF(ISNUMBER('${MAIN}'!F${i}),'${MAIN}'!F${i},"待补")`, style: "calc" },
    { f: `='${MAIN}'!U${i}`, style: "td" },
    null,
  ]);
}
const cEnd = nextRow() - 1;

const noteRows = [[{ v: "项目", style: "th" }, { v: "内容", style: "th" }],
  ...NOTES.map(([k, v]) => [{ v: k, style: "td" }, { v, style: "note" }])];

const spec = {
  sheets: [
    { name: "汇总", rows: sumRows, styles: STYLES,
      merges: ["A1:E1", `A${t1}:E${t1}`, `A${t2}:E${t2}`, `A${t3}:E${t3}`],
      columns: { A: 38, B: 24, C: 30, D: 34, E: 24 },
      charts: [{
        type: "clusteredBar", data: `A${cStart - 1}:B${cEnd}`,
        at: "G2", title: "D4 主榜各站 SKU 数量（均 ≤10）",
        width: 520, height: 360, firstRowHeader: true, firstColCategory: true,
      }],
    },
    { name: MAIN, rows: mainRows, styles: STYLES,
      freeze: { rows: 1, cols: 2 }, filter: `A1:AA${mainRows.length}`,
      columns: { A: 7, B: 28, C: 34, D: 15, E: 10, F: 16, G: 40, H: 34, I: 30, J: 34,
        K: 30, L: 10, M: 14, N: 14, O: 42, P: 26, Q: 26, R: 52, S: 52, T: 30,
        U: 24, V: 62, W: 18, X: 56, Y: 46, Z: 18, AA: 18 } },
    { name: EDGE_SHEET, rows: edgeRows, styles: STYLES,
      freeze: { rows: 1, cols: 2 }, filter: `A1:AA${edgeRows.length}`,
      columns: { A: 7, B: 28, C: 36, D: 16, E: 10, F: 16, G: 40, H: 30, I: 30, J: 34,
        K: 20, L: 10, M: 14, N: 14, O: 42, P: 26, Q: 30, R: 52, S: 52, T: 30,
        U: 26, V: 62, W: 18, X: 56, Y: 46, Z: 18, AA: 18 } },
    { name: "说明与待补", rows: noteRows, styles: STYLES,
      freeze: { rows: 1, cols: 0 }, filter: `A1:B${noteRows.length}`,
      columns: { A: 26, B: 130 } },
  ],
};
writeFileSync("D:/workbuddy/2026-12-23-09-10-06/.d4_run/spec_d4.mjs",
  `export default ${JSON.stringify(spec, null, 2)};\n`, "utf8");
console.log(JSON.stringify({ runtime: RUN_TIME, main: STORES.length, edge: EDGE.length,
  sheets: spec.sheets.map((s) => s.name) }, null, 2));
