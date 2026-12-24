# Sri Lanka 2025/2026 cut-off data audit

**Audit date:** 2026-12-24  
**Dataset:** UGC admission academic year 2025/2026, based on 2025 G.C.E. A/L results after re-scrutiny.  
**Primary source:** [UGC official cut-off PDF](https://www.ugc.ac.lk/downloads/admissions/cutoff_2026/COP_2025_2026-ENGLISH_Final.pdf), published 31 July 2026.  
**Imported transcription:** [hirantha.me dataset repository](https://github.com/HiranthaSandaruwan/sri-lanka-university-cutoff-marks), CC BY 4.0.  
**Independent comparison dataset:** [Sri Lanka UGC cut-offs dataset](https://github.com/madukamalruk/sri-lanka-ugc-cutoffs-dataset), which documents a PDF extraction pipeline and PDF cross-check tests.

## Results

- 260 course–institution rows and 25 districts.
- 6,500 district cells compared against a separately maintained extraction of the same UGC PDF.
- **0 numeric score mismatches** across 5,474 published scores.
- **0 NQC mismatches** across 1,026 NQC cells.
- **0 course/institution identity mismatches** in row order.
- All 260 all-island-merit flags matched.
- Four aptitude-test flags differed and were corrected in StackPick's CSV and JSON derivatives after checking the official UGC PDF:
  - SPORTS SCIENCE — University of Kelaniya (printed page 7; PDF page 8).
  - MUSIC — University of Sri Jayewardenepura (printed page 10; PDF page 10).
  - MUSIC — University of the Visual & Performing Arts (printed page 10; PDF page 10).
  - MUSIC — Swami Vipulananda Institute of Aesthetic Studies (printed page 10; PDF page 10).

The official PDF marks these course headings with `#`, defined by the UGC as courses for which subject-oriented practical/aptitude tests were conducted. NQC is defined by the UGC as “No Qualified Candidates”; it is preserved as a separate state, never converted to zero.

## What this audit does and does not establish

This is a full-cell cross-comparison between two independently maintained transcriptions/extractions, followed by direct checking of the four flag discrepancies against the official PDF. It is strong corroboration of the 6,500 numeric/NQC cells, but it is **not a StackPick manual visual review of every cell in the original PDF**. The dataset therefore remains marked `imported_needs_independent_review` and must not be represented as fully audited or official StackPick-verified data.

The independent comparison repository's MIT licence applies to its extraction code and documentation; its provenance notice says the underlying UGC PDFs remain subject to UGC copyright. StackPick does not copy or redistribute that repository's dataset. The original hirantha.me CC BY 4.0 attribution is retained for the data source used here.

## Automated regression checks

Run:

```bash
npm run check:university-data
```

The script validates row counts, district coverage, unique course/institution keys, CSV/JSON parity, numeric precision, NQC handling, and expected all-island/aptitude flag totals. It does not replace the official-source review described above.

## Remaining data release gates

1. Obtain written clarification/permission from UGC before republishing any protected handbook-derived course prerequisites, course tables or handbook content commercially.
2. Verify all course-specific A/L and O/L prerequisites against sources whose reuse terms permit the intended publication.
3. Have a second human reviewer visually compare all 6,500 cut-off cells to the official PDF and record reviewer/date.
4. Keep probability predictions disabled until suitable applicant/outcome datasets and calibration/backtesting exist.

## Second-review worksheet

A cell-level review worksheet can be generated from the versioned JSON dataset:

```bash
npm run generate:university-review
```

This creates `data/university/sri-lanka/review/ugc-cutoffs-2025-2026-cell-review.csv` with one row per course–institution–district cell (6,500 rows). For every row, the second reviewer should compare the imported value with the official UGC PDF, record the official PDF page and observed value, and complete the review result, reviewer, date and notes. Preserve the generated worksheet with the audit evidence when the review is complete. A blank worksheet or a generated worksheet is not evidence that the manual review has been performed; the dataset must remain in its current review state until all cells are checked and signed off.
