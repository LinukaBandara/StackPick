# Sri Lanka cutoff data — source & rights register

**Last updated:** 2026-12-25  
**Dataset cycle:** Admission academic year 2025/2026 (A/L examination year 2025)

## Primary source

| Item | Detail |
|------|--------|
| Document | University Admission — Minimum Z Scores, Academic Year 2025/2026 |
| Publisher | University Grants Commission (UGC), Sri Lanka |
| URL | https://www.ugc.ac.lk/downloads/admissions/cutoff_2026/COP_2025_2026-ENGLISH_Final.pdf |
| Stated basis | G.C.E. A/L 2025 after re-scrutiny |
| Published | 31 July 2026 |
| NQC definition | “No Qualified Candidates” (categorical; never treat as zero) |

## Imported dataset

| Item | Detail |
|------|--------|
| Intermediate source | hirantha.me / Hirantha Sandaruwan Lakshan dataset (CC BY 4.0) |
| Attribution | University cut-off marks from hirantha.me, based on the UGC list |
| StackPick files | `data/university/sri-lanka/ugc-cutoffs-2025-2026.json`, `...-by-district.csv` |
| Rows | 260 course–institution pairs |
| Districts | 25 |
| Cells | 6,500 |
| Current status | `imported_needs_independent_review` |
| Known corrections | Four aptitude-test flags corrected against the official PDF (see audit doc) |

## Cross-checks already performed

- Full-cell comparison against a second independent extraction of the same UGC PDF (0 score/NQC mismatches).
- Aptitude-test flag corrections for four course–institution pairs.
- Automated integrity script: `npm run check:university-data`.

These checks corroborate the transcription. They are **not** a completed StackPick cell-by-cell visual sign-off.

## Rights / reuse position

1. The UGC PDF remains the authoritative source.
2. Public availability of the PDF does not by itself grant a commercial right to republish the full compiled table or handbook-derived prerequisite tables.
3. The intermediate dataset is used under its CC BY 4.0 terms with attribution retained.
4. Handbook-derived course prerequisite tables stay unpublished until written clarification or another documented legal basis is obtained.
5. Historical cutoffs may be shown publicly only after:
   - independent cell review is complete, and
   - a publication basis is recorded in this register.

## Required before public explorer

- [ ] Human visual review of all 6,500 cells against the official PDF
- [ ] Completed review worksheet validated with `--require-complete`
- [ ] Publication / reuse basis entered below

**Publication basis (fill when available):**

- Decision / permission reference: _pending_
- Date: _pending_
- Recorded by: _pending_

## Related documents

- `docs/university-cutoff-audit-2026-12-24.md`
- `docs/university/sri-lanka-cutoff-review-workflow.md`
- `docs/university-ugc-permission-request.md`
- `docs/sarungal-research-reference.md` (feature reference only — do not copy data)

## Practical preview workflow update — 2026-12-26
The owner requested simplified verification for preview functionality. The previously listed two-human independent cell review is now a recommended extra quality check rather than a precondition for the **explicit local review preview** of the existing attributed 2025/2026 source transcription. Automatic source reconciliation (6,500 matches, zero mismatches) is recorded, with the absence of human cell sign-off clearly disclosed. The production route remains disabled by default; the local developer flag is not a publication authorization. The publication basis field above remains pending for production. Other historical raw data and handbook-derived rules remain gated. See [2025/26 cutoff preview](2025-26-cutoff-preview.md).
