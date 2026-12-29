import { writeFileSync, mkdirSync } from "node:fs";
import { RUN_TIME, WINDOW, CATS, ROWS, EDGE, GATES } from "./data_d6.mjs";

const BASE = "D:/workbuddy/2026-12-23-09-10-06/.d6_run";
const OUT = `${BASE}/data`;
mkdirSync(OUT, { recursive: true });
const MAIN = "D6-欧洲平台销售榜TOP10";
const HI = "高客单价≥$200或€200";
const ENTRY = "入局评估";
const EDGE_SHEET = "边界对照与异常站";
const LAST = ROWS.length + 1;

function csv(s) {
  if (s == null) return "";
  const t = String(s);
  return /[",\r\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
}

const HEAD = ["排名", "重点查看", "产品", "类目", "平台", "品牌", "现价", "原价/对比价", "币种",
  "评分", "评论数", "榜单代理口径", "热度三档判定", "是否≥€200", "近2年窗口判定",
  "独立站销售情况", "销售体量估算", "置信度", "可入局判定", "入局方向", "成长可能性", "备注", "产品链接"];

const INDIE = {
  "Canapé convertible": "是：法国本土 La Redoute / Made.com 系、美系 Joybird 等沙发独立站成熟",
  "Nourriture chien": "是：高端粮品牌独立站（Ollie/Farmer's Dog 美系）；法国以平台+商超为主",
  "LEGO": "否（LEGO 标品只走授权渠道）；周边配件独立站众多（灯控/展示盒）",
};
const VOLUME = {
  "Canapé convertible": "榜位+评论 20~772 条（代理）；KELIO 单系列 4 变体进榜",
  "Nourriture chien": "榜位+评论 6~286 条（代理）；TOP12 中 11 条为 Nestlé Purina 系",
  "LEGO": "榜位+评论 63~522 条（代理）；5 条 Exclu Cdiscount 平台独家款",
};
const ENTRYG = {
  "Canapé convertible": "通过（条件性）",
  "Nourriture chien": "不通过",
  "LEGO": "未知",
};
const DIRECTION = {
  "Canapé convertible": "小规模验证后再尝试：切「压缩卷包沙发（canapé compressé）」位（榜上 TOPESCT/NHHF 等已验证该形态），法国 3PL/海外仓一件代发小批测退货率与到货破损，不自建大件物流",
  "Nourriture chien": "暂不建议：PRO PLAN/DOG CHOW/Royal Canin 大牌垄断榜位（TOP12 中 11 条大牌）+食品合规+重货低毛利，跨境新入局无位；如做只做功能性鲜粮/冻干细分，超出小团队资源",
  "LEGO": "小规模验证后再尝试：不做 IP 标品跟卖（侵权红线），切 LEGO 生态配件位（展示盒/灯控/防尘罩/收纳），围绕 Kidulte 收藏人群（€107.90~379.99 客单实证）",
};
const GROWTH = { "Canapé convertible": "中", "Nourriture chien": "低", "LEGO": "中" };

function rowOf(r, i) {
  return [r.rank, "重点查看", r.title, r.cat, "Cdiscount（法国）", "/", r.price, r.priceOrig ?? "/", "EUR",
    r.rating, r.avis, "榜位+评论代理（2026-12-29 快照）", "过门槛", r.judge200, "/（上架时间未取得）",
    INDIE[r.cat], VOLUME[r.cat], "中", ENTRYG[r.cat], DIRECTION[r.cat], GROWTH[r.cat],
    r.price === "/" ? "价格解析异常已回原卡复核" : "", `https://www.cdiscount.com${r.path}`];
}

writeFileSync(`${OUT}/D6_主榜.csv`, "﻿" + [HEAD.join(","),
  ...ROWS.map((r, i) => rowOf(r, i + 1).map(csv).join(","))].join("\r\n") + "\r\n", "utf8");

const STYLES = {
  th: { bold: true, fill: "#4472C4", color: "#FFFFFF", align: "center", valign: "center", wrap: true, border: { bottom: "thin" } },
  title: { bold: true, size: 14, color: "#2F5597" },
  sub: { bold: true, size: 12, color: "#2F5597" },
  td: { valign: "top", wrap: true },
  ctr: { align: "center", valign: "top", wrap: true },
  num: { format: "#,##0", align: "right", valign: "top" },
  price: { format: "€#,##0.00", align: "right", valign: "top" },
  calc: { format: "#,##0", align: "right", valign: "top", fill: "#F2F2F2" },
  link: { color: "#0563C1", underline: true, wrap: true, valign: "top" },
  note: { wrap: true, valign: "top" },
  pass: { fill: "#E2EFDA", color: "#375623", valign: "top", wrap: true },
  fail: { fill: "#FCE4D6", color: "#833C0C", valign: "top", wrap: true },
  star: { bold: true, fill: "#E2EFDA", color: "#375623", align: "center", valign: "top" },
};
function cell(v, kind = "td") {
  if (v == null) return null;
  if (typeof v === "object") return v;
  return { v, style: kind };
}

function buildTable() {
  const header = HEAD.map((h) => ({ v: h, style: "th" }));
  return [header, ...ROWS.map((r, i) => rowOf(r, i + 1).map((v, c) => {
    if (c === 1) return { v, style: "star" };
    if (c === 0 || c === 8 || c === 12 || c === 17 || c === 20) return cell(v, "ctr");
    if (c === 6 || c === 7) return cell(v, typeof v === "number" ? "price" : "ctr");
    if (c === 9 || c === 10) return cell(v, typeof v === "number" ? "num" : "ctr");
    if (c === 22) return { v, link: v, style: "link" };
    if (c === 18) return { v, style: /^不通过/.test(v) ? "fail" : "pass" };
    if (c === 13) return { v, style: v === "是" ? "pass" : v === "否" ? "fail" : "ctr" };
    return cell(v, "td");
  }))];
}

// 达标筛选
const HI_HEAD = ["产品", "类目", "现价", "币种", "口径", "是否≥€200", "备注"];
const hiRows = ROWS.map((r) => [r.title, r.cat, r.price, "EUR", "页面快照现价（含促销价，标抓取日 2026-12-29）", r.judge200,
  r.priceOrig ? `原价/对比价 ${r.priceOrig}` : ""]);

// 入局评估 3 组
const ENTRY_HEAD = ["类目组", "独立站是否在售", "销售体量估算", "需求可迁移", "进入位置可解释", "实现能力",
  "单位经济与资源", "可入局判定", "入局方向", "最低成本验证", "成功条件", "停止条件", "dropshipping框架打分", "置信度", "备注"];
const entryRows = [
  ["沙发 Canapé convertible（TOP10 全 ≥€200）", INDIE["Canapé convertible"], VOLUME["Canapé convertible"],
    "通过：法国家居换新与小户型需求真实（Cdiscount 招牌品类）",
    "通过：压缩卷包（canapé compressé）形态已被榜上 TOPESCT/NHHF 验证，主打免安装+卷包进门",
    "通过：佛山/绍兴家具产业带压缩沙发成熟",
    "未知：大件退货率、到货破损率与法国 3PL 成本未取得",
    "通过（条件性）", DIRECTION["Canapé convertible"],
    "2 个 SKU × 法国 3PL 一件代发小批投放测退货与破损", "退货 <12% 且破损 <5% 且 CPA 可控", "退货 >20% 或破损 >8% 即停",
    "毛利中高/重量高（大件抛货）⚠️/退货风险高⚠️/供应商可靠性高（产业带）/营销角度：进门免安装演示短视频+小户型场景", "中",
    "榜上 €499.99~799.99 主力带与国内出厂价差大，但被物流与退货吃掉，先测这两项"],
  ["狗粮 Nourriture chien（大牌垄断）", INDIE["Nourriture chien"], VOLUME["Nourriture chien"],
    "通过：宠物食品复购刚需", "不通过：TOP12 中 11 条为 Nestlé Purina 系（PRO PLAN/DOG CHOW），品牌忠诚+价格战",
    "通过：代工产能有，但食品合规（欧盟宠物食品法规、批次追溯）门槛高",
    "不通过：重货低毛利+合规成本，跨境新入局无经济位",
    "不通过", DIRECTION["Nourriture chien"], "—", "—", "—",
    "毛利低/重量极高⚠️/退货低/供应商可靠性中（食品合规）/营销角度：无（品牌词垄断）", "高",
    "€42.99~118.53 价格带全被大牌占据；功能性鲜粮/冻干是唯一缝隙但非小团队资源能碰"],
  ["LEGO 玩具/收藏拼搭（Kidulte）", INDIE["LEGO"], VOLUME["LEGO"],
    "通过：成人收藏（Kidulte）趋势真实——Tintin 火箭/Stranger Things/小鬼当家款 €114.99~379.99 在榜",
    "通过：IP 标品不可做，但 LEGO 生态配件（展示盒/灯控/防尘罩）无 IP 也能服务该人群",
    "通过：展示盒/灯控供应链成熟（深圳光电+亚克力）",
    "未知：配件客单与转化未实测",
    "未知", DIRECTION["LEGO"],
    "3 款展示盒/灯控配件小批量上 Etsy+独立站测转化", "配件客单 ≥€39 且转化达类目基线", "侵权投诉或转化连续 4 周低于基线一半",
    "毛利中高/重量中/退货低/供应商可靠性高/营销角度：拼搭完成展示场景内容（MOC 社群）", "中",
    "5 条 Exclu Cdiscount 说明平台独家是其武器；我们只做周边配件不碰 IP 本体"],
];

// 边界对照
const edgeHeader = ["类目", "榜位", "产品", "现价", "币种", "评分", "评论数", "不过门槛原因"].map((h) => ({ v: h, style: "th" }));
const edgeRows = EDGE.map((e) => [e.cat, e.rank, e.title, e.price, "EUR", e.rating, e.avis, e.reason]
  .map((v, c) => {
    if (c === 1 || c === 4 || c === 5) return cell(v, "ctr");
    if (c === 3) return cell(v, typeof v === "number" ? "price" : "ctr");
    if (c === 6) return cell(v, typeof v === "number" ? "num" : "ctr");
    return cell(v, "td");
  }));

const sum = [];
sum.push([{ v: `D6 欧洲平台销售榜（Cdiscount）· 法国偏好类目（${RUN_TIME}）`, style: "title" }, null, null, null, null]);
sum.push([{ v: "类目（法国偏好）", style: "th" }, { v: "Canapé convertible（沙发）、Nourriture chien（狗粮）、LEGO（玩具/收藏拼搭）——取 Cdiscount 首页 Les incontournables", style: "note" }, null, null, null]);
sum.push([{ v: "排序与抓取口径", style: "th" }, { v: "真实浏览器 UI 点击「Meilleures ventes」排序；nav= 参数仅浏览器会话到达（robots 禁脚本抓取），未翻页；每类目榜单第一页；2026-12-29 快照", style: "note" }, null, null, null]);
sum.push([{ v: "榜单代理三档", style: "th" }, { v: "榜位≤10 或 评论≥50 → 入表+重点查看；不过门槛不入表（边界对照）；无代理数据不入表（榜单待补）", style: "note" }, { v: "缺失与表达", style: "th" }, { v: "/ 无背景；置信度 高/中/低；入局方向=建议句", style: "ctr" }, null]);
sum.push([]);
sum.push([{ v: "一、门槛执行结果", style: "sub" }, null, null, null, null]);
sum.push([{ v: "指标", style: "th" }, { v: "数量", style: "th" }, { v: "明细", style: "th" }, null, null]);
for (const [k, v, d] of GATES) sum.push([{ v: k, style: "td" }, { v, style: typeof v === "number" ? "num" : "ctr" }, { v: d, style: "note" }, null, null]);
sum.push([]);
sum.push([{ v: "二、主榜量化指标", style: "sub" }, null, null, null, null]);
sum.push([{ v: "指标", style: "th" }, { v: "数值", style: "th" }, { v: "口径", style: "th" }, null, null]);
for (const [k, f, d] of [
  ["入表产品数", `=COUNTA('${MAIN}'!C2:C${LAST})`, "TOP10 + 榜位11~12 门槛特例"],
  ["「重点查看」标注数", `=COUNTIF('${MAIN}'!B2:B${LAST},"重点查看")`, "过门槛全部标注"],
  ["≥€200 达标数", `=COUNTIF('${MAIN}'!N2:N${LAST},"是")`, "EUR 直接比较，无需汇率"],
  ["≥€200 未达标数", `=COUNTIF('${MAIN}'!N2:N${LAST},"否")`, "狗粮全带 + LEGO 平价款"],
  ["价格缺失（/）", `=COUNTIF('${MAIN}'!G2:G${LAST},"/")`, "价格解析异常已回原卡复核"],
]) sum.push([{ v: k, style: "td" }, { f, style: "calc" }, { v: d, style: "note" }, null, null]);
sum.push([]);
sum.push([{ v: "关键结论", style: "sub" }, null, null, null, null]);
sum.push([{ v: "1", style: "ctr" }, { v: "沙发类目高客单密度最高：TOP10 全部 ≥€200（€499.99~799.99），压缩卷包形态被中国品牌验证；狗粮被 Nestlé Purina 垄断（TOP12 中 11 条大牌）判不通过；LEGO 收藏向客单 €107.90~379.99 只做生态配件不做 IP 本体", style: "note" }, null, null, null]);
sum.push([{ v: "2", style: "ctr" }, { v: "法国偏好特征实证：Kidulte 成人收藏（Tintin/Stranger Things/小鬼当家）、平台独家款（5 条 Exclu Cdiscount）、Meilleur prix 对标 Amazon.fr——选品须带差异化位，不打标品价格战", style: "note" }, null, null, null]);

const spec = {
  sheets: [
    { name: "汇总", styles: STYLES, rows: sum },
    { name: MAIN, styles: STYLES, rows: buildTable() },
    { name: HI, styles: STYLES, rows: [HI_HEAD.map((h) => ({ v: h, style: "th" })),
      ...hiRows.map((r) => r.map((v, c) => {
        if (c === 2) return cell(v, typeof v === "number" ? "price" : "ctr");
        if (c === 5) return { v, style: v === "是" ? "pass" : v === "否" ? "fail" : "ctr" };
        return cell(v, c === 3 ? "ctr" : "td");
      }))] },
    { name: ENTRY, styles: STYLES, rows: [ENTRY_HEAD.map((h) => ({ v: h, style: "th" })),
      ...entryRows.map((r) => r.map((v, c) => {
        if (c === 7) return { v, style: /^不通过/.test(v) ? "fail" : "pass" };
        return cell(v, [3, 4, 5, 6, 13].includes(c) ? "ctr" : "td");
      }))] },
    { name: EDGE_SHEET, styles: STYLES, rows: [edgeHeader, ...edgeRows] },
  ],
};

writeFileSync(`${BASE}/spec_d6.mjs`, "export default " + JSON.stringify(spec) + ";\n", "utf8");
console.log("spec written", ROWS.length, "rows /", EDGE.length, "edge");
