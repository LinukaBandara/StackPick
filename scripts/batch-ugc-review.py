#!/usr/bin/env python3
"""Split private review worklists into manageable PDF-page packets; merge exact packets.

Never publish data or accept changed immutable source/candidate fields.
"""
import argparse
import collections
import csv
import hashlib
import json
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
SPECS={
 "text":{"columns.csv":(["source_year","source_sha256","pdf_page","token_ordinal"],[]),
         "cells.csv":(["source_year","source_sha256","pdf_page","token_ordinal","district"],["candidate"])},
 "scan":{"columns.csv":(["pdf_page","column_ordinal"],["left_px","right_px"]),
         "rows.csv":(["pdf_page","row_ordinal"],["top_px","bottom_px"]),
         "cells.csv":(["pdf_page","row_ordinal","column_ordinal"],["ocr_candidate"])}
}


def external(p):
    p=p.resolve()
    if p==ROOT or ROOT in p.parents:
        raise ValueError("review material must remain outside repository")
    return p


def read(p):
    with p.open(newline="",encoding="utf-8") as f:
        r=csv.DictReader(f)
        fields=r.fieldnames
        rows=list(r)
        if not fields or len(fields)!=len(set(fields)) or any(None in x or any(v is None for v in x.values()) for x in rows):
            raise ValueError("invalid CSV structure")
        return fields,rows


def write(p,fields,rows):
    with p.open("x",newline="",encoding="utf-8") as f:
        w=csv.DictWriter(f,fieldnames=fields);w.writeheader();w.writerows(rows)


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def packet(row,kind):
    page=int(row["pdf_page"])
    if page<1:raise ValueError("invalid page")
    if kind=="scan":return f"2017-2018/page-{page:03d}"
    year=row["source_year"]
    if len(year)!=9 or year[4]!="/" or not (year[:4]+year[5:]).isdigit():
        raise ValueError("invalid year")
    return f"{year.replace('/','-')}/page-{page:03d}"


def index(rows,key_fields):
    data={}
    for r in rows:
        k=tuple(r[x] for x in key_fields)
        if k in data:raise ValueError("duplicate worksheet key")
        data[k]=r
    return data


def split(source,out,kind):
    out.mkdir(mode=0o700,exist_ok=False)
    manifest={"kind":kind,"source_hashes":{},"packets":{}}
    for name,(keys,_) in SPECS[kind].items():
        path=source/name
        fields,rows=read(path)
        index(rows,keys)
        manifest["source_hashes"][name]=digest(path)
        grouped=collections.defaultdict(list)
        for r in rows:grouped[packet(r,kind)].append(r)
        for rel,items in grouped.items():
            directory=out/rel;directory.mkdir(parents=True,exist_ok=True)
            write(directory/name,fields,items)
            manifest["packets"].setdefault(rel,{})[name]=len(items)
    if kind=="scan":
        manifest["source_hashes"]["report.json"]=digest(source/"report.json")
    (out/"manifest.json").write_text(json.dumps(manifest,indent=2))
    return {"packets":len(manifest["packets"]),"worksheet_files":sum(len(x) for x in manifest["packets"].values())}


def merge(source,packets,out,kind):
    manifest=json.loads((packets/"manifest.json").read_text())
    if manifest["kind"]!=kind:raise ValueError("packet type mismatch")
    output={}
    for name,(keys,immutable) in SPECS[kind].items():
        original=source/name
        if digest(original)!=manifest["source_hashes"].get(name):raise ValueError("baseline worksheet changed")
        fields,rows=read(original);before=index(rows,keys)
        expected=collections.defaultdict(set)
        for key,row in before.items():expected[packet(row,kind)].add(key)
        after={}
        for rel,wanted in expected.items():
            if manifest["packets"].get(rel,{}).get(name)!=len(wanted):raise ValueError("packet inventory mismatch")
            f,edited=read(packets/rel/name)
            if f!=fields:raise ValueError("worksheet schema changed")
            actual=index(edited,keys)
            if set(actual)!=wanted:raise ValueError("missing, extra or relocated row")
            for k,row in actual.items():
                if any(row[x]!=before[k][x] for x in immutable):raise ValueError("immutable source/candidate changed")
                after[k]=row
        output[name]=(fields,[after[tuple(r[k] for k in keys)] for r in rows])
    if kind=="scan" and digest(source/"report.json")!=manifest["source_hashes"].get("report.json"):raise ValueError("scan manifest changed")
    out.mkdir(mode=0o700,exist_ok=False)
    for name,(fields,rows) in output.items():write(out/name,fields,rows)
    if kind=="scan":(out/"report.json").write_bytes((source/"report.json").read_bytes())
    return {"merged_files":len(output),"records":sum(len(rows) for _,rows in output.values()),"publication_ready":False}


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("action",choices=["split","merge"])
    p.add_argument("--kind",choices=list(SPECS),required=True)
    p.add_argument("--source",type=Path,required=True)
    p.add_argument("--packets",type=Path,required=True)
    p.add_argument("--output",type=Path)
    args=p.parse_args()
    s,pack=external(args.source),external(args.packets)
    if args.action=="split":result=split(s,pack,args.kind)
    else:
        if args.output is None:p.error("--output is required for merge")
        result=merge(s,pack,external(args.output),args.kind)
    print(json.dumps(result,indent=2))

if __name__=="__main__":main()
