#!/usr/bin/env python3
"""D4 helper: verify public product count and price distribution for Shopify / WooCommerce stores.

Only reads public endpoints. Does not bypass authentication or rate limits.
Usage:
  python collect_small_dtc.py --domains domains.txt --out d4_raw.csv
  domains.txt: one domain per line, e.g. example.myshopify.com or https://example.com
"""

import argparse
import csv
import json
import re
import sys
import time
import urllib.error
import urllib.request
from statistics import mean

UA = "Mozilla/5.0 (compatible; ProductSelectionResearch/1.0; +https://github.com/kevin891021/Product-Selection)"


def fetch(url, timeout=12):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return resp.status, resp.read(), dict(resp.headers)
    except urllib.error.HTTPError as e:
        return e.code, b"", dict(e.headers)
    except Exception as e:  # noqa: BLE001
        return 0, str(e).encode("utf8"), {}


def normalize(domain):
    d = domain.strip().lower()
    d = re.sub(r"^https?://", "", d).rstrip("/")
    return d.split("/")[0]


def shopify_products(domain):
    products, pages = [], 0
    for page in range(1, 6):
        url = f"https://{domain}/products.json?limit=250&page={page}"
        code, body, _ = fetch(url)
        if code != 200:
            return None, f"HTTP {code}"
        try:
            chunk = json.loads(body.decode("utf8")).get("products", [])
        except Exception:  # noqa: BLE001
            return None, "non-json"
        if not chunk:
            break
        products.extend(chunk)
        pages += 1
        if len(chunk) < 250:
            break
    return products, f"products.json pages={pages}"


def woo_products(domain):
    products, pages = [], 0
    for page in range(1, 6):
        url = f"https://{domain}/wp-json/wc/store/v1/products?per_page=100&page={page}"
        code, body, headers = fetch(url)
        if code != 200:
            return None, f"HTTP {code}"
        try:
            chunk = json.loads(body.decode("utf8"))
        except Exception:  # noqa: BLE001
            return None, "non-json"
        if not isinstance(chunk, list) or not chunk:
            break
        products.extend(chunk)
        pages += 1
        if len(chunk) < 100:
            break
    total = headers.get("X-WP-Total", "")
    return products, f"wc/store/v1 pages={pages} X-WP-Total={total}"


def price_of(item, platform):
    if platform == "shopify":
        variants = item.get("variants") or []
        vals = [float(v["price"]) for v in variants if v.get("price") and re.match(r"^\d+(\.\d+)?$", str(v["price"]))]
    else:
        p = item.get("prices") or {}
        vals = []
        for key in ("price", "regular_price", "sale_price"):
            raw = p.get(key)
            if raw and re.match(r"^\d+(\.\d+)?$", str(raw)):
                vals.append(float(raw) / 100)  # WooCommerce Store API uses minor units
    return vals


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--domains", required=True, help="file with one domain per line")
    ap.add_argument("--out", required=True, help="output CSV path")
    ap.add_argument("--delay", type=float, default=0.6, help="delay between domains in seconds")
    args = ap.parse_args()

    domains = [normalize(x) for x in open(args.domains, encoding="utf8") if x.strip()]
    rows = []
    for i, d in enumerate(domains, 1):
        platform = "shopify" if d.endswith(".myshopify.com") else "unknown"
        products, evidence = None, ""
        if platform == "shopify" or "shopify" in d:
            products, evidence = shopify_products(d)
            platform = "shopify" if products is not None else platform
        if products is None:
            w, wev = woo_products(d)
            if w is not None:
                products, evidence, platform = w, wev, "woocommerce"
        if products is None:
            rows.append({
                "域名": d, "建站平台": platform, "SKU数量": "待核", "价格下限": "", "价格上限": "",
                "价格均值(估算)": "", "客单价": "待补", "客单价口径": "接口不可读，待人工核",
                "是否满足<=10 SKU": "待核", "核验方式": evidence, "产品链接": "", "采集时间": time.strftime("%Y-%m-%d %H:%M"),
            })
        else:
            prices = []
            links = []
            for p in products:
                prices.extend(price_of(p, platform))
                handle = p.get("handle") or p.get("slug")
                if handle:
                    links.append(f"https://{d}/products/{handle}")
            n = len(products)
            rows.append({
                "域名": d, "建站平台": platform, "SKU数量": n,
                "价格下限": f"{min(prices):.2f}" if prices else "待补",
                "价格上限": f"{max(prices):.2f}" if prices else "待补",
                "价格均值(估算)": f"{mean(prices):.2f}" if prices else "待补",
                "客单价": "待补" if not prices else "见价格均值(估算)",
                "客单价口径": "真实AOV不公开；价格均值仅为估算，非真实AOV" if prices else "无公开价格",
                "是否满足<=10 SKU": "是" if n <= 10 else "否",
                "核验方式": evidence, "产品链接": links[0] if links else "",
                "采集时间": time.strftime("%Y-%m-%d %H:%M"),
            })
        print(f"[{i}/{len(domains)}] {d}: {rows[-1]['SKU数量']} ({rows[-1]['核验方式']})", file=sys.stderr)
        if i < len(domains):
            time.sleep(args.delay)

    with open(args.out, "w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)
    print(f"WROTE {args.out} rows={len(rows)} pass_le10={sum(1 for r in rows if r['是否满足<=10 SKU'] == '是')}")


if __name__ == "__main__":
    main()
