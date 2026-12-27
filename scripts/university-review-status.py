#!/usr/bin/env python3
"""One-stop private review inventory; intentionally not a publication authorization."""
import argparse
import importlib.util
import json
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]

def module(name):
    spec=importlib.util.spec_from_file_location(name,Path(__file__).with_name(name+".py"))
    m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
    return m


def private(path):
    path=path.resolve()
    if path==ROOT or ROOT in path.parents:
        raise ValueError("Review materials must remain outside repository")
    return path


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--staged-dir",required=True,type=Path)
    p.add_argument("--text-review-dir",required=True,type=Path)
    p.add_argument("--scan-review-dir",required=True,type=Path)
    args=p.parse_args()
    text=module("history-review-worklist").validate(private(args.staged_dir),private(args.text_review_dir))
    scan=module("validate-ugc-scan-review").validate(private(args.scan_review_dir))
    sources=json.loads((ROOT/"data/university/sri-lanka/historical-sources.json").read_text())
    result={"official_cycles_linked":sum(bool(s["url"]) for s in sources),
            "candidate_positions":text["candidate_cells"]+scan["candidate_cells"],
            "candidate_columns":text["candidate_columns"]+scan["candidate_columns"],
            "independent_reviewed_cells":text["independent_matched_cells"]+scan["dual_reviewed_cells"],
            "text_review":text,"scan_review":scan,
            "publication_ready":False,
            "remaining_external_gates":["independent data verification and documented publication basis",
             "independent programme-rule verification","native language review and manual accessibility checks",
             "explicit owner production approval"]}
    print(json.dumps(result,indent=2))
    # This command is an inventory, not a release action. CI gates do not convert it into one.

if __name__=="__main__":main()
