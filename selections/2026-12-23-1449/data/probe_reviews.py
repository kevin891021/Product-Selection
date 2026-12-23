#!/usr/bin/env python3
"""Probe public product pages for JSON-LD aggregateRating / review signals."""
import csv, json, re, sys, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36"

def fetch(url, timeout=14):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "text/html"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, r.read().decode("utf8", "ignore")
    except urllib.error.HTTPError as e:
        return e.code, ""
    except Exception:
        return 0, ""

def probe(row):
    url = row["产品链接"]
    code, html = fetch(url)
    if code != 200 or not html:
        return {**row, "页面状态": code, "评论数": "待补", "评分": "待补", "评论来源": ""}
    ratings = re.findall(r'"aggregateRating"\s*:\s*\{[^}]{0,400}\}', html)
    cnt, val, src = "待补", "待补", ""
    for blk in ratings:
        m = re.search(r'"ratingCount"\s*:\s*"?(\d+)', blk) or re.search(r'"reviewCount"\s*:\s*"?(\d+)', blk)
        v = re.search(r'"ratingValue"\s*:\s*"?([0-9.]+)', blk)
        if m:
            cnt = m.group(1)
            val = v.group(1) if v else "待补"
            src = "JSON-LD aggregateRating"
            break
    if cnt == "待补":
        m = re.search(r'(\d[\d,]*)\s*(?:reviews|Reviews|条评价|reviews\s*\(|评价)', html)
        if m:
            cnt = m.group(1).replace(",", "")
            src = "页面文本匹配（低置信）"
    # judge.me widget count
    jm = re.search(r'judgeme[^<]{0,200}?(\d[\d,]*)\s*reviews', html, re.I)
    if jm and cnt == "待补":
        cnt = jm.group(1).replace(",", "")
        src = "Judge.me 页面文本"
    return {**row, "页面状态": code, "评论数": cnt, "评分": val, "评论来源": src}

def main():
    src, out = sys.argv[1], sys.argv[2]
    rows = list(csv.DictReader(open(src, encoding="utf-8-sig")))
    res = []
    with ThreadPoolExecutor(max_workers=6) as ex:
        futs = [ex.submit(probe, r) for r in rows]
        for f in as_completed(futs):
            r = f.result()
            res.append(r)
            print(r["域名"], r["页面状态"], "reviews=", r["评论数"], r["评论来源"], file=sys.stderr)
    with open(out, "w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=list(res[0].keys()))
        w.writeheader(); w.writerows(res)

if __name__ == "__main__":
    main()
