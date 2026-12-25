# Review worksheet fixtures

Small CSV samples used to exercise `scripts/validate-university-cutoff-review.mjs`.

These are **not** production review evidence. Do not treat them as verified data.

| File | Purpose |
|------|--------|
| `valid-partial.csv` | Well-formed header + a few pending rows (should pass structure checks) |
| `duplicate-key.csv` | Duplicate `review_key` (must fail) |
| `verified-mismatch.csv` | `review_result=verified` but observed value ≠ imported (must fail) |
| `invalid-date.csv` | Verified row with bad `reviewed_at` (must fail) |

Run examples:

```bash
node scripts/validate-university-cutoff-review.mjs data/university/sri-lanka/review/fixtures/valid-partial.csv --no-reconcile
node scripts/validate-university-cutoff-review.mjs data/university/sri-lanka/review/fixtures/duplicate-key.csv --no-reconcile
```

Use `--no-reconcile` for tiny fixtures that do not cover the full 6,500-key source set.
