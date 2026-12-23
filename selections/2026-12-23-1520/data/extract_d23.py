import re, json

s = open("D:/workbuddy/2026-12-23-09-10-06/.d2_run/data_d2.mjs", encoding="utf-8").read()
blocks = re.findall(r'product: "([^"]+)",\s*\n\s*category: "([^"]+)",(.*?)(?=\n  \{|\n\];)', s, re.S)
d2 = []
for name, cat, body in blocks:
    m = re.search(r'price: ([0-9.]+|"[^"]*")', body)
    price = None
    if m:
        raw = m.group(1).strip('"')
        try:
            price = float(raw)
        except ValueError:
            price = raw
    d2.append({"name": name, "category": cat, "price": price})
print("D2 items", len(d2))
for r in d2:
    print(" ", r["name"][:36], "|", r["price"])
json.dump(d2, open("D:/workbuddy/2026-12-23-09-10-06/.price200/d2_prices.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)

s3 = open("D:/workbuddy/2026-12-23-09-10-06/.d3_run/data_d3.mjs", encoding="utf-8").read()
blocks3 = re.findall(r'product: "([^"]+)"(.*?)(?=\n  \{|\n\];)', s3, re.S)
d3 = []
for name, body in blocks3:
    toks = re.findall(r'(?:ARPC|AOV|客单价|价格带|单价|售价|每副|每副|定价)[^；,"]{0,45}?(?:\$|€)[0-9][0-9,\.]*', body)
    d3.append({"name": name, "priceHints": toks[:5]})
print("D3 items", len(d3))
for r in d3:
    print(" ", r["name"][:36], "|", r["priceHints"])
json.dump(d3, open("D:/workbuddy/2026-12-23-09-10-06/.price200/d3_prices.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
