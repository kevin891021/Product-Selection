import { writeFileSync } from "node:fs";
import { PROJECTS } from "../.d1_run/data_d1.mjs";
import { TOP10 as D2TOP, WATCH as D2WATCH } from "../.d2_run/data_d2.mjs";
import { TOP10 as D3TOP, WATCH as D3WATCH } from "../.d3_run/data_d3.mjs";
import { STORES as D4STORES, EDGE as D4EDGE } from "../.d4_global/data_d4_global.mjs";

const RUN_TIME = "2026-12-23 15:20";
const THRESHOLD = "USD $200 或 EUR €200（其它币种须先取得已核实汇率折算，未核实标「待补」）";
const OUT = "D:/workbuddy/2026-12-23-09-10-06/.price200/data";

// D1 已核实的产品单价（早鸟/主力档），未在表内的项目一律「待补」，不臆补
const D1_PRICE = {
  "XGIMI AURA 3 Series 超短焦激光电视": [2199, "USD", "早鸟 Pro $2,199 / Max $2,399；MSRP $3,999/$4,999", "项目页与多家媒体核验（zhinanshi/cifnews/163）"],
  "ToolDance X1 智能桌面CNC": [2999, "USD", "超级早鸟 $2,999（MSRP $5,999；套装 $3,499~$9,194）", "南极熊/雪球/硬氪报道核验"],
  "HeyGears G1X 全彩3D/UV打印机": [3599, "USD", "G1X 全3D套装早鸟 $3,599（G1 入门套装 $1,999）", "南极熊/虎嗅报道核验"],
  "SnowPod 桌面金属3D打印机": [5299, "USD", "早鸟 Printer Kit $5,299（+NitroPod $5,899；MSRP $9,299/$9,999）", "南极熊/3druck/powdersight 报道核验"],
  "InfiMaker K1 五轴桌面CNC": [5199, "USD", "媒体披露定价 $5,199（单机 >$5,000 硬件众筹纪录）", "南极熊/天机网报道核验"],
  "HALO-5 五针刺绣机": [2299, "USD", "早鸟 $2,299 起（Janome 四针 $4,999 对照）", "前轮参考判断证据卡"],
  "Moera 智能温控床垫罩": [999, "USD", "早鸟 $999（Eight Sleep Pod 5 $2,999 + $299/年 对照）", "前轮参考判断证据卡"],
  "T1R Range 混合激光数字卷尺": [219, "USD", "早鸟 $219 / MSRP $299", "近2年稀缺池核验"],
  "HOVERAir VERSA 口袋自飞相机": [629, "USD", "FlyMore Combo 早鸟 $629（最畅销档）", "乙烯众筹 Vol.74 快照"],
  "Everpan 钛面无涂层煎锅": [99, "EUR", "早鸟 €99 / 延迟 €109", "项目页官方收官 €2,520,094 / 13,082"],
  "Misenware 模块化不锈钢保鲜盒": [114, "USD", "18 件套主力档 $114（官网 12 件套 $138）", "项目页与官网核验"],
};

function judge(price, currency) {
  if (price == null) return "待补";
  if (currency === "USD") return price >= 200 ? "是" : "否";
  if (currency === "EUR") return price >= 200 ? "是" : "否";
  return "待补（非USD/EUR，未核实汇率）";
}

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
function csv(s) {
  if (s == null) return "";
  const t = String(s);
  return /[",\r\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
}

// ---------- D1 ----------
const d1Rows = PROJECTS.map((p, i) => {
  const hit = D1_PRICE[p.product];
  const price = hit ? hit[0] : null;
  const currency = hit ? hit[1] : "待补";
  return [i + 1, p.platform, p.date, p.product, p.category, price ?? "待补", currency,
    judge(price, currency), p.amountText, p.link === "待补" ? "" : p.link,
    hit ? hit[3] : "本轮未核验单价，按新规则待补", hit ? hit[2] : "待补"];
}).sort((a, b) => {
  const rank = (x) => (x[7] === "是" ? 0 : x[7] === "否" ? 1 : 2);
  return rank(a) - rank(b) || a[0] - b[0];
});
const D1_HEAD = ["序号", "平台", "日期", "产品", "类目", "客单价/产品单价", "币种", "是否≥$200/€200",
  "众筹金额", "产品链接", "价格来源", "价格档位口径"];

// ---------- D2 ----------
const d2Rows = [...D2TOP, ...D2WATCH].map((r, i) => {
  const price = typeof r.price === "number" ? r.price : null;
  return [i + 1, r.date, r.product, r.category, price ?? "待补", "USD", judge(price, "USD"),
    r.units ?? "待补", r.link, r.site ?? "Amazon US", r.note ?? ""];
});
const D2_HEAD = ["序号", "日期", "产品", "类目", "亚马逊均价/单价", "币种", "是否≥$200/€200",
  "月均销量估算", "产品链接", "站点", "备注"];

// ---------- D3 ----------
const D3_PRICE = {
  "Warby Parker 处方眼镜与太阳镜": [342, "USD", "ARPC $342（FY2026 Q3，2.74M 活跃客户）", "SEC 8-K 2026-11-05"],
  "Codeage 五源多胶原肽粉": [92.3, "USD", "AOV ≈ $92.3（第三方估算，低置信）", "第三方估算"],
  "Fabletics 瑜伽服与运动套装": [10.0, "USD", "AOV ≈ $10.0（会员制口径，非商品客单价，待核）", "第三方估算"],
  "Dieux Skin Forever Eye Mask / Air Angel": [25, "USD", "价格带 $25 起", "品牌站价格带"],
};
const d3Rows = [...D3TOP, ...D3WATCH].map((r, i) => {
  const hit = D3_PRICE[r.product];
  const price = hit ? hit[0] : null;
  return [i + 1, r.date ?? r.earliest ?? "待补", r.product, r.category, price ?? "待补",
    hit ? hit[1] : "待补", judge(price, hit ? hit[1] : null), r.duration ?? "待补",
    r.link, hit ? hit[3] : "本轮未核验客单价，按新规则待补", hit ? hit[2] : "待补"];
});
const D3_HEAD = ["序号", "日期/最早证据", "产品/品牌", "类目", "客单价/ARPC/AOV", "币种", "是否≥$200/€200",
  "持续投放时长", "产品链接", "价格来源", "价格档位口径"];

// ---------- D4 ----------
const d4Rows = [...D4STORES, ...D4EDGE].map((r, i) => {
  let price = null, currency = "待补";
  if (typeof r.aov === "number") { price = r.aov; currency = "USD"; }
  else if (typeof r.aov === "string") {
    const m = r.aov.match(/（([A-Z]{3})；均值 ([0-9,\.]+)）/);
    if (m) { currency = m[1]; price = parseFloat(m[2].replace(/,/g, "")); }
  }
  return [i + 1, r.domain, r.country, price ?? "待补", currency, judge(price, currency),
    r.sku, r.traffic, r.link, r.aovCaliber ?? "", r.note ?? ""];
});
const D4_HEAD = ["序号", "域名", "国家/地区", "客单价", "币种", "是否≥$200/€200",
  "SKU 数量", "预估流量", "产品链接", "客单价口径", "备注"];

// ---------- 汇总 ----------
const count = (rows) => ({
  yes: rows.filter((r) => r[7] === "是" || r[6] === "是" || r[6] === "是").length,
  no: 0, tbd: 0,
});
function tally(rows, idx) {
  const y = rows.filter((r) => r[idx] === "是").length;
  const n = rows.filter((r) => r[idx] === "否").length;
  const t = rows.length - y - n;
  return [y, n, t];
}
const t1 = tally(d1Rows, 7), t2 = tally(d2Rows, 6), t3 = tally(d3Rows, 6), t4 = tally(d4Rows, 5);

const sumRows = [];
sumRows.push([{ v: `D1-D4 高客单价筛选（${THRESHOLD}）汇总（${RUN_TIME}）`, style: "title" }, null, null, null, null, null]);
sumRows.push([{ v: "筛选条件（新规则，D1-D4 通用）", style: "th" },
  { v: THRESHOLD, style: "note" }, null, null, null, null]);
sumRows.push([{ v: "客单价口径", style: "th" },
  { v: "D1=项目页产品单价（早鸟/主力档）；D2=亚马逊 listing 均价；D3=品牌 ARPC/AOV/价格带；D4=products.json 变体均价估算（非真实AOV）。币种以首页 og:price:currency 或官方标价为准，非 USD/EUR 未核实汇率一律「待补」不折算。", style: "note" }, null, null, null, null]);
sumRows.push([{ v: "证据纪律", style: "th" },
  { v: "只登记公开可核实的价格；未取得价格的项目标「待补」，不编造、不按类目经验估值。", style: "note" }, null, null, null, null]);
sumRows.push([]);
sumRows.push([{ v: "一、四方向达标统计", style: "sub" }, null, null, null, null, null]);
sumRows.push([{ v: "方向", style: "th" }, { v: "样本数", style: "th" }, { v: "达标 ≥$200/€200", style: "th" },
  { v: "未达标", style: "th" }, { v: "价格待补", style: "th" }, { v: "说明", style: "th" }]);
const sStart = sumRows.length + 1;
const stats = [
  ["D1 众筹", d1Rows.length, t1, "桌面制造/激光/投影/机器人等硬件类普遍 $2999~$5299 早鸟档，高客单占比最高"],
  ["D2 亚马逊增长", d2Rows.length, t2, "本轮 20 项均价 $8.99~$79.72，全部低于 $200，无达标样本"],
  ["D3 长期投流", d3Rows.length, t3, "仅 Warby Parker ARPC $342 达标；多数品牌客单价未公开"],
  ["D4 全球≤10SKU小站", d4Rows.length, t4, "USD 站多在 $17~$175；高客单集中在非 USD 站（AUD/NZD），汇率未核实标待补"],
];
for (const [k, n, [y, no, tb], d] of stats) {
  sumRows.push([{ v: k, style: "td" }, { v: n, style: "calc" }, { v: y, style: "calc" },
    { v: no, style: "calc" }, { v: tb, style: "calc" }, { v: d, style: "note" }]);
}
sumRows.push([{ v: "合计", style: "sumRow" }, { f: `=SUM(B${sStart}:B${sStart + 3})`, style: "sumRow" },
  { f: `=SUM(C${sStart}:C${sStart + 3})`, style: "sumRow" }, { f: `=SUM(D${sStart}:D${sStart + 3})`, style: "sumRow" },
  { f: `=SUM(E${sStart}:E${sStart + 3})`, style: "sumRow" }, null]);
sumRows.push([]);
sumRows.push([{ v: "二、达标样本速览（≥$200/€200）", style: "sub" }, null, null, null, null, null]);
sumRows.push([{ v: "方向", style: "th" }, { v: "产品/域名", style: "th" }, { v: "客单价", style: "th" },
  { v: "币种", style: "th" }, { v: "档位口径", style: "th" }, { v: "备注", style: "th" }]);
const preview = [
  ["D1", "XGIMI AURA 3 超短焦激光电视", 2199, "USD", "早鸟 Pro $2,199 / Max $2,399（MSRP $3,999/$4,999）", "众筹 $31.7M；品牌资本门槛高"],
  ["D1", "ToolDance X1 智能桌面CNC", 2999, "USD", "超级早鸟 $2,999（MSRP $5,999）", "众筹 $22.7M；交付期 2027-03"],
  ["D1", "SnowPod 桌面金属3D打印机", 5299, "USD", "早鸟 Printer Kit $5,299（MSRP $9,299）", "人均支持金额约 $6,383，高配加购明显"],
  ["D1", "HeyGears G1X 全彩3D/UV打印机", 3599, "USD", "G1X 全3D套装早鸟 $3,599", "平均客单约 $4,275（12.24M/2,863）"],
  ["D1", "InfiMaker K1 五轴桌面CNC", 5199, "USD", "媒体披露定价 $5,199", "单机>$5,000 硬件众筹纪录"],
  ["D1", "HALO-5 五针自动制版刺绣机", 2299, "USD", "早鸟 $2,299 起", "$6.7M/2,900 backers；30kg 整机售后重"],
  ["D1", "Moera 智能温控床垫罩", 999, "USD", "早鸟 $999", "对标 Eight Sleep Pod 5 $2,999+$299/年"],
  ["D1", "T1R Range 混合激光数字卷尺", 219, "USD", "早鸟 $219 / MSRP $299", "REKOO(N) 官方为主，第三方独立站稀少"],
  ["D1", "HOVERAir VERSA 口袋自飞相机", 629, "USD", "FlyMore Combo 早鸟 $629（最畅销档）", "影像/飞行相机，评论弱项改造切口"],
  ["D3", "Warby Parker 处方眼镜与太阳镜", 342, "USD", "ARPC $342（FY2026 Q3）", "$966M~$976M/年；验光合规高墙"],
];
for (const [d, n, p, c, tier, note] of preview) {
  sumRows.push([{ v: d, style: "ctr" }, { v: n, style: "td" }, { v: p, style: "price" },
    { v: c, style: "ctr" }, { v: tier, style: "note" }, { v: note, style: "note" }]);
}

const notes = [
  ["本轮新增规则", "用户要求 D1-D4 所有查询增加条件：客单价 $200 或 €200 以上的产品。已写入技能 v1.3.0，作为四方向通用硬条件：每条查询必须登记客单价/产品单价（含币种与档位口径），并输出「是否≥$200/€200」判定列与达标筛选视图。"],
  ["阈值口径", THRESHOLD + "。USD/EUR 直接比较；GBP/JPY/KRW/AUD/NZD/ARS/PKR 等必须先取得已核实汇率（标注来源与日期）再折算，否则标「待补（非USD/EUR，未核实汇率）」，不擅自折算。"],
  ["各方向客单价定义", "D1=项目页产品单价（优先早鸟/主力档，注明档位与 MSRP 对照）；D2=Amazon listing 均价（月均销售额/月均销量口径）；D3=品牌 ARPC/AOV/公开价格带（会员制品牌须注明口径）；D4=products.json 变体均价估算（非真实 AOV，标中低置信）。"],
  ["本轮达标结果", "D1：11 项已核验单价中 9 项达标（$219~$5,299），2 项未达标（Everpan €99、Misenware $114），其余 122 项单价待补；D2：20 项均价 $8.99~$79.72 全部未达标；D3：10 项中仅 Warby Parker ARPC $342 达标，4 项已核验、其余待补；D4：USD 站无达标（最高 $174.89），非 USD 站 skinnica.com 444 AUD、fybellebeauty.com 217.21 NZD 需核实汇率后再判。"],
  ["证据纪律", "只登记公开可核实的价格；未取得价格的项目标「待补」，不编造、不按类目经验估值；媒体报道价格须注明来源（项目页/行业媒体/代理商案例）。"],
  ["数据缺口", "D1 多数项目（122/133）本轮未逐项核验售价，后续按新规则补列；D3 多数品牌 ARPC/AOV 未公开；D4 非 USD 站汇率未核实；D2 单价为 Amazon 均价，非品牌官方零售价。"],
  ["可复算文件", "data/ 内附 d1_price_tokens.json、d2_prices.json、d3_prices.json 与本表四方向 CSV；源数据池来自 .d1_run/data_d1.mjs、.d2_run/data_d2.mjs、.d3_run/data_d3.mjs、.d4_global/data_d4_global.mjs。"],
];

// ---------- 写 CSV ----------
function writeCSV(name, head, rows) {
  const lines = [head.join(",")];
  for (const r of rows) lines.push(r.map(csv).join(","));
  writeFileSync(`${OUT}/${name}.csv`, "\uFEFF" + lines.join("\r\n") + "\r\n", "utf8");
}
writeCSV("D1_众筹高客单价", D1_HEAD, d1Rows);
writeCSV("D2_亚马逊高客单价", D2_HEAD, d2Rows);
writeCSV("D3_长期投流高客单价", D3_HEAD, d3Rows);
writeCSV("D4_全球小站高客单价", D4_HEAD, d4Rows);
writeCSV("说明与待补", ["项目", "内容"], notes);

// ---------- Sheet 行 ----------
function sheetRows(head, rows, priceCols, judgeCol, linkCol) {
  const header = head.map((h) => ({ v: h, style: "th" }));
  const body = rows.map((r) => r.map((v, c) => {
    if (c === 0) return cell(v, "ctr");
    if (priceCols.includes(c)) return cell(v, typeof v === "number" ? "price" : "tbd");
    if (c === judgeCol) return { v, style: v === "是" ? "pass" : v === "否" ? "fail" : "tbd" };
    if (c === linkCol && v) return { v, link: v, style: "link" };
    return cell(v, [1, 6].includes(c) ? "ctr" : "td");
  }));
  return [header, ...body];
}

const noteRows = [[{ v: "项目", style: "th" }, { v: "内容", style: "th" }],
  ...notes.map(([k, v]) => [{ v: k, style: "td" }, { v, style: "note" }])];

const spec = {
  sheets: [
    { name: "汇总", rows: sumRows, styles: STYLES,
      merges: ["A1:F1", "A6:F6"],
      columns: { A: 26, B: 40, C: 22, D: 14, E: 46, F: 46 } },
    { name: "D1-众筹高客单价", rows: sheetRows(D1_HEAD, d1Rows, [5], 7, 9), styles: STYLES,
      freeze: { rows: 1, cols: 1 }, filter: `A1:L${d1Rows.length + 1}`,
      columns: { A: 7, B: 16, C: 22, D: 34, E: 22, F: 16, G: 8, H: 18, I: 18, J: 44, K: 30, L: 46 } },
    { name: "D2-亚马逊高客单价", rows: sheetRows(D2_HEAD, d2Rows, [4], 6, 8), styles: STYLES,
      freeze: { rows: 1, cols: 1 }, filter: `A1:K${d2Rows.length + 1}`,
      columns: { A: 7, B: 20, C: 34, D: 24, E: 16, F: 8, G: 18, H: 14, I: 44, J: 12, K: 46 } },
    { name: "D3-长期投流高客单价", rows: sheetRows(D3_HEAD, d3Rows, [4], 6, 8), styles: STYLES,
      freeze: { rows: 1, cols: 1 }, filter: `A1:K${d3Rows.length + 1}`,
      columns: { A: 7, B: 22, C: 34, D: 22, E: 18, F: 8, G: 18, H: 24, I: 34, J: 30, K: 44 } },
    { name: "D4-全球小站高客单价", rows: sheetRows(D4_HEAD, d4Rows, [3], 5, 8), styles: STYLES,
      freeze: { rows: 1, cols: 1 }, filter: `A1:K${d4Rows.length + 1}`,
      columns: { A: 7, B: 28, C: 18, D: 18, E: 8, F: 18, G: 10, H: 16, I: 40, J: 46, K: 56 } },
    { name: "说明与待补", rows: noteRows, styles: STYLES,
      freeze: { rows: 1, cols: 0 }, filter: `A1:B${noteRows.length}`,
      columns: { A: 22, B: 130 } },
  ],
};
writeFileSync("D:/workbuddy/2026-12-23-09-10-06/.price200/spec_price200.mjs",
  `export default ${JSON.stringify(spec, null, 2)};\n`, "utf8");
console.log(JSON.stringify({ runtime: RUN_TIME,
  d1: [d1Rows.length, ...t1], d2: [d2Rows.length, ...t2], d3: [d3Rows.length, ...t3], d4: [d4Rows.length, ...t4],
  sheets: spec.sheets.map((s) => s.name) }, null, 2));
