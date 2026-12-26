#!/usr/bin/env python3
"""Stage local official PDF text for independent review, never for publication."""
import argparse
import collections
import hashlib
import json
from pathlib import Path
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]
DISTRICTS = ("Colombo Gampaha Kalutara Matale Kandy Nuwara_Eliya Galle Matara "
             "Hambantota Jaffna Kilinochchi Mannar Mullaitivu Vavuniya Trincomalee "
             "Batticaloa Ampara Puttalam Kurunegala Anuradhapura Polonnaruwa Badulla "
             "Monaragala Kegalle Ratnapura").replace("_", "-").split()
ALIASES = {d.replace("-", "").lower(): d.replace("-", " ") for d in DISTRICTS}
ALIASES.update({"moneragala": "Monaragala", "mullaittivu": "Mullaitivu"})
DISTRICT = re.compile(r"^\s*(" + "|".join(
    sorted((r"nuwara\s*eliya" if k == "nuwaraeliya" else k for k in ALIASES),
           key=len, reverse=True)) + r")\s+", re.I)
TOKEN = re.compile(r"(?:[+-]?\d{1,2}\.\d{4}|NQC)", re.I)


def parse_page(layout):
    rows = {}
    issues = []
    for line in layout.splitlines():
        match = DISTRICT.match(line)
        if not match:
            continue
        district = ALIASES[re.sub(r"\s+", "", match[1]).lower()]
        tokens = line[match.end():].split()
        if district in rows:
            issues.append("duplicate district: " + district)
            continue
        if not tokens or not all(TOKEN.fullmatch(t) for t in tokens):
            issues.append("unparsed district: " + district)
            continue
        rows[district] = tokens
    if len(rows) != 25:
        issues.append(f"district coverage: {len(rows)}/25")
    widths = sorted(set(map(len, rows.values())))
    if len(widths) != 1:
        issues.append("inconsistent token counts")
    return rows, widths, issues


def stage(pdf, source, out):
    sha = hashlib.sha256(pdf.read_bytes()).hexdigest()
    layout = subprocess.check_output(["pdftotext", "-layout", str(pdf), "-"], text=True)
    pages = layout.split("\f")
    if pages and not pages[-1].strip():
        pages.pop()
    if len(pages) != source["pages"]:
        raise ValueError(f'{source["year"]}: source page count changed')
    report = {"year": source["year"], "sha256": sha, "pages": len(pages),
              "candidate_tokens": 0, "numeric_tokens": 0, "nqc_tokens": 0,
              "complete_shape_pages": 0, "page_issues": [], "reviewed": 0}
    with (out / (source["year"].replace("/", "-") + ".jsonl")).open("x") as dest:
        for page, content in enumerate(pages, 1):
            rows, widths, issues = parse_page(content)
            if not issues:
                report["complete_shape_pages"] += 1
            else:
                report["page_issues"].append({"page": page, "issues": issues})
            for district, tokens in rows.items():
                for ordinal, token in enumerate(tokens, 1):
                    nqc = token.upper() == "NQC"
                    record = {"source_year": source["year"], "source_url": source["url"],
                              "source_sha256": sha, "pdf_page": page, "district": district,
                              "token_ordinal": ordinal, "token": token, "state": "nqc" if nqc else "numeric",
                              "page_shape_complete": not issues, "course_identity": None,
                              "review": "pending"}
                    dest.write(json.dumps(record) + "\n")
                    report["candidate_tokens"] += 1
                    report["nqc_tokens" if nqc else "numeric_tokens"] += 1
    return report


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--pdf-dir", required=True, type=Path)
    parser.add_argument("--output-dir", required=True, type=Path)
    args = parser.parse_args()
    out = args.output_dir.resolve()
    if out == ROOT or ROOT in out.parents:
        parser.error("output must be outside the repository")
    sources = json.loads((ROOT / "data/university/sri-lanka/historical-sources.json").read_text())
    out.mkdir(mode=0o700, parents=False, exist_ok=False)
    reports = []
    for source in sources:
        if not source["url"]:
            reports.append({"year": source["year"], "status": "source_missing", "reviewed": 0})
            continue
        if source.get("format") == "scanned":
            reports.append({"year": source["year"], "status": "scanned_source_pending_review", "reviewed": 0})
            continue
        pdf = args.pdf_dir / (source["year"].replace("/", "-") + ".pdf")
        reports.append(stage(pdf, source, out))
    (out / "report.json").write_text(json.dumps(reports, indent=2) + "\n")
    print(json.dumps(reports, indent=2))


if __name__ == "__main__":
    main()
