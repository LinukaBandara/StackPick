# StackPick University — Sri Lanka phase progress

**Last updated:** 2026-12-25  
**Overall estimate:** 62%  
(Phase 1 tooling complete · Phase 2 directory + student journey CTAs · Phase 3 engine scaffolded with **zero** published course rules · human cutoff review still outstanding)

## Phase 1 — Review tooling (45→55%)

### Engineering complete
- Exclusive worksheet generator + `review_key`
- Hardened validator + source reconciliation
- Fixtures, workflow doc, source/rights register
- Scripts: `generate:university-review`, `validate:university-review`, `check:university-data`

### External remaining
- Human visual review of 6,500 cells
- Publication/reuse basis in rights register
- Explorer stays gated (`notFound` + `noindex`)

## Phase 2 — Directory & subject guidance (55→65%)

### Complete on branch
- Institutions directory (20 UGC HEIs)
- Course identity directory `/university/sri-lanka/courses` (260 pairs, search + filters)
- Faculty guidance page with explicit status labels (6 provisional entries)
- Cross-links between landing, courses, universities, requirements
- Sitemap includes safe university routes (not cutoffs)
- Audit doc: `docs/university/sri-lanka-directory-audit.md`

### Student journey (2026-12-25)
- Course cards: **View course details** + **Check basic minimums** CTAs
- Identity detail route `/university/sri-lanka/courses/[id]` (names only; no Uni-Code claims)
- Directory: pagination (20), clear filters, search includes directory id, `aria-live` on count only
- Student-facing badge labels (name listing / aptitude / all-island merit with titles)
- Minimum checker accepts `?course=` context banner: explicit **no verified course rule**
- Sitemap includes course identity detail routes (not cutoffs); directory focus-visible polish

### Optional later
- Additional faculty guidance only with new authoritative sources
- Richer institution profile pages
- Uni-Code search after independent mapping review

## Phase 3 — Course-specific eligibility (65→80%) — SCAFFOLDED

### Complete scaffolding
- Explainable engine in `lib/university/sri-lanka/course-eligibility.ts`
  - Outcomes: `meets_requirements` | `does_not_meet` | `more_information_needed` | `not_yet_supported`
  - Structured reasons + “does not guarantee admission” always set
  - Refuses provisional/incomplete/year-mismatched rules
- Empty registry: `lib/university/sri-lanka/verified-course-rules.ts` (must stay empty until real reviews)
- Expanded fixture tests in `scripts/test-university-eligibility.mjs`
- Review workflow already documented in `docs/course-eligibility-review-workflow.md`

### Not done (correctly blocked)
- No real Uni-Code rules loaded
- No public UI that claims course-specific eligibility for named programmes
- Faculty guidance remains disconnected from the engine

### To advance Phase 3 percentage
1. Extract rules with exact Uni-Code + page refs from official sources
2. Independent second-person review
3. Rights clearance for intended display
4. Wire UI only for `verified`/`published` rules
5. Keep unsupported courses as `not_yet_supported` (no fake fails)

## Phases 4–6 (unchanged order)

| Phase | Target | Focus |
|-------|--------|--------|
| 4 | 80–88% | Historical cutoff explorer after cell review + rights |
| 5 | 88–95% | Full results UX + release QA |
| 6 | 95–100% | Launch verification + SEO polish |

## SEO stance

**Safe to index when merged:** `/university`, `/university/sri-lanka`, universities, courses (identity), requirements, minimum checker context.  
**Keep out of index:** cutoff explorer until data + rights gates pass.  
Software comparison SEO continues in parallel.


## Admissions evidence work — 26 December 2026

- Reviewed the official UGC 2025/2026 handbook structure: 255 Uni-Codes; the Uni-Code directory is printed pages 142–148, course prerequisites are in Section 2.2 (printed pages 31–110), O/L conditions are on printed pages 149–150, and aptitude/practical requirements are on pages 151–162.
- Added a separate course-rule review draft model and validator. It requires separate four-character Uni-Code and hierarchical Section 2.2 heading reference fields, confirmed identity mapping, exact cycle and source pages, completed A/L/O/L/aptitude/exception checks, documented reuse-rights evidence, and different extractor/reviewer identities.
- Added batch-level uniqueness checks so one Uni-Code cannot point to two different course identities in the same admission cycle, and one identity cannot silently receive multiple codes.
- Added synthetic test fixtures only; no real UGC rule is loaded into the eligibility engine.
- Extended the A/L review draft structure to preserve OR alternatives, AND-groups within each alternative, and an explicit distinct-subject allocation setting. The public eligibility engine is still not wired to handbook-derived rules.
- Created a blank 260-pair review worklist at `data/university/sri-lanka/review/ugc-course-rule-review-worklist-2025-2026.csv`. 43 rows already have programme metadata status; Uni-Code and admissions evidence fields remain blank/pending.
- UGC permission has not been requested or received in the repository record. The public `verifiedCourseRules` registry remains empty, as required by the project release gate.
