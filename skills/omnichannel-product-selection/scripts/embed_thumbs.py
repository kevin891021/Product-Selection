# -*- coding: utf-8 -*-
"""把 xlsx 的『产品图』列由图片 URL 换成内嵌正方形缩略图（悬浮锚定在单元格内）。
用法: python embed_thumbs.py <xlsx> <thumb_dir>
- 缩略图按『产品身份标识』(ASIN/SKU) 命名: <id>.jpg
- 悬浮图兼容 Excel / WPS / 飞书预览；不改动其它列与样式
"""
import sys, os, shutil
from openpyxl import load_workbook
from openpyxl.drawing.image import Image as XLImage
from openpyxl.drawing.spreadsheet_drawing import OneCellAnchor, AnchorMarker
from openpyxl.utils.units import pixels_to_EMU

XLSX = sys.argv[1]
THUMBS = sys.argv[2]
SIZE_PX = 92
COL_W = 15          # 字符宽 ≈ 110px
ROW_H = 78          # pt ≈ 104px

bk = os.path.join(os.path.dirname(XLSX), "backup")
os.makedirs(bk, exist_ok=True)
shutil.copy2(XLSX, os.path.join(bk, os.path.basename(XLSX)))

wb = load_workbook(XLSX)
total = 0
for ws in wb.worksheets:
    hdr = [c.value for c in ws[1]]
    if "产品图" not in hdr:
        continue
    img_col = hdr.index("产品图") + 1
    id_col = hdr.index("产品身份标识") + 1 if "产品身份标识" in hdr else None
    if id_col is None or ws.max_row < 2:
        continue
    # 列宽、表头
    ws.column_dimensions[ws.cell(1, img_col).column_letter].width = COL_W
    col_px = round(COL_W * 7 + 5)
    for r in range(2, ws.max_row + 1):
        pid = str(ws.cell(r, id_col).value or "").strip()
        tp = os.path.join(THUMBS, pid + ".jpg")
        if not pid or not os.path.exists(tp):
            continue
        cell = ws.cell(r, img_col)
        cell.value = None
        img = XLImage(tp)
        img.width = img.height = SIZE_PX
        off_x = max(0, (col_px - SIZE_PX) // 2)
        off_y = max(0, (round(ROW_H * 4 / 3) - SIZE_PX) // 2)
        marker = AnchorMarker(col=img_col - 1, colOff=pixels_to_EMU(off_x),
                              row=r - 1, rowOff=pixels_to_EMU(off_y))
        img.anchor = OneCellAnchor(_from=marker, ext=None)
        img.anchor.ext.cx = pixels_to_EMU(SIZE_PX)
        img.anchor.ext.cy = pixels_to_EMU(SIZE_PX)
        ws.add_image(img)
        ws.row_dimensions[r].height = ROW_H
        total += 1
    print(f"[{ws.title}] 嵌入 {ws.max_row - 1} 行中的产品图")

tmp = XLSX + ".tmp.xlsx"
wb.save(tmp)
wb.close()
os.replace(tmp, XLSX)
print("DONE", total)
