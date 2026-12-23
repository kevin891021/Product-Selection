#!/usr/bin/env python3
"""D4 global collector: verify Sellercenter Top100 Shopify stores via public products.json."""
import csv, json, sys, time
from concurrent.futures import ThreadPoolExecutor, as_completed
sys.path.insert(0, "D:/workbuddy/2026-12-23-09-10-06/.d4_run")
from collect_d4 import check, normalize

SRC = ".d4_global/sellercenter_top100.csv"
OUT = ".d4_global/global_top100_checked.csv"
OUT_JSON = ".d4_global/global_top100_checked.json"

meta = {}
with open(SRC, encoding="utf-8-sig") as f:
    for r in csv.DictReader(f):
        meta[normalize(r["domain"])] = r

domains = list(meta.keys())
print("domains", len(domains), flush=True)
rows = []
with ThreadPoolExecutor(max_workers=8) as ex:
    futs = {ex.submit(check, d): d for d in domains}
    for fut in as_completed(futs):
        d = futs[fut]
        try:
            r = fut.result()
        except Exception as e:  # noqa: BLE001
            r = {"域名": d, "状态": f"ERR {e}", "产品数": None}
        m = meta[d]
        row = {
            "榜单排名": m["rank"], "店铺名": m["title"], "域名": d,
            "国家/地区": m["country"], "国家中文": m["country_zh"],
            "榜单类目": m["category"], "榜单月访问": m["monthly_visit"],
            "榜单月销售额": m["month_order_num"], "社媒数": m["social_count"],
            "社媒链接": m["social_links"],
            "核验状态": r.get("状态", ""), "产品数": r.get("产品数"),
            "变体数": r.get("变体数"), "价格下限": r.get("价格下限", ""),
            "价格上限": r.get("价格上限", ""), "价格均值": r.get("价格均值", ""),
            "最早商品创建日": r.get("最早商品创建日", ""),
            "最晚商品创建日": r.get("最晚商品创建日", ""),
            "产品链接": r.get("产品链接", ""), "产品清单": r.get("产品清单", ""),
            "≤10SKU": "是" if (r.get("产品数") is not None and r["产品数"] <= 10) else ("否" if r.get("产品数") is not None else "待核"),
        }
        rows.append(row)
        print(f"{m['rank']:>3} {d}: {r.get('产品数', r.get('状态'))}", file=sys.stderr, flush=True)

rows.sort(key=lambda x: int(x["榜单排名"]))
keep = list(rows[0].keys())
with open(OUT, "w", newline="", encoding="utf-8-sig") as f:
    w = csv.DictWriter(f, fieldnames=keep); w.writeheader(); w.writerows(rows)
with open(OUT_JSON, "w", encoding="utf-8") as f:
    json.dump(rows, f, ensure_ascii=False, indent=1)

ok = [r for r in rows if r["产品数"] is not None]
le10 = [r for r in ok if r["产品数"] <= 10]
print(f"TOTAL={len(rows)} OK={len(ok)} LE10={len(le10)}", flush=True)
for r in le10:
    print("LE10", r["榜单排名"], r["域名"], r["国家/地区"], r["产品数"], r["价格均值"], r["最早商品创建日"], r["榜单月访问"], r["榜单月销售额"])
