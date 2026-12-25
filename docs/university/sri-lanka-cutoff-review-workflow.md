# Sri Lanka cutoff review workflow

Scope: 2025/2026 historical cutoff data. This is an internal review workflow, not approval to publish.

1. Obtain the official UGC source PDF and confirm the admission cycle and examination year.
2. Run `node scripts/generate-university-cutoff-review.mjs` from the repository root. Existing worksheets are never overwritten.
3. For each row, compare the imported value with the official PDF. Record the PDF page number (1-based), observed value, reviewer and date (YYYY-MM-DD). Use the same NQC notation as the import. Record discrepancies in review_notes and leave them unverified.
4. Set review_result to `verified` only after an independent human check. Do not bulk mark rows verified.
5. Run `node scripts/validate-university-cutoff-review.mjs` to check worksheet structure and verification fields. Pass a CSV path as the first argument to check a different worksheet. Use `--require-complete` after the path to fail if any rows remain pending.
6. Independently reconcile worksheet keys and row count against the source dataset before release. The validator checks internal consistency only; it cannot verify the PDF, reviewer independence, dataset completeness or reuse rights.
7. Obtain and record permission or an appropriate legal basis for publication. Keep the explorer gated until review and rights are approved. Do not infer admission probabilities from historical cutoffs.

Track discrepancies and review completion separately from code completion. Keep reviewer details and worksheets internal; do not ship them in public assets.
