import re, json
s = open("D:/workbuddy/2026-12-23-09-10-06/.d1_run/data_d1.mjs", encoding="utf-8").read()
pat = re.compile(r'P\("([^"]+)", "([^"]+)", "([^"]+)", "([^"]+)",(.*)\n', re.S)
# split by lines starting with two spaces then P("
idxs = [m.start() for m in re.finditer(r'^  P\(', s, re.M)]
idxs.append(len(s))
out = []
for i in range(len(idxs) - 1):
    chunk = s[idxs[i]:idxs[i + 1]]
    m = re.match(r'  P\("([^"]+)", "([^"]+)", "([^"]+)", "([^"]+)",', chunk)
    if not m:
        continue
    plat, date, name, cat = m.groups()
    body = chunk[m.end():]
    toks = re.findall(r'(?:US\$|€|£|\$)[0-9][0-9,]*(?:\.[0-9]+)?', body)
    # filter out large campaign amounts (>=100000) which are totals
    unit = [t for t in toks if not re.match(r'^(?:US\$|€|£|\$)[0-9]{5,}', t)]
    out.append({"platform": plat, "date": date, "name": name, "cat": cat, "priceTokens": unit[:6], "bodySnippet": body[:300]})
print("projects", len(out))
for r in out:
    if r["priceTokens"]:
        print(r["date"], "|", r["name"][:30], "|", r["priceTokens"])
json.dump(out, open("D:/workbuddy/2026-12-23-09-10-06/.price200/d1_price_tokens.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
