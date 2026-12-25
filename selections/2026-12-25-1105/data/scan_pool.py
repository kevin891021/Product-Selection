import re

s = open('D:/workbuddy/2026-12-23-09-10-06/.d4_global/data_d4_global.mjs', encoding='utf-8').read()
blocks = re.findall(r'domain: "([^"]+)".*?sku: "?([^",]+)"?.*?traffic: ("[^"]+"|[\d.]+).*?trafficNote: "([^"]*)".*?category: "([^"]*)"', s, re.S)
print(len(blocks), 'entries')
for dom, sku, tr, tn, cat in blocks:
    try:
        sk = int(float(sku))
    except Exception:
        sk = -1
    numeric = tr.strip().strip('"').replace(',', '')
    isnum = numeric.replace('.', '', 1).isdigit()
    if 0 <= sk <= 10 and isnum:
        print(f'{dom:26} sku={sk:<3} traffic={numeric:>10} | {cat[:28]:30} | {tn[:55]}')
