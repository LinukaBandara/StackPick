#!/usr/bin/env python3
"""Compare two same-dimension, equal-period Search Console CSV exports locally.
No network calls, personal data upload or keyword scraping. Input columns are
the English Search Console export labels (Query or Top queries; Page or
Top pages; Clicks; Impressions; Position). Output covers supplied rows only.
"""
import argparse
import csv
import math
import sys
from pathlib import Path

HEADERS = {"query": ("query", "top queries", "queries"), "page": ("page", "top pages", "pages")}
def read_export(path, dimension):
    with Path(path).open(encoding="utf-8-sig", newline="") as handle:
        reader = csv.DictReader(handle)
        columns = {key.strip().lower(): key for key in reader.fieldnames or []}
        key = next((columns[x] for x in HEADERS[dimension] if x in columns), None)
        if not key or any(x not in columns for x in ("clicks","impressions","position")):
            raise ValueError("Expected English Search Console dimension, Clicks, Impressions and Position columns.")
        rows = {}
        for n, row in enumerate(reader, 2):
            name = (row.get(key) or "").strip()
            if not name or name in rows:
                raise ValueError(f"Missing or duplicate dimension value on row {n}")
            clicks = int(row[columns["clicks"]].replace(",", ""))
            impressions = int(row[columns["impressions"]].replace(",", ""))
            position = float(row[columns["position"]])
            if not 0 <= clicks <= impressions or not math.isfinite(position) or position < 0:
                raise ValueError(f"Invalid metrics on row {n}")
            rows[name] = (clicks, impressions, position)
        return rows

def changes(previous, current):
    output=[]
    for name in sorted(previous.keys() | current.keys()):
        a=previous.get(name,(0,0,0))
        b=current.get(name,(0,0,0))
        ctr=lambda r: 100*r[0]/r[1] if r[1] else None
        ac,bc=ctr(a),ctr(b)
        output.append({"dimension":name,"previous_clicks":a[0],"current_clicks":b[0],"click_change":b[0]-a[0],
            "previous_impressions":a[1],"current_impressions":b[1],"impression_change":b[1]-a[1],
            "previous_ctr_percent":round(ac,4) if ac is not None else "",
            "current_ctr_percent":round(bc,4) if bc is not None else "",
            "ctr_change_percentage_points":round(bc-ac,4) if ac is not None and bc is not None else "",
            "previous_position":a[2] if a[1] else "", "current_position":b[2] if b[1] else "",
            "position_improvement":round(a[2]-b[2],4) if a[1] and b[1] else "",
            "coverage":"both" if name in previous and name in current else "current_export_only" if name in current else "previous_export_only"})
    return sorted(output,key=lambda r:(-r["current_impressions"],r["dimension"]))

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("previous");parser.add_argument("current")
    parser.add_argument("--dimension",choices=HEADERS,required=True)
    args=parser.parse_args()
    try:
        rows=changes(read_export(args.previous,args.dimension),read_export(args.current,args.dimension))
        if not rows:
            print("No rows in either export",file=sys.stderr);return 1
        writer=csv.DictWriter(sys.stdout,fieldnames=list(rows[0]))
        writer.writeheader();writer.writerows([{**row,"dimension":("\x27"+row["dimension"]) if row["dimension"].lstrip().startswith(("=","+","-","@")) else row["dimension"]} for row in rows])
        print("Supplied export rows only; missing rows do not prove zero traffic. Compare equivalent date windows, property, search type, country and device filters.",file=sys.stderr)
    except (OSError,ValueError,TypeError,KeyError) as exc:
        print(str(exc),file=sys.stderr);return 1
    return 0
if __name__=="__main__":
    raise SystemExit(main())
