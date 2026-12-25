# StackPick University — Global scorecard

**Updated:** 2026-12-25  
**Rule:** Accuracy over country count. A country is not “complete” because a landing page exists.

## Overall

| Metric | Value |
|--------|-------|
| Global platform estimate | **~12%** (architecture + SL flagship only) |
| Sri Lanka estimate | **~62–65%** engineering; data gates block higher |
| Countries with public hub | **1** (Sri Lanka) |
| Countries tracked in registry | **16** |
| Countries with invented data | **0** |

```
Global  [##------------------] ~12%
Sri Lanka [############--------] ~63%
```

## Sri Lanka detailed scorecard

| Area | Status |
|------|--------|
| Country overview | Implemented |
| Education-system orientation | Implemented (guide + landing) |
| Institution directory (20 UGC HEIs) | Implemented |
| Institution profiles | Implemented (identity + linked courses) |
| Programme identity directory (260 pairs) | Implemented |
| Programme identity detail | Implemented (branch / PR #109) |
| Faculty subject guidance | Partial (6 provisional) |
| Minimum eligibility checker | Implemented (general UGC minimums) |
| Course-specific eligibility rules | Scaffolded — **registry empty** |
| Historical cutoff explorer | **Blocked** — human review + rights |
| Scholarships directory | Not started |
| Comparison tool | Not started |
| Application planner / dashboard | Not started |
| SEO (safe routes) | Partial |
| Accessibility | Improving |

### Hard blockers (Sri Lanka)

1. **Human visual review** of 6,500 cutoff cells — cannot be automated or fabricated.
2. **Publication/reuse rights** for cutoff tables — separate legal gate.
3. **Verified Uni-Code rules** — require extraction + second review + rights before public registry entries.

## Global countries (registry)

| Country | Status | Public hub |
|---------|--------|------------|
| Sri Lanka | implemented | Yes |
| UK, AU, CA, US, IN, SG, NZ, MY, DE, FR, IE, NL, JP, KR, AE | not_started | No |

## Open pull requests (University-related)

| PR | Topic | Notes |
|----|-------|-------|
| #109 | Student journey CTAs, course identity detail, sitemap | Merge candidate after smoke test |
| #108 | SEO FAQs + robots disallow cutoffs | Parallel software SEO |

## Next execution order

1. Merge safe University PRs after preview checks.
2. Finish remaining institution profile enrichment from **official** sources only (websites, contacts).
3. Scholarships schema + empty published list until verified awards exist.
4. Global country page template that shows **coverage status** without empty SEO spam.
5. Cutoff explorer only after human review + rights.
