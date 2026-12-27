#!/usr/bin/env python3
"""Verify the imported 2025/26 preview against the private PDF-position staging."""
import argparse
import collections
import json
from pathlib import Path
from decimal import Decimal

ROOT=Path(__file__).resolve().parents[1]
def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--staged",required=True,type=Path)
    args=p.parse_args()
    base=ROOT/"data/university/sri-lanka"
    data=json.loads((base/"ugc-cutoffs-2025-2026.json").read_text(),parse_float=Decimal)
    mapping=json.loads((base/"cutoff-preview-page-map.json").read_text())
    by=collections.defaultdict(dict)
    for line in args.staged.open():
        r=json.loads(line)
        if r["source_year"]!=data["admissionAcademicYear"] or r["source_sha256"]!=mapping["sourceSha256"]:
            raise ValueError("source hash or cycle mismatch")
        k=(r["pdf_page"],r["token_ordinal"])
        if r["district"] in by[k]:raise ValueError("duplicate district")
        by[k][r["district"]]=r["token"]
    keys=sorted(by)
    if len(keys)!=len(data["courses"]) or [k[0] for k in keys]!=mapping["rowPages"]:
        raise ValueError("source column inventory differs")
    for c,k in zip(data["courses"],keys):
        if set(by[k])!=set(data["districts"]):raise ValueError("incomplete district row")
        for district in data["districts"]:
            v=c["districtCutoffs"][district]
            expected="NQC" if v is None else f"{v:.4f}"
            if expected!=by[k][district]:raise ValueError(f"score mismatch at {k}, {district}")
    print(json.dumps({"source_columns":len(keys),"matched_cells":sum(map(len,by.values())),"mismatches":0,"human_review_claimed":False}))
if __name__=="__main__":main()
