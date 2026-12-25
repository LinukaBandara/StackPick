# Sri Lanka cutoff review workflow

**Scope:** 2025/2026 historical cutoff data only.  
This is an internal review workflow. Completing it does **not** approve publication.

## 1. Source register (authoritative)

| Field | Value |
|-------|--------|
| Official PDF | https://www.ugc.ac.lk/downloads/admissions/cutoff_2026/COP_2025_2026-ENGLISH_Final.pdf |
| Publisher | University Grants Commission, Sri Lanka |
| Admission academic year | 2025/2026 |
| Examination year | 2025 G.C.E. A/L (after re-scrutiny) |
| Published | 31 July 2026 |
| Dataset status | `imported_needs_independent_review` |
| Imported rows | 260 course–institution pairs |
| Districts | 25 |
| Cells | 6,500 (5,474 numeric scores + 1,026 NQC) |

**Page convention:** Record the **PDF page number** (1-based, as shown by a PDF reader). If a printed page number differs, note it in `review_notes`.

**NQC:** Means “No Qualified Candidates”. Treat as a distinct categorical state. Never convert to 0 or blank.

## 2. Rights and publication

- The UGC PDF is the authoritative source for every number.
- Public access to a PDF is **not** automatic permission to republish the full compiled table commercially.
- Handbook-derived course prerequisites and similar material remain unpublished until written reuse clarification or another clear legal basis is recorded.
- Keep the public cutoff explorer gated until both (a) independent cell review is complete and (b) publication basis is documented.

See also: `docs/university-ugc-permission-request.md` and `docs/university-cutoff-audit-2026-12-24.md`.

## 3. Generate a blank worksheet

```bash
npm run generate:university-review
```

- Reads `data/university/sri-lanka/ugc-cutoffs-2025-2026.json`
- Writes `data/university/sri-lanka/review/ugc-cutoffs-2025-2026-cell-review.csv`
- Uses exclusive create (`wx`) so an existing worksheet is **never** overwritten
- Each row has a stable `review_key`: `[admission year, course, institution, district]`

If a worksheet already exists, move or archive it before generating a fresh copy.

## 4. Human review process

For every row:

1. Open the official UGC PDF at the relevant table.
2. Compare `imported_value` with the printed figure (or NQC).
3. Record:
   - `official_pdf_page` — 1-based PDF page
   - `official_pdf_value` — exactly what appears in the PDF (use `NQC` when applicable)
   - `review_result` — `verified` only after an independent check; use `discrepancy` if they differ
   - `reviewer` — name or stable identifier
   - `reviewed_at` — real calendar date `YYYY-MM-DD`
   - `review_notes` — any mismatch, page note, or uncertainty
4. Do **not** bulk-mark rows verified.
5. Preserve the completed worksheet with the audit evidence. A blank or generated worksheet is not evidence of review.

## 5. Validate the worksheet

```bash
# Structure + source reconciliation (default)
npm run validate:university-review

# Or with explicit path
node scripts/validate-university-cutoff-review.mjs path/to/worksheet.csv

# Fail if any row is still pending
node scripts/validate-university-cutoff-review.mjs path/to/worksheet.csv --require-complete
```

What the validator **does** check:

- Required columns present
- No duplicate or empty `review_key`
- Column counts consistent
- Verified rows have page ≥ 1, reviewer, real date, and matching observed value
- Every source-dataset key exists in the worksheet and `imported_value` matches the JSON

What the validator **cannot** check:

- Whether the PDF actually contains that number
- Whether the reviewer is independent
- Whether publication rights exist

## 6. Release gates (before any public explorer)

- [ ] Independent human review of all 6,500 cells recorded
- [ ] Validator passes with `--require-complete`
- [ ] Discrepancies investigated and either corrected in source data or documented
- [ ] Publication / reuse basis recorded
- [ ] Explorer remains unavailable until the above are done
- [ ] No admission probabilities derived from historical cutoffs

## 7. Safety rules

- Review worksheets and reviewer identities stay under `data/university/sri-lanka/review/`
- Do not ship review CSVs in client bundles or public static assets
- Do not present historical cutoffs as a guarantee or as a prediction
- Keep StackPick guidance clearly separate from official UGC decisions
