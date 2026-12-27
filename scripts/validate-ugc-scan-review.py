#!/usr/bin/env python3
"""Strict private scanned-table review validator; never authorizes publication."""
import argparse
import csv
import datetime
import json
from pathlib import Path
import re

ROOT=Path(__file__).resolve().parents[1]
SHA="cdd6b9b2e580cae29c632b274575ee75c860b7283f3dd1479130866af8564e40"
DISTRICTS=set("Colombo|Gampaha|Kalutara|Matale|Kandy|Nuwara Eliya|Galle|Matara|Hambantota|Jaffna|Kilinochchi|Mannar|Mullaitivu|Vavuniya|Trincomalee|Batticaloa|Ampara|Puttalam|Kurunegala|Anuradhapura|Polonnaruwa|Badulla|Monaragala|Kegalle|Ratnapura".casefold().split("|"))
TOKEN=re.compile(r"(?:[+-]?\d{1,2}\.\d{4}|NQC)")
# Counts from the reproducible grid audit. If the source or geometry changes, do not
# silently accept a reduced review inventory.
COLS={227:24,228:24,229:25,230:24,231:24,232:24,233:24,234:24,235:26}


def valid_date(s):
    try:return datetime.date.fromisoformat(s).isoformat()==s
    except (ValueError,TypeError):return False


def read_records(path,keys,expected):
    records={}
    issues=0
    with path.open(newline="",encoding="utf-8") as f:
        for r in csv.DictReader(f):
            try:k=tuple(int(r[x]) for x in keys)
            except (ValueError,KeyError,TypeError):
                issues+=1;continue
            if k in records or k not in expected:
                issues+=1;continue
            records[k]=r
    return records,issues+len(expected-set(records))


def all_fields(r,names):
    return all((r.get(n) or "").strip() for n in names)


def reviewer(r,key):
    return (r.get(key) or "").strip().casefold()


def validate(directory):
    manifest=json.loads((directory/"report.json").read_text())
    if manifest.get("source_sha256")!=SHA or {p["page"]:p["candidate_columns"] for p in manifest["pages"]}!=COLS:
        raise ValueError("source hash or detected table geometry does not match controlled inventory")
    columns={(p,c) for p,n in COLS.items() for c in range(1,n+1)}
    rows={(p,r) for p in COLS for r in range(1,26)}
    cells={(p,r,c) for p,n in COLS.items() for r in range(1,26) for c in range(1,n+1)}
    c,ci=read_records(directory/"columns.csv",["pdf_page","column_ordinal"],columns)
    r,ri=read_records(directory/"rows.csv",["pdf_page","row_ordinal"],rows)
    v,vi=read_records(directory/"cells.csv",["pdf_page","row_ordinal","column_ordinal"],cells)
    good_c={};good_r={};good_v=0
    for k,x in c.items():
        if x.get("review_status")!="verified":continue
        if not all_fields(x,["course_title","institution","source_reference","syllabus","selection_basis","footnotes","reviewer"]) or not valid_date(x.get("review_date")):
            ci+=1;continue
        good_c[k]=reviewer(x,"reviewer")
    for p in COLS:
        page_rows={k:x for k,x in r.items() if k[0]==p and x.get("review_status")=="verified"}
        names=[x.get("district","").strip().casefold() for x in page_rows.values()]
        if len(names)!=len(set(names)) or any(n not in DISTRICTS for n in names):
            ri+=1;continue
        for k,x in page_rows.items():
            if not reviewer(x,"reviewer") or not valid_date(x.get("review_date")):
                ri+=1;continue
            good_r[k]=reviewer(x,"reviewer")
    for (p,row,col),x in v.items():
        if x.get("review_status")!="verified":continue
        a=(x.get("transcription_a") or "").strip().upper()
        b=(x.get("transcription_b") or "").strip().upper()
        ra,rb=reviewer(x,"reviewer_a"),reviewer(x,"reviewer_b")
        if not TOKEN.fullmatch(a) or a!=b or not ra or not rb or ra==rb or not all(valid_date(x.get(k)) for k in ("date_a","date_b")):
            vi+=1;continue
        if (p,col) not in good_c or (p,row) not in good_r or ra==good_c[(p,col)] or rb==good_c[(p,col)]:
            vi+=1;continue
        good_v+=1
    complete=len(good_c)==len(columns) and len(good_r)==len(rows) and good_v==len(cells) and ci==ri==vi==0
    return {"candidate_columns":len(columns),"candidate_rows":len(rows),"candidate_cells":len(cells),"reviewed_columns":len(good_c),"reviewed_rows":len(good_r),"dual_reviewed_cells":good_v,"column_errors":ci,"row_errors":ri,"cell_errors":vi,"scan_review_complete":complete,"publication_ready":False}


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--review-dir",required=True,type=Path)
    p.add_argument("--require-complete",action="store_true")
    args=p.parse_args();directory=args.review_dir.resolve()
    if directory==ROOT or ROOT in directory.parents:
        p.error("private review materials must remain outside the repository")
    result=validate(directory)
    print(json.dumps(result,indent=2))
    if args.require_complete and not result["scan_review_complete"]:
        raise SystemExit(1)


if __name__=="__main__":
    main()
