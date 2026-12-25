# Sri Lanka directory & subject guidance audit

**Audit date:** 2026-12-25  
**Cycle in scope:** UGC admission academic year 2025/2026  
**Phase:** 2 (largely complete on feature branch)

## Purpose

Establish what is present, what is missing, and what may be shown publicly without inventing Uni-Codes or course-specific eligibility.

## Institutions directory

**Source:** UGC Admissions Handbook 2025/2026, Section 7 (printed page 171) via `lib/university/sri-lanka/institutions.ts`.

| Count | Kind |
|------:|------|
| 16 | University |
| 2 | Campus |
| 1 | School |
| 1 | Institute |
| **20** | **Total** |

**Public route:** `/university/sri-lanka/universities`  
**Status:** Foundation complete for the handbook institution list.

## Course identity directory

**Source:** Imported cutoff table identities only (no scores exposed).  
**Public route:** `/university/sri-lanka/courses`  
**Count:** 260 course–institution pairs  
**Features:** search, institution filter, aptitude-test flag filter  
**Status:** Safe identity directory. Explicitly not an eligibility or cutoff tool.

## Subject / faculty guidance

**File:** `lib/university/sri-lanka/faculty-guidance.ts`  
**Route:** `/university/sri-lanka/requirements`  
**Count:** 6 provisional entries  
**Badge:** `Faculty guidance · needs cycle confirmation`  
**Status:** Informational only. Not connected to eligibility engine.

## Layer separation (enforced)

| Layer | Public? | Feeds eligibility engine? |
|-------|---------|---------------------------|
| Minimum eligibility checker | Yes | General gate only |
| Institution directory | Yes | No |
| Course identity directory | Yes | No |
| Faculty subject guidance | Yes (labelled) | **No** |
| Verified Uni-Code course rules | Only when reviewed | Yes (Phase 3) |
| Historical cutoffs | **No** until review + rights | No |
| Predictions | **No** | No |

## Phase 2 acceptance

- [x] Institution directory audited
- [x] Six provisional guidance entries labelled
- [x] Course identity catalogue + searchable UI
- [x] Cross-links between major Sri Lanka routes
- [x] Cutoff explorer remains gated
- [ ] Additional guidance only with new authoritative sources (ongoing, optional)
