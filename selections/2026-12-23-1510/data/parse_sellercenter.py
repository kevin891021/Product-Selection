import re, csv, json, html

SRC = ".d4_global/sellercenter_cn.html"
s = open(SRC, encoding="utf-8").read()
i = s.find('const dataList = ')
assert i >= 0, "dataList not found"
start = s.find('[', i)
data, end = json.JSONDecoder().raw_decode(s[start:])
print("dataList len", len(data))

rows = []
for i, d in enumerate(data, 1):
    rows.append({
        "rank": i,
        "title": d.get("title", ""),
        "domain": d.get("address", "").lower().strip(),
        "platform": d.get("platform", ""),
        "category": d.get("category_name", ""),
        "country": d.get("full_country", ""),
        "country_zh": d.get("full_country_zh", ""),
        "monthly_visit": d.get("monthly_visit", ""),
        "month_order_num": d.get("month_order_num", ""),
        "is_valid_url": d.get("is_valid_url", ""),
        "social_count": len(d.get("social_link") or {}),
        "social_links": "; ".join((d.get("social_link") or {}).values()),
    })

with open(".d4_global/sellercenter_top100.csv", "w", newline="", encoding="utf-8-sig") as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
    w.writeheader(); w.writerows(rows)
with open(".d4_global/sellercenter_top100.json", "w", encoding="utf-8") as f:
    json.dump(rows, f, ensure_ascii=False, indent=2)

from collections import Counter
print("countries", Counter(r["country"] for r in rows).most_common())
print("domains unique", len(set(r["domain"] for r in rows)))
for r in rows[:3] + rows[-3:]:
    print(r["rank"], r["title"], r["domain"], r["country"], r["category"], r["monthly_visit"], r["month_order_num"])
