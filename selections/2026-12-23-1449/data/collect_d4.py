#!/usr/bin/env python3
"""D4 collector: verify Shopify public products.json for <=10 SKU stores.

Collects product count, variant count, price distribution, earliest/latest
product created_at (public Shopify field), and first product link.
Only public endpoints; no auth bypass.
"""
import csv
import json
import re
import sys
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36"


def normalize(d):
    d = d.strip().lower()
    d = re.sub(r"^https?://", "", d).rstrip("/")
    return d.split("/")[0]


def fetch(url, timeout=15):
    req = urllib.request.Request(url, headers={
        "User-Agent": UA,
        "Accept": "application/json,text/html;q=0.9,*/*;q=0.8",
    })
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, r.read(), dict(r.headers)
    except urllib.error.HTTPError as e:
        return e.code, b"", dict(e.headers)
    except Exception as e:  # noqa: BLE001
        return 0, str(e).encode("utf8"), {}


def check(domain):
    products, pages = [], 0
    headers = {}
    for page in range(1, 5):
        url = f"https://{domain}/products.json?limit=250&page={page}"
        code, body, hdr = fetch(url)
        if page == 1:
            headers = hdr
        if code != 200:
            return {"域名": domain, "状态": f"HTTP {code}", "products": None}
        try:
            chunk = json.loads(body.decode("utf8")).get("products", [])
        except Exception:  # noqa: BLE001
            return {"域名": domain, "状态": "non-json", "products": None}
        if not chunk:
            break
        products.extend(chunk)
        pages += 1
        if len(chunk) < 250:
            break
    prices, variants, dates, links, titles = [], 0, [], [], []
    for p in products:
        for v in (p.get("variants") or []):
            variants += 1
            raw = v.get("price")
            if raw and re.match(r"^\d+(\.\d+)?$", str(raw)):
                prices.append(float(raw))
        if p.get("created_at"):
            dates.append(p["created_at"][:10])
        if p.get("handle"):
            links.append(f"https://{domain}/products/{p['handle']}")
        titles.append(p.get("title") or "")
    return {
        "域名": domain,
        "状态": f"products.json pages={pages}",
        "Shopify响应头": "yes" if any("shopify" in str(k).lower() for k in headers) else "unknown",
        "产品数": len(products),
        "变体数": variants,
        "价格下限": f"{min(prices):.2f}" if prices else "",
        "价格上限": f"{max(prices):.2f}" if prices else "",
        "价格均值": f"{sum(prices)/len(prices):.2f}" if prices else "",
        "最早商品创建日": min(dates) if dates else "",
        "最晚商品创建日": max(dates) if dates else "",
        "产品链接": links[0] if links else "",
        "产品清单": " | ".join(titles[:10]),
        "products": products,
    }


def main():
    src, out = sys.argv[1], sys.argv[2]
    domains = [normalize(x) for x in open(src, encoding="utf8") if x.strip() and not x.startswith("#")]
    domains = list(dict.fromkeys(domains))
    rows = []
    with ThreadPoolExecutor(max_workers=8) as ex:
        futs = {ex.submit(check, d): d for d in domains}
        for fut in as_completed(futs):
            try:
                r = fut.result()
            except Exception as e:  # noqa: BLE001
                r = {"域名": futs[fut], "状态": f"ERR {e}", "products": None}
            rows.append(r)
            print(f"{r['域名']}: {r.get('产品数', r['状态'])}", file=sys.stderr)
    rows.sort(key=lambda x: domains.index(x["域名"]))
    keep = ["域名", "状态", "Shopify响应头", "产品数", "变体数", "价格下限", "价格上限",
            "价格均值", "最早商品创建日", "最晚商品创建日", "产品链接", "产品清单"]
    with open(out, "w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=keep, extrasaction="ignore")
        w.writeheader()
        w.writerows(rows)
    with open(out.replace(".csv", "_raw.json"), "w", encoding="utf8") as f:
        json.dump(rows, f, ensure_ascii=False, indent=1)
    ok = [r for r in rows if r.get("产品数") is not None]
    le10 = [r for r in ok if r["产品数"] <= 10]
    print(f"TOTAL={len(rows)} OK={len(ok)} LE10={len(le10)} 2Y={sum(1 for r in le10 if r['最早商品创建日'] >= '2024-12-23')}")


if __name__ == "__main__":
    main()
