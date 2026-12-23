import { readFileSync, writeFileSync } from "node:fs";
import { RUN_TIME, WINDOW, STORES, EDGE, NOTES } from "./data_d4_global.mjs";

const BASE = "D:/workbuddy/2026-12-23-09-10-06/.d4_global";
const OUT = `${BASE}/data`;
const MAIN = "D4-全球≤10SKU主榜";
const TOP = "D4-全球Top100全量核验";
const EDGE_SHEET = "边界对照与异常站";
const LAST = STORES.length + 1;
const TOP_LAST = 101;

function csv(s) {
  if (s == null) return "";
  const t = String(s);
  return /[",\r\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
}
function parseCSV(text) {
  const lines = [];
  let cur = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ",") { cur.push(cell); cell = ""; }
    else if (c === "\n") { cur.push(cell.replace(/\r$/, "")); lines.push(cur); cur = []; cell = ""; }
    else cell += c;
  }
  if (cell || cur.length) { cur.push(cell.replace(/\r$/, "")); lines.push(cur); }
  return lines;
}

const HEAD = ["排名", "域名", "国家/地区", "网站创建时间", "客单价", "SKU 数量", "预估流量", "流量月份与来源/证据",
  "店铺/品牌", "主营类目", "店铺来源渠道", "建站平台", "变体数", "价格下限", "价格上限",
  "客单价口径", "在投 Meta 广告", "近2年窗口判定", "独立站销售情况", "销售体量估算",
  "置信度", "可入局判定", "入局方向", "成长可能性", "备注/待补", "产品链接",
  "月销代理下限USD", "月销代理上限USD"];

function rowOf(r, idx) {
  return [idx, r.domain, r.country, r.created, r.aov, r.sku, r.traffic, r.trafficNote,
    r.brand, r.category, r.source, r.platform, r.variants, r.priceLow, r.priceHigh,
    r.aovCaliber, r.ads, r.window, r.indie, r.volume, r.confidence, r.entry,
    r.direction, r.growth, r.note, r.link,
    typeof r.traffic === "number" && typeof r.aov === "number" ? Math.round(r.traffic * 0.012 * r.aov * 0.7) : "待补",
    typeof r.traffic === "number" && typeof r.aov === "number" ? Math.round(r.traffic * 0.012 * r.aov * 1.3) : "待补"];
}

const topRaw = parseCSV(readFileSync(`${BASE}/global_top100_checked.csv`, "utf8").replace(/^\uFEFF/, ""));
const topMap = new Map();
for (const line of topRaw.slice(1)) {
  if (!line[0]) continue;
  topMap.set(line[2], { rank: +line[0], visit: line[6], sales: line[7], country: line[3] });
}

const TOP_HEAD = ["榜单排名", "店铺名", "域名", "国家/地区", "榜单类目", "榜单月访问",
  "榜单月销售额(估算)", "社媒数", "products.json产品数", "变体数", "变体均价",
  "最早商品创建日", "核验状态", "≤10SKU判定"];
const topRows = topRaw.slice(1).filter((l) => l[0]).map((l) => [
  +l[0], l[1], l[2], l[3], l[4], l[5], l[6], +l[7] || 0,
  l[8] === "" ? "待补" : +l[8], l[9] === "" ? "待补" : +l[9],
  l[12] === "" ? "待补" : +l[12], l[14] || "待补", l[11], l[17],
]);

// 可复算 CSV
writeFileSync(`${OUT}/D4_全球≤10SKU主榜.csv`, "\uFEFF" + [HEAD.join(","),
  ...STORES.map((r, i) => rowOf(r, i + 1).map(csv).join(","))].join("\r\n") + "\r\n", "utf8");
writeFileSync(`${OUT}/D4_边界对照与异常站.csv`, "\uFEFF" + [HEAD.join(","),
  ...EDGE.map((r, i) => rowOf(r, i + 1).map(csv).join(","))].join("\r\n") + "\r\n", "utf8");
writeFileSync(`${OUT}/D4_全球Top100全量核验.csv`, "\uFEFF" + [TOP_HEAD.join(","),
  ...topRows.map((r) => r.map(csv).join(","))].join("\r\n") + "\r\n", "utf8");
writeFileSync(`${OUT}/D4_说明与待补.csv`, "\uFEFF" + [["项目", "内容"].join(","),
  ...NOTES.map(([k, v]) => [k, v].map(csv).join(","))].join("\r\n") + "\r\n", "utf8");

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
  if (typeof v === "string" && /待补|待核/.test(v) && !/待补证/.test(v)) return "tbd";
  return kind;
}
function cell(v, kind = "td") {
  if (v == null) return null;
  if (typeof v === "object") return v;
  return { v, style: styleFor(v, kind) };
}

const header = HEAD.map((h) => ({ v: h, style: "th" }));
function buildMain(rowsData) {
  return [header, ...rowsData.map((r, i) => {
    const n = i + 2;
    const out = rowOf(r, i + 1).map((v, c) => {
      if (c === 0 || c === 5 || c === 12) return cell(v, "ctr");
      if (c === 4 || c === 13 || c === 14) return cell(v, typeof v === "number" ? "price" : "tbd");
      if (c === 6 || c === 26 || c === 27) return cell(v, typeof v === "number" ? "num" : "tbd");
      if (c === 25) return v ? { v, link: v, style: "link" } : null;
      if (c === 21) return { v, style: /^不通过/.test(v) ? "fail" : "pass" };
      if ([2, 7, 10, 11, 15, 16, 17, 20, 23].includes(c)) return cell(v, "ctr");
      return cell(v, "td");
    });
    out[26] = { f: `=IF(AND(ISNUMBER(G${n}),ISNUMBER(E${n})),ROUND(G${n}*0.012*E${n}*0.7,0),"待补")`, style: "calc" };
    out[27] = { f: `=IF(AND(ISNUMBER(G${n}),ISNUMBER(E${n})),ROUND(G${n}*0.012*E${n}*1.3,0),"待补")`, style: "calc" };
    return out;
  })];
}
const mainRows = buildMain(STORES);
const edgeRows = buildMain(EDGE);

const topHeader = TOP_HEAD.map((h) => ({ v: h, style: "th" }));
const topSheetRows = [topHeader, ...topRows.map((r) => r.map((v, c) => {
  if (c === 0 || c === 7 || c === 13) return cell(v, "ctr");
  if ([5, 6, 8, 9, 10].includes(c)) return cell(v, typeof v === "number" ? "num" : "tbd");
  if (c === 2) return v ? { v, link: `https://${v}`, style: "link" } : null;
  return cell(v, c === 3 || c === 12 ? "ctr" : "td");
}))];

const sumRows = [];
const nextRow = () => sumRows.length + 1;
sumRows.push([{ v: `D4 全球 Shopify ≤10 SKU 小站汇总（${RUN_TIME}）`, style: "title" }, null, null, null, null]);
sumRows.push([{ v: "近2年窗口", style: "th" }, { v: WINDOW, style: "note" },
  { v: "SKU 口径", style: "th" }, { v: "products.json 产品数（非变体数）", style: "ctr" }, null]);
sumRows.push([{ v: "全球 Top100 来源", style: "th" },
  { v: "Sellercenter 全球Top100（2026-12-22 更新，17 国）", style: "note" },
  { v: "小站补充来源", style: "th" }, { v: "Omnisend/GemPages/Shopify Blog/SBR + 案例 + AdLibrarySpy + .myshopify.com", style: "note" }, null]);
sumRows.push([{ v: "关键结论", style: "th" },
  { v: "Sellercenter 全球 Top100 为大站榜，有效 ≤10 SKU 样本 = 0；全球小 SKU 主榜由补充路径构建，覆盖美/澳/新/德/阿根廷/巴基斯坦等", style: "note" },
  null, null, null]);
sumRows.push([]);
const t1 = nextRow();
sumRows.push([{ v: "一、Sellercenter 全球 Top100 全量核验", style: "sub" }, null, null, null, null]);
sumRows.push([{ v: "指标", style: "th" }, { v: "数值", style: "th" }, { v: "说明", style: "th" }, null, null]);
for (const [k, f, d] of [
  ["Top100 域名总数", `=COUNTA('${TOP}'!C2:C${TOP_LAST})`, "覆盖 17 个国家/地区（美国58、英国8、印度7、澳洲5、日本4、加拿大4等）"],
  ["products.json 可读数", `=COUNT('${TOP}'!I2:I${TOP_LAST})`, "37 个域名因 403/404/超时/区域限制不可读，标待补不臆补"],
  ["接口不可读数", `=COUNTIF('${TOP}'!I2:I${TOP_LAST},"待补")`, "按数据纪律不填 0"],
  ["Top100 中 ≤10 SKU 有效站数", `=COUNTIF('${TOP}'!N2:N${TOP_LAST},"是")`, "唯一命中 uk.gear.blizzard.com 返回 0 产品（区域空壳），已归异常对照，故有效数 = 0"],
  ["Top100 中 11~50 SKU 站数", `=COUNTIFS('${TOP}'!I2:I${TOP_LAST},">=11",'${TOP}'!I2:I${TOP_LAST},"<=50")`, "最小可读站 82e.com（印度）15 SKU，证实 Top100 是大站榜"],
]) sumRows.push([{ v: k, style: "td" }, { f, style: "calc" }, { v: d, style: "note" }, null, null]);
sumRows.push([]);
const t2 = nextRow();
sumRows.push([{ v: `二、全球近2年 ≤10 SKU 主榜量化指标（${STORES.length} 站）`, style: "sub" }, null, null, null, null]);
sumRows.push([{ v: "指标", style: "th" }, { v: "数值", style: "th" }, { v: "说明", style: "th" }, null, null]);
for (const [k, f, d] of [
  ["主榜站点数", `=COUNTA('${MAIN}'!B2:B${LAST})`, "覆盖美国、澳大利亚、新西兰、德语区、阿根廷、巴基斯坦等"],
  ["SKU 数量合计", `=SUM('${MAIN}'!F2:F${LAST})`, "不含变体；getorvi.com SKU 为 ALS 快照 7"],
  ["SKU 数量均值", `=AVERAGE('${MAIN}'!F2:F${LAST})`, "按产品条目数计，不含变体"],
  ["有 SimilarWeb 实测流量的站点数", `=COUNT('${MAIN}'!G2:G${LAST})`, "仅数字计入；「待补」不计、不按 0 处理"],
  ["有实测流量站点月访问合计", `=SUM('${MAIN}'!G2:G${LAST})`, "7 站合计；Metabolae/SPNutrition 占绝大部分"],
  ["月销代理下限合计（USD）", `=SUM('${MAIN}'!AA2:AA${LAST})`, "流量×1.2%×客单价估算×0.7；低置信代理，非报告营收"],
  ["月销代理上限合计（USD）", `=SUM('${MAIN}'!AB2:AB${LAST})`, "流量×1.2%×客单价估算×1.3；不可用于保本 CPA"],
]) sumRows.push([{ v: k, style: "td" }, { f, style: "calc" }, { v: d, style: "note" }, null, null]);
sumRows.push([]);
const t3 = nextRow();
sumRows.push([{ v: "三、可入局判定分布（四门槛）", style: "sub" }, null, null, null, null]);
sumRows.push([{ v: "判定", style: "th" }, { v: "站点数", style: "th" }, { v: "口径", style: "th" }, null, null]);
const eStart = nextRow();
for (const [k, desc] of [
  ["未知→待补证", "需求可迁移但需补流量、转化率、CPC、认证/合规与 landed cost"],
  ["未知→待补证（结构参考强）", "Bahtana：1~2 SKU + 单成分溯源 + COA + GEO/EDM + 订阅已验证"],
  ["未知→待补证（高客单需算毛利）", "SKINNICA：3x ROAS 是收入非利润，需补 landed cost 与退货率"],
  ["通过（条件性）", "voltrax.store 1 SKU Mini UPS：兼容差评可直改，须验证需求跨区迁移与带电认证"],
  ["不通过（同质化/合规）", "高广告同质化、功效宣称或品牌授权/真伪壁垒"],
  ["不通过（品牌授权/真伪）", "成熟品牌第三方低价分销，无授权护城河"],
  ["不通过（区域市场/功效宣称）", "非目标市场或高监管功效话术"],
  ["不通过（功效宣称/授权）", "医疗暗示 + 品牌授权不明"],
  ["不通过（Weight Loss 合规）", "体重管理功效宣称高监管类目"],
]) {
  const r = nextRow();
  sumRows.push([{ v: k, style: "td" },
    { f: `=COUNTIF('${MAIN}'!V2:V${LAST},A${r})`, style: "calc" },
    { v: desc, style: "note" }, null, null]);
}
const eEnd = nextRow() - 1;
sumRows.push([{ v: "合计", style: "sumRow" }, { f: `=SUM(B${eStart}:B${eEnd})`, style: "sumRow" }, null, null, null]);
sumRows.push([]);
const t4 = nextRow();
sumRows.push([{ v: "四、主榜速览（域名 / 国家 / SKU / 预估流量 / 可入局判定）", style: "sub" }, null, null, null, null]);
sumRows.push([{ v: "域名", style: "th" }, { v: "国家/地区", style: "th" },
  { v: "SKU 数量", style: "th" }, { v: "预估流量(有实测)", style: "th" }, { v: "可入局判定", style: "th" }]);
const cStart = nextRow();
for (let i = 2; i <= LAST; i++) {
  sumRows.push([
    { f: `='${MAIN}'!B${i}`, style: "td" },
    { f: `='${MAIN}'!C${i}`, style: "ctr" },
    { f: `='${MAIN}'!F${i}`, style: "calc" },
    { f: `=IF(ISNUMBER('${MAIN}'!G${i}),'${MAIN}'!G${i},"待补")`, style: "calc" },
    { f: `='${MAIN}'!V${i}`, style: "td" },
  ]);
}
const cEnd = nextRow() - 1;

const noteRows = [[{ v: "项目", style: "th" }, { v: "内容", style: "th" }],
  ...NOTES.map(([k, v]) => [{ v: k, style: "td" }, { v, style: "note" }])];

const spec = {
  sheets: [
    { name: "汇总", rows: sumRows, styles: STYLES,
      merges: ["A1:E1", `A${t1}:E${t1}`, `A${t2}:E${t2}`, `A${t3}:E${t3}`, `A${t4}:E${t4}`],
      columns: { A: 40, B: 28, C: 30, D: 34, E: 32 },
      charts: [{
        type: "clusteredBar", data: `A${cStart - 1}:C${cEnd}`,
        at: "G2", title: "D4 全球主榜各站 SKU 数量（均 ≤10）",
        width: 540, height: 420, firstRowHeader: true, firstColCategory: true,
      }],
    },
    { name: TOP, rows: topSheetRows, styles: STYLES,
      freeze: { rows: 1, cols: 2 }, filter: `A1:N${topSheetRows.length}`,
      columns: { A: 10, B: 28, C: 34, D: 18, E: 30, F: 16, G: 18, H: 10,
        I: 20, J: 10, K: 14, L: 18, M: 28, N: 14 } },
    { name: MAIN, rows: mainRows, styles: STYLES,
      freeze: { rows: 1, cols: 2 }, filter: `A1:AB${mainRows.length}`,
      columns: { A: 7, B: 28, C: 18, D: 36, E: 24, F: 10, G: 16, H: 42, I: 30, J: 30,
        K: 34, L: 30, M: 10, N: 14, O: 14, P: 44, Q: 28, R: 28, S: 52, T: 58,
        U: 30, V: 28, W: 66, X: 20, Y: 60, Z: 46, AA: 18, AB: 18 } },
    { name: EDGE_SHEET, rows: edgeRows, styles: STYLES,
      freeze: { rows: 1, cols: 2 }, filter: `A1:AB${edgeRows.length}`,
      columns: { A: 7, B: 28, C: 18, D: 36, E: 22, F: 10, G: 16, H: 42, I: 30, J: 30,
        K: 34, L: 30, M: 10, N: 14, O: 14, P: 40, Q: 24, R: 30, S: 52, T: 58,
        U: 28, V: 28, W: 62, X: 20, Y: 60, Z: 46, AA: 18, AB: 18 } },
    { name: "说明与待补", rows: noteRows, styles: STYLES,
      freeze: { rows: 1, cols: 0 }, filter: `A1:B${noteRows.length}`,
      columns: { A: 28, B: 140 } },
  ],
};
writeFileSync(`${BASE}/spec_d4_global.mjs`, `export default ${JSON.stringify(spec, null, 2)};\n`, "utf8");
console.log(JSON.stringify({ runtime: RUN_TIME, top100: topRows.length, main: STORES.length,
  edge: EDGE.length, sheets: spec.sheets.map((s) => s.name) }, null, 2));
