# StackPick University — Sri Lanka phase progress

**Last updated:** 2026-12-25  
**Overall estimate:** 52% (Phase 1 engineering complete; Phase 2 directory UI live on branch; human cutoff review still outstanding)

## Phase 1 — Review tooling & source control (target 45→55%)

### Engineering complete
- Generator exclusive-create + stable `review_key`
- Hardened validator with source reconciliation
- Fixtures, workflow doc, source/rights register
- npm scripts: `generate:university-review`, `validate:university-review`, `check:university-data`

### Still required (external / human)
- Independent visual review of all 6,500 cutoff cells against the official UGC PDF
- Publication/reuse basis recorded in the source-rights register
- Public cutoff explorer remains **gated** (`notFound` + `noindex`)

## Phase 2 — Directory & subject guidance (target 55→65%) — IN PROGRESS

### Done
- Directory coverage audit document
- Course identity catalogue helper + loader from cutoff JSON (names only)
- **`/university/sri-lanka/courses`** searchable directory (260 pairs, institution filter, aptitude filter)
- Explicit separation of guidance layers; faculty `statusLabel` on requirements page
- Landing page links to courses / universities / requirements
- Sitemap entry for courses route

### Still open within Phase 2
- Expand faculty guidance only with new authoritative linked sources
- Optional: deeper institution profile pages (still directory-level is enough)
- Uni-Code mapping remains Phase 3

## Later phases

| Phase | Target | Focus |
|-------|--------|--------|
| 3 | 65–80% | Course-specific eligibility rules (reviewed) |
| 4 | 80–88% | Historical cutoff explorer (cleared data only) |
| 5 | 88–95% | Student results + release QA |
| 6 | 95–100% | Launch verification + SEO |

## SEO stance

- Indexable now (when merged): landing, checker, institutions, requirements, **courses identity directory**
- Not indexable: cutoff explorer (gated)
- Software comparison SEO continues in parallel
