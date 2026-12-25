# Course rule extraction template (provisional only)

Use one copy per Uni-Code. **Do not** paste completed templates into `verified-course-rules.ts` until second-person review and rights clearance are done.

## Identity

| Field | Value |
|-------|--------|
| Uni-Code | |
| Course title (official) | |
| Institution | |
| Faculty / campus | |
| Admission year (UGC cycle) | |
| Examination year (A/L) | |
| Source document title | |
| Source URL | |
| Source page / section | |
| Extracted by | |
| Extraction date | |

## General minimum (if stated)

- Minimum grades / Z-score / other:
- Applies to: all applicants / stream-specific:

## Subject groups (model only what the source states)

For each group:

1. **Group label**
2. **Required subjects / options** (exact wording + page)
3. **Minimum grade per subject** (if any)
4. **Notes / exceptions**

## Additional requirements

- O/L English / other O/L:
- Aptitude / interview / portfolio:
- Other:
- Explicit "none" in source? (yes/no + page)

## Review status

- [ ] Exact Uni-Code confirmed against official list for this cycle
- [ ] Subject groups transcribed with page refs
- [ ] Additional requirements recorded or source-backed "none"
- [ ] Second-person review completed (name + date)
- [ ] Rights/reuse cleared for intended public display
- [ ] Only then: append to `verifiedCourseRules` with `review: "verified"`

## Engine mapping notes

- Outcome if incomplete: keep as draft; engine must return `not_yet_supported`
- Never invent grades or probability of admission
