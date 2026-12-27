#!/usr/bin/env python3
"""Private 2017/18 scanned table geometry + optional OCR candidates.

No course, district or numeric value is deemed verified. OCR never fills independent
transcriptions. Requires Poppler, Pillow, NumPy, and (with --ocr) Tesseract.
"""
import argparse
import collections
import concurrent.futures
import csv
import hashlib
import io
import json
import os
from pathlib import Path
import re
import subprocess

ROOT=Path(__file__).resolve().parents[1]
SHA="cdd6b9b2e580cae29c632b274575ee75c860b7283f3dd1479130866af8564e40"
PAGES=range(227,236)
TOKEN=re.compile(r"(?:[+-]?\d{1,2}\.\d{4}|NQC)")


def external(path):
    path=path.resolve()
    if path==ROOT or ROOT in path.parents:
        raise ValueError("review files must remain outside the repository")
    return path


def clusters(flags):
    positions=[i for i,flag in enumerate(flags) if flag]
    groups=[]
    for x in positions:
        if not groups or x>groups[-1][-1]+1:
            groups.append([x])
        else:
            groups[-1].append(x)
    return [(g[0],g[-1]) for g in groups]


def grid_from_projections(horizontal,vertical):
    ys=clusters(horizontal)
    xs=clusters(vertical)
    if len(ys)<26 or len(xs)<20:
        raise ValueError("insufficient grid line evidence")
    rows=ys[-26:]
    y=[(a+b)//2 for a,b in rows]
    x=[(a+b)//2 for a,b in xs]
    steps=[b-a for a,b in zip(y,y[1:])]
    widths=[b-a for a,b in zip(x,x[1:])]
    if (max(steps)-min(steps)>5 or min(steps)<10 or max(steps)>25 or
        any(b-a>5 for a,b in rows+xs) or widths[0]<2*min(widths[1:]) or
        max(widths[1:])-min(widths[1:])>5 or not 20<=len(x)-2<=30):
        raise ValueError("grid is ambiguous; manual geometry review required")
    return x,y


def detect_grid(path):
    import numpy as np
    from PIL import Image
    a=np.asarray(Image.open(path).convert("L"))
    return grid_from_projections((a<145).sum(axis=1)>a.shape[1]*.65,(a<145).sum(axis=0)>a.shape[0]*.45)


def run_ocr(image,x,y):
    import numpy as np
    from PIL import Image
    from bisect import bisect_right
    im=Image.open(image).convert("L")
    # Image was rendered at twice the geometry DPI. Scale with actual dimensions.
    # Keep only the numeric grid, mask detected lines, and do not repair characters.
    x=[round(v*im.width/1287) for v in x]
    y=[round(v*im.height/910) for v in y]
    xa,ya=x[1],y[0]
    a=np.asarray(im.crop((xa,ya,x[-1],y[-1]))).copy()
    for line in x[1:]:
        i=line-xa
        a[:,max(0,i-3):i+4]=255
    for line in y:
        i=line-ya
        a[max(0,i-3):i+4,:]=255
    buf=io.BytesIO()
    Image.fromarray(a).save(buf,format="PNG")
    env={**os.environ,"OMP_THREAD_LIMIT":"1"}
    found=collections.defaultdict(list)
    for mode in ("6","11"):
        raw=subprocess.run(["tesseract","stdin","stdout","--psm",mode,"tsv"],input=buf.getvalue(),capture_output=True,env=env,check=True)
        seen=collections.defaultdict(list)
        for r in csv.DictReader(io.StringIO(raw.stdout.decode("utf-8")),delimiter="\t"):
            value=r.get("text","").strip()
            if not TOKEN.fullmatch(value):continue
            left,top,w,h=[int(r[k]) for k in ("left","top","width","height")]
            cx,cy=left+w/2+xa,top+h/2+ya
            col=bisect_right(x,cx)-1
            row=bisect_right(y,cy)-1
            if not (1<=col<len(x)-1 and 0<=row<len(y)-1):continue
            if left+xa<x[col]-2 or left+w+xa>x[col+1]+2 or top+ya<y[row]-3 or top+h+ya>y[row+1]+3:continue
            conf=float(r["conf"])
            if conf<60:continue
            seen[(row+1,col)].append(value)
        for k,vals in seen.items():
            if len(vals)==1:
                found[k].append(vals[0])
    return {k:v[0] for k,v in found.items() if len(v)==2 and v[0]==v[1]}


def write(path,fields,rows):
    with path.open("x",newline="",encoding="utf-8") as f:
        w=csv.DictWriter(f,fieldnames=fields)
        w.writeheader(); w.writerows(rows)


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--pdf",required=True,type=Path)
    p.add_argument("--output-dir",required=True,type=Path)
    p.add_argument("--ocr",action="store_true",help="stage matching two-mode OCR candidates, never verified")
    args=p.parse_args()
    pdf=args.pdf.resolve();out=external(args.output_dir)
    if hashlib.sha256(pdf.read_bytes()).hexdigest()!=SHA:
        raise ValueError("source handbook hash changed; review source identity")
    out.mkdir(mode=0o700,exist_ok=False)
    for dpi in ([110,220] if args.ocr else [110]):
        subprocess.run(["pdftoppm","-f","227","-l","235","-r",str(dpi),"-gray","-png",str(pdf),str(out/f"scan-{dpi}")],check=True)
    def process_page(page):
        x,y=detect_grid(out/f"scan-110-{page}.png")
        return page,x,y,run_ocr(out/f"scan-220-{page}.png",x,y) if args.ocr else {}
    columns=[];rows=[];cells=[];report=[]
    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
        prepared=list(pool.map(process_page,PAGES))
    for page,x,y,ocr in prepared:
        for c in range(1,len(x)-1):
            columns.append({"pdf_page":page,"column_ordinal":c,"left_px":x[c],"right_px":x[c+1],"review_status":"pending"})
        for r in range(1,26):
            rows.append({"pdf_page":page,"row_ordinal":r,"top_px":y[r-1],"bottom_px":y[r],"review_status":"pending"})
            for c in range(1,len(x)-1):
                cells.append({"pdf_page":page,"row_ordinal":r,"column_ordinal":c,"ocr_candidate":ocr.get((r,c),""),"review_status":"pending"})
        result={"page":page,"candidate_columns":len(x)-2,"candidate_rows":25,"candidate_cells":(len(x)-2)*25,"two_mode_ocr_candidates":len(ocr)}
        report.append(result)
        print(json.dumps(result),flush=True)
    write(out/"columns.csv",["pdf_page","column_ordinal","left_px","right_px","course_title","institution","source_reference","syllabus","selection_basis","footnotes","reviewer","review_date","review_status"],columns)
    write(out/"rows.csv",["pdf_page","row_ordinal","top_px","bottom_px","district","reviewer","review_date","review_status"],rows)
    write(out/"cells.csv",["pdf_page","row_ordinal","column_ordinal","ocr_candidate","transcription_a","reviewer_a","date_a","transcription_b","reviewer_b","date_b","review_status"],cells)
    totals={k:sum(p[k] for p in report) for k in ("candidate_columns","candidate_rows","candidate_cells","two_mode_ocr_candidates")}
    (out/"report.json").write_text(json.dumps({"source_sha256":SHA,"geometry_dpi":110,"pages":report,"totals":totals,"verified_cells":0,"publication_ready":False},indent=2))
    print(json.dumps(totals),flush=True)

if __name__=="__main__":
    main()
