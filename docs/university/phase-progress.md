# StackPick University — Sri Lanka phase progress

**Last updated:** 2026-12-25  
**Overall estimate:** 48% (Phase 1 engineering complete; Phase 2 started; human review still outstanding)

## Phase 1 — Review tooling & source control (target 45→55%)

### Engineering complete
- Generator exclusive-create + stable `review_key`
- Hardened validator with source reconciliation
- Fixtures for common failure modes
- Workflow doc + source/rights register
- npm scripts: `generate:university-review`, `validate:university-review`, `check:university-data`

### Still required (external / human)
- Independent visual review of all 6,500 cutoff cells against the official UGC PDF
- Publication/reuse basis recorded in the source-rights register
- Public cutoff explorer remains **gated** until both are done

Phase 1 percentage is not raised to 55% until the human review process is in active use against the official PDF. Tooling alone does not close the milestone.

## Phase 2 — Directory & subject guidance (target 55→65%) — IN PROGRESS

### Done in this batch
- Directory coverage audit document
- Course identity catalogue helper (titles + institutions only)
- Explicit separation of guidance layers documented

### Next within Phase 2
- Optional UI: show course identity search without cutoff numbers
- Expand faculty guidance only with authoritative linked sources
- Keep “needs cycle confirmation” labels on all provisional entries
- Do not map Uni-Codes or enable course-specific eligibility yet (Phase 3)

## Later phases (unchanged)

| Phase | Target | Focus |
|-------|--------|--------|
| 3 | 65–80% | Course-specific eligibility rules (reviewed) |
| 4 | 80–88% | Historical cutoff explorer (cleared data only) |
| 5 | 88–95% | Student results + release QA |
| 6 | 95–100% | Launch verification + SEO |

## SEO stance

- Live landing + minimum checker may be indexed with accurate titles/descriptions.
- Gated explorer, unverified cutoffs, and provisional eligibility claims stay out of the index.
- Software comparison SEO continues in parallel and is not blocked by university data gates.
