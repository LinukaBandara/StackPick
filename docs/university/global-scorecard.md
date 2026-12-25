# StackPick University — Global scorecard

**Updated:** 2026-12-25  
**Rule:** Accuracy over country count. A country is not complete because a landing page exists.

## Overall

| Metric | Value |
|--------|-------|
| Global platform estimate | **~14%** (architecture + SL flagship only) |
| Sri Lanka estimate | **~65%** engineering; data gates block higher |
| Countries with public hub | **1** (Sri Lanka) |
| Countries tracked in registry | **16** |
| Countries with invented data | **0** |
| Published scholarships | **0** |

```
Global    [###-----------------] ~14%
Sri Lanka [#############-------] ~65%
```

## Sri Lanka detailed scorecard

| Area | Status |
|------|--------|
| Country overview | Implemented |
| Education-system orientation | Implemented (guide + landing) |
| Institution directory (20 UGC HEIs) | Implemented |
| Institution profiles | Implemented (identity + linked courses) |
| Programme identity directory (260 pairs) | Implemented |
| Programme identity detail | On PR #109 (not this branch) |
| Faculty subject guidance | Partial (6 provisional) |
| Minimum eligibility checker | Implemented (general UGC minimums) |
| Course-specific eligibility rules | Scaffolded — registry empty |
| Historical cutoff explorer | Blocked — human review + rights |
| Scholarships directory | Schema + empty published list |
| Comparison tool | Not started |
| Application planner / dashboard | Not started |

### Hard blockers (Sri Lanka)

1. Human visual review of 6,500 cutoff cells.
2. Publication/reuse rights for cutoff tables.
3. Verified Uni-Code rules before any public course-specific result.

## Next

1. Merge #109, then this branch (#110), so course identity detail links exist.
2. Add official institution websites only from primary sources.
3. First scholarship rows only after source URL + reviewer.
4. Cutoff explorer only after review + rights.
