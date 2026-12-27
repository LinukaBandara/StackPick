#!/usr/bin/env python3
"""Local editorial research queue from a Search Console CSV (one dimension).
Impressions are observed visibility, not market-wide search volume.
The queue is a review aid, not a ranking prediction or publication decision.
"""
import argparse
import csv
import importlib.util
from pathlib import Path
import sys
from urllib.parse import urlsplit

spec = importlib.util.spec_from_file_location("compare_search_console", Path(__file__).with_name("compare-search-console.py"))
compare = importlib.util.module_from_spec(spec)
spec.loader.exec_module(compare)


def classify_page(name):
    url = urlsplit(name)
    if url.scheme != "https" or url.hostname not in {"stackpick.tech", "www.stackpick.tech"} or url.query or url.fragment:
        return "review_url"
    path = url.path.rstrip("/") or "/"
    if path == "/university" or path.startswith("/university/"):
        return "university"
    if path.startswith(("/best/", "/software/", "/tools/")) or path == "/software-finder":
        return "software"
    return "other"


def opportunities(rows, dimension, minimum):
    result = []
    for name, (clicks, impressions, position) in rows.items():
        if impressions < minimum or position < 1:
            continue
        if position <= 5:
            action = "maintain_and_check_intent"
        elif position <= 20:
            action = "inspect_near_page_one"
        else:
            action = "research_content_gap"
        result.append({
            "dimension": name,
            "section": classify_page(name) if dimension == "page" else "unassigned_query",
            "impressions": impressions,
            "clicks": clicks,
            "ctr_percent": round(100 * clicks / impressions, 4),
            "average_position": position,
            "review_action": action,
        })
    return sorted(result, key=lambda row: (-row["impressions"], row["dimension"]))


def safe_cell(value):
    return "'" + value if isinstance(value, str) and value.lstrip().startswith(("=", "+", "-", "@", "\t", "\r", "\n")) else value


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("export", type=Path)
    parser.add_argument("--dimension", choices=compare.HEADERS, required=True)
    parser.add_argument("--min-impressions", type=int, default=25)
    args = parser.parse_args()
    if args.min_impressions < 1:
        parser.error("--min-impressions must be positive")
    try:
        rows = opportunities(compare.read_export(args.export, args.dimension), args.dimension, args.min_impressions)
        fields = ["dimension", "section", "impressions", "clicks", "ctr_percent", "average_position", "review_action"]
        writer = csv.DictWriter(sys.stdout, fieldnames=fields)
        writer.writeheader()
        writer.writerows({k: safe_cell(v) for k, v in row.items()} for row in rows)
    except (OSError, ValueError, TypeError, KeyError) as exc:
        print(str(exc), file=sys.stderr)
        return 1
    print("Review supplied rows only; query and page exports cannot be joined by guesswork. Obtain page-filtered queries, inspect current content and verify actual unmet user needs before publishing.", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
