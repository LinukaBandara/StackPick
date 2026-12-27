# Ten-cycle student workspace and international expansion
2026-12-26 — feature branch only.

## Delivered
- All ten located official UGC cycles (2016/17–2025/26) can be compared in the private historical workspace. Each year must be distinct and its entered cutoff individually checked. The user explicitly confirms matching course, institution, district, syllabus, and selection basis.
- Optional paste of two to ten year,value rows replaces the current form, never transfers or persists academic data, and always resets confirmation flags. Invalid, duplicate, unknown-year, and oversized inputs are rejected. NQC is never treated as zero.
- Results show the observed numerical minimum, maximum, median (five decimal places for half of a four-place unit), numeric count and NQC count. No future outcome, cutoff forecast or admission probability is inferred. English, Sinhala and Tamil draft text is included.
- The five international country guides now contain 25 official-source university examples. Added Warwick, ANU, Alberta, UW–Madison and Bonn. Each link goes to the institution's admission guidance; not a claim of ranking, recognition, eligibility or acceptance.
- Official links checked 2026-12-26:
  - https://warwick.ac.uk/study/international/countryinformation/southasia/srilanka/
  - https://study.anu.edu.au/apply/international-applications/indicative-entry-requirement/sri-lankan-gce-advanced-level
  - https://www.ualberta.ca/en/admissions/how-to-apply/international-admission-requirements/index.html
  - https://admissions.wisc.edu/international/
  - https://www.uni-bonn.de/en/studying/application-admission-and-enrollment/applications-from-international-students

## Release boundaries
Engineering implementation is not evidence of publication rights or data validity. The existing 2025/26 local cutoff explorer remains opt-in, source-linked, noindex and disabled by default in production. No raw older-year candidates are committed or served. No numerical forecast is launched: the staged historical observations have not been reconciled across programme identity, syllabus, and selection basis, and no forecasting model has out-of-sample validation. Do not describe the sample range as a confidence interval. No paid services, merge, deployment, or production toggle is authorized. Translation and manual accessibility review are outstanding. See prior release handover for remaining gates.

## Private forecasting research (not a released feature)
`python scripts/cutoff-baseline.py /private/confirmed-series.json` compares two fixed baselines (last observation and median of last three), using rolling-origin mean absolute error on identical held-out cycles. The JSON must explicitly confirm comparability, and contain six to ten consecutive numerical observations, each explicitly confirmed, following the synthetic test fixture. Missing/NQC, gaps and duplicates block output. It does not ingest the unreviewed data, select a winning model, claim predictive validity, calculate admission chances, or expose output to the website. Synthetic tests only; no real-data performance claim. Keep input and output outside the repository.
