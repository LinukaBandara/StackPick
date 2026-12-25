# Course eligibility engine (Phase 3)

**Status:** Scaffolded and tested with synthetic fixtures only.  
**Public verified rules:** **none** (`verifiedCourseRules` is intentionally empty).

## Files

| Path | Role |
|------|------|
| `lib/university/sri-lanka/course-eligibility.ts` | Evaluation engine |
| `lib/university/sri-lanka/verified-course-rules.ts` | Registry of reviewed rules (empty) |
| `scripts/test-university-eligibility.mjs` | Fixture tests |
| `docs/course-eligibility-review-workflow.md` | Human review gate |

## Outcomes (student-facing)

| Outcome | When |
|---------|------|
| `meets_requirements` | Verified rule, correct cycle, general minimum met, all modelled subject groups met |
| `does_not_meet` | Verified rule shows a failed subject group, or general minimum not met |
| `more_information_needed` | Grades missing for a group that could still pass, or general minimum unknown |
| `not_yet_supported` | No rule, provisional rule, incomplete source metadata, year mismatch, unresolved additional requirements |

Every result sets `doesNotGuaranteeAdmission: true`.

## Hard refusals

The engine will **not** emit `meets_requirements` or `does_not_meet` from:

- Faculty guidance records
- Historical cutoff rows
- Provisional / needs_review rules
- Rules missing Uni-Code, source URL, or source page
- Rules with `additionalRequirements` other than `none`

Unsupported courses must show **not yet supported**, never a fabricated fail.

## Adding a real rule (checklist)

1. Confirm exact Uni-Code, course title, institution, admission year, examination year.
2. Extract subject groups with page/section references from the official cycle source.
3. Record O/L, aptitude, and exceptions — or document source-backed “none”.
4. Second-person review per `docs/course-eligibility-review-workflow.md`.
5. Rights review for the intended public display.
6. Only then append to `verifiedCourseRules` with `review: "verified"`.
7. Extend tests with that rule’s boundary cases.
8. Wire UI only after the above.

## Running tests

```bash
npm run test:university-eligibility
```
