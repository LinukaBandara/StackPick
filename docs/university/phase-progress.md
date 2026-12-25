# StackPick University — Sri Lanka phase progress

**Last updated:** 2026-12-25  
**Overall estimate:** 60%

## Production verification (post-merge)

| Route | Production result |
|-------|-------------------|
| `https://www.stackpick.tech/university/sri-lanka/courses` | **200** |
| `https://www.stackpick.tech/university/sri-lanka/cutoffs` | **404** (gated, correct) |
| Merge on `main` | `588912a` (PR #107) |

## Phase 1 — Review tooling

Engineering complete on `main`. Human cell review + rights basis still external.

## Phase 2 — Directory & guidance

Largely complete on `main`: institutions, courses identity search, requirements guidance, cross-links, sitemap.

## Phase 3 — Course-specific eligibility

### On `main`
- Explainable engine + empty `verifiedCourseRules`
- Fixture tests

### On `feature/university-phase3-rule-pipeline`
- Draft registry isolated from verified registry
- Rule extraction template + CSV header for humans
- `EligibilityResultCard` for all four outcomes
- Courses page shows safe **not yet supported** state (registry empty)
- Isolation test script

### Still required to raise Phase 3 further
1. Extract real Uni-Codes from the official handbook (human + PDF)
2. Second-person review
3. Rights clearance for display
4. Only then move rows into `verifiedCourseRules`

## Phases 4–6

Unchanged: cutoffs after review → results QA → SEO polish.
