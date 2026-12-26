"""Private forecast research: rolling-origin baselines on a reviewed single series.

No admission likelihood. No automatic programme matching. No output if the
observations are unconfirmed, nonnumeric, nonconsecutive or fewer than six.
This is not a validated production model.
"""
from decimal import Decimal, InvalidOperation
import argparse
import json
import re
from pathlib import Path
from statistics import median


def evaluate(payload):
    if not isinstance(payload, dict) or payload.get("comparable") is not True:
        raise ValueError("Comparable programme, institution, district and selection basis must be confirmed.")
    rows = payload.get("observations")
    if not isinstance(rows, list) or not 6 <= len(rows) <= 10:
        raise ValueError("Require six to ten reviewed annual observations.")
    values = {}
    for row in rows:
        if not isinstance(row, dict) or row.get("confirmed") is not True:
            raise ValueError("Each source observation must be confirmed.")
        year, value = row.get("year"), row.get("value")
        if not isinstance(year, str) or not re.fullmatch(r"20\d\d/20\d\d", year):
            raise ValueError("Invalid academic cycle.")
        start, end = map(int, year.split("/"))
        if end != start + 1 or start in values:
            raise ValueError("Duplicate or invalid academic cycle.")
        if not isinstance(value, str) or not re.fullmatch(r"[+-]?\d{1,2}(?:\.\d{1,4})?", value):
            raise ValueError("NQC, missing and invalid scores do not support this baseline.")
        try:
            values[start] = Decimal(value)
        except InvalidOperation as err:
            raise ValueError("Invalid score.") from err
    years = sorted(values)
    if years != list(range(years[0], years[-1] + 1)):
        raise ValueError("A consecutive series is required.")
    series = [values[y] for y in years]
    # Fixed candidates are evaluated on the same held-out observations.
    # No use of future observations during training.
    methods = {"last_observation": lambda a: a[-1], "median_last_three": lambda a: median(a[-3:])}
    results = {}
    for name, model in methods.items():
        errors = [abs(model(series[:i]) - series[i]) for i in range(3, len(series))]
        results[name] = {"next_cycle_baseline": str(model(series)),
                         "rolling_mae": str(sum(errors) / Decimal(len(errors))),
                         "held_out_observations": len(errors)}
    return {"status": "research_only", "observations": len(series),
            "next_cycle": f"{years[-1]+1}/{years[-1]+2}", "baselines": results,
            "limitations": "Tiny single-series descriptive research; MAE is not a confidence interval or admission probability. Not independently validated."}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("private_input", type=Path)
    args = parser.parse_args()
    try:
        if args.private_input.stat().st_size > 16384:
            raise ValueError("Input exceeds size limit.")
        print(json.dumps(evaluate(json.loads(args.private_input.read_text())), indent=2))
    except (ValueError, OSError) as err:
        parser.exit(2, f"Blocked: {err}\n")
