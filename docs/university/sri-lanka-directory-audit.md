# Sri Lanka directory & subject guidance audit

**Audit date:** 2026-12-25  
**Cycle in scope:** UGC admission academic year 2025/2026  
**Phase:** 2 (55–65% target)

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

**Status:** Foundation complete for the handbook institution list. This is a navigational directory, not a course catalogue.

**Gaps / notes:**
- Open University of Sri Lanka is outside the standard UGC internal-admission path in this module (not listed in the current 20).
- Institution rows do not yet carry per-row handbook page citations beyond the section-level source.
- No claim is made that every institution offers every stream.

## Course identity coverage (from cutoff dataset)

The imported cutoff JSON contains **260 course–institution pairs** for 2025/2026. These identities are useful for directory/search scaffolding.

| Field available | Use allowed now |
|-----------------|-----------------|
| Course title as published in cutoff table | Directory label only |
| Institution name | Directory label only |
| All-island merit flag | Metadata only |
| Aptitude-test flag (after PDF corrections) | Metadata only |
| District cutoffs | **Not** for public explorer until cell review + rights clearance |

**Status:** Identity catalogue can be derived safely. Eligibility rules and public cutoff values remain gated.

## Subject / faculty guidance

**File:** `lib/university/sri-lanka/faculty-guidance.ts`  
**Count:** 6 provisional entries

| ID | Institution | Intake | Status |
|----|-------------|--------|--------|
| uom-engineering-common-intake | University of Moratuwa | Engineering — Common | needs cycle confirmation |
| uoc-physical-science-intake | University of Colombo | Physical Science | needs cycle confirmation |
| uoc-biological-science-intake | University of Colombo | Biological Science | needs cycle confirmation |
| uoc-industrial-statistics-mathematical-finance-intake | University of Colombo | Industrial Statistics & Mathematical Finance | needs cycle confirmation |
| uoc-biochemistry-molecular-biology-intake | University of Colombo | Biochemistry & Molecular Biology | needs cycle confirmation |
| uoc-medical-imaging-technology-intake | University of Colombo | Medical Imaging Technology | needs cycle confirmation |

**Rules for expansion:**
- Expand only where an official faculty or UGC source can be linked.
- Never present faculty guidance as a confirmed UGC Uni-Code rule.
- Never connect provisional guidance to the eligibility engine until independently mapped and reviewed.
- Label every entry with cycle status and limitations.

## What must stay distinct

| Layer | Meaning | Public claim allowed? |
|-------|---------|------------------------|
| Minimum eligibility checker | General A/L + Common General Paper conditions | Yes, with “not an official decision” |
| Faculty subject guidance | University-published subject combinations | Yes, as guidance with limitations |
| Course-specific eligibility | Uni-Code + cycle mapped rules | Only after independent review |
| Historical cutoffs | District Z-scores / NQC | Only after cell review + rights basis |
| Predictions | Probability of admission | No (gated feature) |

## Phase 2 acceptance checklist

- [x] Institution directory audited against handbook section reference
- [x] Six provisional guidance entries listed with status labels
- [x] Course identity catalogue available without exposing cutoff values
- [ ] Additional guidance entries only when authoritative sources are attached
- [ ] Uni-Code mapping deferred to Phase 3 (course-specific eligibility)
- [ ] Public UI continues to show “needs cycle confirmation” for provisional guidance

## Related files

- `lib/university/sri-lanka/institutions.ts`
- `lib/university/sri-lanka/faculty-guidance.ts`
- `lib/university/sri-lanka/course-identity.ts` (generated catalogue)
- `docs/university/sri-lanka-cutoff-review-workflow.md`
- `docs/university/sri-lanka-source-rights-register.md`
