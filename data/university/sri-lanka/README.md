# Sri Lanka 2025/2026 UGC district cut-off dataset

## Dataset

- File: `ugc-cutoffs-2025-2026-by-district.csv`
- Rows: 260 course–institution pairs.
- District columns: 25.
- Cycle: 2025/2026 admission, based on G.C.E. A/L 2025 after re-scrutiny.
- Each row is a course/institution pairing, not a unique degree title.
- `NQC` is a categorical state ("No Qualified Candidates"), never numeric zero.
- `all_island_merit` identifies courses selected on an all-island merit basis.
- `aptitude_test` identifies courses requiring a practical/aptitude test.

## Attribution and licence

The CSV is reproduced from the dataset by **Hirantha Sandaruwan Lakshan**:
https://hirantha.me/updates/university-cutoff-marks

Original repository:
https://github.com/HiranthaSandaruwan/sri-lanka-university-cutoff-marks

The original dataset is licensed under **Creative Commons Attribution 4.0 International (CC BY 4.0)**:
https://creativecommons.org/licenses/by/4.0/

Attribution: "University cut-off marks from hirantha.me, based on the UGC list." The CSV is an adapted derivative of the CC BY 4.0 dataset. Four aptitude-test flags were corrected after comparison with the official UGC cut-off PDF (printed pages 7 and 10). StackPick preserves the original attribution and licence for the underlying dataset and records the corrections in `docs/university-cutoff-audit-2026-12-24.md`.

### Corrections applied to aptitude-test flags

The following course–institution records are marked as requiring an aptitude/practical test in the official UGC PDF and are set to `true` in both the CSV and JSON derivative:

- SPORTS SCIENCE — University of Kelaniya
- MUSIC — University of Sri Jayewardenepura
- MUSIC — University of the Visual & Performing Arts
- MUSIC — Swami Vipulananda Institute of Aesthetic Studies

## Primary source

University Grants Commission, Sri Lanka — University Admission, Academic Year 2025/2026, Minimum Z Scores:
https://www.ugc.ac.lk/downloads/admissions/cutoff_2026/COP_2025_2026-ENGLISH_Final.pdf

The dataset publisher states that the values were transcribed from the UGC PDF and checked against it. The UGC PDF remains the authoritative source for any admission decision. StackPick has not yet completed an independent cell-by-cell audit, so these records must be treated as **imported / needs review**, not verified.

## Relationship to Sarungal

Sarungal's public cut-off index is used as a discovery and coverage cross-check:
https://sarungal.website/cutoffs/

Sarungal reports 260 courses, 25 districts and historical cut-off coverage. Its course names and stream groupings help identify useful discovery filters and course-page coverage. StackPick does not copy Sarungal's page text, compiled table values, forecast estimates, or database. This CSV comes from the separately licensed hirantha.me dataset, whose stated primary source is the UGC publication.

## Required safeguards before production use

1. Independently compare every imported district value and NQC marker against the official UGC PDF.
2. Record reviewer, review date, PDF page/table and dataset version.
3. Keep admission academic year separate from A/L examination year.
4. Do not infer a probability, guarantee, or future admission outcome from a historical cut-off.
5. Keep NQC distinct from missing/unpublished values.
6. Do not merge rows on course title alone; preserve institution identity.
7. Verify course prerequisites and aptitude tests against the current UGC handbook before showing eligibility.
