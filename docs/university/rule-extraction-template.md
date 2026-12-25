# Uni-Code rule extraction template (Phase 3)

Use this when turning an official UGC handbook entry into a StackPick course rule.
**Do not mark a rule verified from this template alone.** Second-person review is mandatory.

## Before you start

1. Open the official **UGC Admissions Handbook 2025/2026** PDF (primary source).
2. Locate the course description **and** the Uni-Code list (handbook states Uni-Codes are listed in the published handbook; FAQ text points to the Uni-Code section).
3. Keep admission academic year (`2025/2026`) separate from A/L examination year (`2025`).
4. Do not copy handbook prose into the public site. Store normalized factual fields only.

## Identity block (required)

| Field | Example / instruction |
|-------|----------------------|
| `uniCode` | Exact code from the Uni-Code list (e.g. format used in handbook) |
| `officialCourseTitle` | Exact course of study title |
| `institutionName` | Exact HEI name |
| `admissionYear` | `2025/2026` |
| `examinationYear` | `2025` |
| `sourceId` | `ugc-handbook-2025-2026` |
| `sourceUrl` | Official handbook PDF URL |
| `sourcePage` | 1-based PDF page where the requirement appears |
| `sourceSection` | Free-text section/table label for the reviewer |

## Subject rules

For each group:

- `label` — short description (“Required three subjects”, “Choose 1 from …”)
- `subjects` — official subject names as in the handbook
- `count` — how many must be satisfied
- `minimumGrade` — `S` / `C` / `B` / `A` only

If the handbook lists alternatives, model them as separate groups or an `any_of`-style count, not as guessed equivalences.

## Additional requirements

Set `additionalRequirements` to:

- `none` — only when the source explicitly has no further O/L/aptitude conditions **or** you have verified none apply for this rule slice
- `present` — aptitude, O/L, interview, etc. exist (engine will return `not_yet_supported` until modelled)
- `unknown` — default while extracting

## Status workflow

```
discovered → extracted (draftCourseRules) → needs_review → verified → published
```

- Drafts live in `lib/university/sri-lanka/draft-course-rules.ts` only.
- Verified rows live in `verified-course-rules.ts` only after second-person sign-off.
- Faculty guidance pages are **not** a substitute for Uni-Code rules.

## Reviewer sign-off fields

| Field | Required |
|-------|----------|
| Extracted by / date | Yes |
| Reviewed by / date | Yes (different person) |
| Uni-Code confirmed on list | Yes |
| Subject groups checked against handbook | Yes |
| O/L / aptitude disposition | Yes |
| Rights note for display | Yes |

## CSV columns for batch extraction

See `data/university/sri-lanka/review/course-rule-extraction-header.csv`.
