#!/usr/bin/env python3
"""Private candidate review worksheet generator and strict reconciliation validator.
No publication occurs. The scanned 2017/18 edition requires independent transcription.
"""
import argparse
import csv
import datetime
import json
from pathlib import Path
import re

ROOT=Path(__file__).resolve().parents[1]
COLUMN_KEY=["source_year","source_sha256","pdf_page","token_ordinal"]
CELL_KEY=COLUMN_KEY+["district"]
COLUMN_FIELDS=COLUMN_KEY+["course_title","institution","uni_code_or_source_reference","syllabus","selection_basis","footnotes_or_none","reviewer","review_date","review_status"]
CELL_FIELDS=CELL_KEY+["candidate","observed","reviewer","review_date","review_status"]


def key(row,fields):
    return tuple(str(row[k]) for k in fields)


def candidates(staged):
    cells={}
    columns={}
    registry=json.loads((ROOT/"data/university/sri-lanka/historical-sources.json").read_text())
    for s in registry:
        if s.get("format")=="scanned" or not s["url"]:
            continue
        with (staged/(s["year"].replace("/","-")+".jsonl")).open() as f:
            for line in f:
                r=json.loads(line)
                if r["source_year"]!=s["year"] or r["source_url"]!=s["url"] or not re.fullmatch(r"[a-f0-9]{64}",r["source_sha256"]):
                    raise ValueError("unexpected staged source identity")
                ck=key(r,CELL_KEY)
                if ck in cells:
                    raise ValueError("duplicate candidate cell")
                cells[ck]=r["token"]
                columns[key(r,COLUMN_KEY)]=None
    return columns,cells


def external(p):
    p=p.resolve()
    if p==ROOT or ROOT in p.parents:
        raise ValueError("review materials must remain outside repository")
    return p


def write_csv(path,fields,rows):
    with path.open("x",newline="",encoding="utf-8") as f:
        w=csv.DictWriter(f,fieldnames=fields)
        w.writeheader()
        w.writerows(rows)


def generate(staged,out):
    columns,cells=candidates(staged)
    out.mkdir(mode=0o700,exist_ok=False)
    write_csv(out/"columns.csv",COLUMN_FIELDS,({**dict(zip(COLUMN_KEY,k)),"review_status":"pending"} for k in columns))
    write_csv(out/"cells.csv",CELL_FIELDS,({**dict(zip(CELL_KEY,k)),"candidate":v,"review_status":"pending"} for k,v in cells.items()))
    return {"candidate_columns":len(columns),"candidate_cells":len(cells),"verified_columns":0,"verified_cells":0}


def date_valid(s):
    try:
        return datetime.date.fromisoformat(s).isoformat()==s
    except (ValueError,TypeError):
        return False


def validate_rows(path,fields,expected,kind,required):
    seen=set()
    approved={}
    issues=0
    pending=0
    with path.open(newline="",encoding="utf-8") as f:
        reader=csv.DictReader(f)
        if reader.fieldnames!=fields:
            raise ValueError("unexpected worksheet header")
        for r in reader:
            k=key(r,CELL_KEY if kind=="cell" else COLUMN_KEY)
            if k not in expected or k in seen:
                issues+=1
                continue
            seen.add(k)
            if kind=="cell" and r["candidate"]!=expected[k]:
                issues+=1
                continue
            if r["review_status"]!="verified":
                pending+=1
                continue
            if not all(r[x].strip() for x in required) or not date_valid(r["review_date"]):
                issues+=1
                continue
            if kind=="cell" and r["observed"].strip().upper()!=r["candidate"].strip().upper():
                # Never silently accept a changed source token. Correct upstream and re-stage.
                issues+=1
                continue
            approved[k]=r["reviewer"].strip()
    return approved,pending,issues+len(set(expected)-seen)


def validate(staged,out):
    columns,cells=candidates(staged)
    c,cp,ci=validate_rows(out/"columns.csv",COLUMN_FIELDS,columns,"column",COLUMN_FIELDS[4:-1])
    v,vp,vi=validate_rows(out/"cells.csv",CELL_FIELDS,cells,"cell",["observed","reviewer","review_date"])
    matched=sum(1 for k,reviewer in v.items() if k[:4] in c and c[k[:4]].casefold()!=reviewer.casefold())
    return {"candidate_columns":len(columns),"candidate_cells":len(cells),"verified_columns":len(c),"verified_cells":len(v),"independent_matched_cells":matched,"pending_columns":cp,"pending_cells":vp,"column_errors":ci,"cell_errors":vi,"text_review_complete":len(columns)>0 and len(c)==len(columns) and matched==len(cells) and ci==vi==0,"scanned_review_complete":False,"publication_ready":False}


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action",choices=["generate","validate"])
    parser.add_argument("--staged-dir",type=Path,required=True)
    parser.add_argument("--review-dir",type=Path,required=True)
    parser.add_argument("--require-complete",action="store_true")
    args=parser.parse_args()
    staged=external(args.staged_dir)
    out=external(args.review_dir)
    result=generate(staged,out) if args.action=="generate" else validate(staged,out)
    print(json.dumps(result,indent=2))
    if args.require_complete and not result.get("text_review_complete",False):
        raise SystemExit(1)


if __name__=="__main__":
    main()
