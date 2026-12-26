#!/usr/bin/env python3
"""Independent PDF-coordinate reconciliation of private staged tokens.

No numeric values or course identities are exported. Geometric agreement is not human sign-off.
"""
import argparse
import collections
import hashlib
import importlib.util
import json
from pathlib import Path
import re
import statistics
import subprocess
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("stage", ROOT / "scripts/stage-ugc-history.py")
stage = importlib.util.module_from_spec(spec)
spec.loader.exec_module(stage)
NS = {"x": "http://www.w3.org/1999/xhtml"}


def reconcile(page, rows):
    words = [(w.text or "", float(w.get("xMin")), float(w.get("xMax")),
              (float(w.get("yMin")) + float(w.get("yMax"))) / 2)
             for w in page.findall(".//x:word", NS)]
    matched, centers, failures = 0, [], []
    for district, tokens in rows.items():
        # District labels are on the left; identify exact label text, including two-word aliases.
        candidates = []
        for word, left, right, y in words:
            if left > float(page.get("width")) * .15:
                continue
            nearby = sorted((w for w in words if abs(w[3]-y) <= 2 and w[1] < float(page.get("width"))*.15), key=lambda w:w[1])
            prefix = " ".join(w[0] for w in nearby)
            m = stage.DISTRICT.match(prefix + " ")
            if m and stage.ALIASES[re.sub(r"\s+", "", m[1]).lower()] == district:
                if not any(abs(y-v)<=2 for v in candidates):
                    candidates.append(y)
        if len(candidates) != 1:
            failures.append(district + ": label unavailable or ambiguous")
            continue
        y = candidates[0]
        values = sorted((w for w in words if abs(w[3]-y)<=2 and stage.TOKEN.fullmatch(w[0])), key=lambda w:w[1])
        if [w[0].upper() for w in values] != [v.upper() for v in tokens]:
            failures.append(district + ": coordinate and layout tokens disagree")
            continue
        matched += len(tokens)
        centers.append([(w[1]+w[2])/2 for w in values])
    aligned = False
    if len(centers)==25 and len({len(c) for c in centers})==1:
        # A center offset <= 8pt allows different text widths but not deliberate remapping.
        aligned = all(max(abs(v-statistics.median(col)) for v in col)<=8 for col in zip(*centers))
        if not aligned:
            failures.append("column center spread exceeds geometry tolerance")
    return matched, aligned, failures


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--pdf-dir",type=Path,required=True)
    p.add_argument("--staged-dir",type=Path,required=True)
    p.add_argument("--report",type=Path,required=True)
    args=p.parse_args()
    out=args.report.resolve()
    if ROOT in out.parents or out.exists():
        p.error("report must be new and outside repository")
    registry=json.loads((ROOT/"data/university/sri-lanka/historical-sources.json").read_text())
    report=[]
    for source in registry:
        if not source["url"] or source.get("format") == "scanned":
            continue
        name=source["year"].replace("/","-")
        pdf=args.pdf_dir/(name+".pdf")
        sha=hashlib.sha256(pdf.read_bytes()).hexdigest()
        bypage=collections.defaultdict(lambda:collections.defaultdict(list))
        for line in (args.staged_dir/(name+".jsonl")).open():
            row=json.loads(line)
            if row["source_sha256"]!=sha or row["source_year"]!=source["year"]:
                raise ValueError("source identity mismatch")
            tokens=bypage[row["pdf_page"]][row["district"]]
            if row["token_ordinal"]!=len(tokens)+1:
                raise ValueError("invalid staged token order")
            tokens.append(row["token"])
        raw=subprocess.check_output(["pdftotext","-bbox-layout",str(pdf),"-"]).decode("utf-8")
        raw, control_count=re.subn(r"[\x00-\x08\x0b\x0c\x0e-\x1f]", "\ufffd", raw)
        doc=ET.fromstring(raw)
        pages=doc.findall(".//x:page",NS)
        item={"year":source["year"],"candidate_tokens":sum(len(r) for page in bypage.values() for r in page.values()),"geometry_matched_tokens":0,"aligned_pages":0,"xml_control_char_replacements":control_count,"issues":[]}
        for i,page in enumerate(pages,1):
            if not bypage[i]:
                item["issues"].append({"page":i,"issues":["no staged district rows"]})
                continue
            matched,aligned,issues=reconcile(page,bypage[i])
            item["geometry_matched_tokens"]+=matched
            item["aligned_pages"]+=int(aligned)
            if issues:
                item["issues"].append({"page":i,"issues":issues})
        report.append(item)
        print(source["year"], item["geometry_matched_tokens"], "/", item["candidate_tokens"], "aligned pages",item["aligned_pages"],flush=True)
    with out.open("x") as f:
        json.dump(report,f,indent=2)

if __name__=="__main__":
    main()
