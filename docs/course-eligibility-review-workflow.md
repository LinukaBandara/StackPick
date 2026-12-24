# Sri Lanka course eligibility — review workflow

This document defines the release gate for course-specific eligibility data. It is an implementation checklist, not an interpretation of UGC rules or legal advice.

## Purpose

A faculty webpage, prospectus or course description can be a useful source lead, but it must not become an automated eligibility rule until the exact programme is matched to the applicable UGC Uni-Code and the admission-cycle requirements have been independently checked.

## Required identity for every rule

Each course rule must have all of the following before review can begin:

- Country and admission academic year.
- A/L examination year (kept separate from admission year).
- Exact UGC Uni-Code.
- Exact official course title and institution.
- The selection basis and district applicability, where relevant.
- The official source ID, URL, printed page/table or named webpage section.
- Source publication or cycle date, and the date StackPick checked it.
- A short normalized rule statement written by StackPick, not copied source prose.

If the Uni-Code or course identity is ambiguous, the record remains `needs_review`.

## Rule coverage checklist

Review each programme against the applicable official admission-cycle material:

1. A/L stream and subject combination.
2. Subject-specific minimum grades, where specified.
3. O/L requirements, including subject and grade conditions.
4. Aptitude, practical or other additional tests.
5. Special provisions, exceptions and alternative qualifications.
6. Any institution-specific current-cycle clarification.
7. The relationship between the faculty's programme name and the UGC Uni-Code.

A missing condition is not evidence that no condition exists. Record it as unknown and do not mark the course rule complete.

## Two-person verification

The extractor and reviewer must be different people.

The reviewer must independently open the original source and check:
- course title, institution and Uni-Code;
- every subject, grade, combination and exception;
- O/L and aptitude/practical requirements;
- admission year and examination year;
- source page or section references.

Record reviewer identity and review date. A disagreement, unclear scan, broken source, or missing reference returns the record to `needs_review`; do not resolve it by guessing.

## Status transitions

`discovered -> extracted -> needs_review -> verified -> published`

- `discovered`: source or possible course identified; no eligibility use.
- `extracted`: normalized draft created; no eligibility use.
- `needs_review`: awaiting independent comparison or has an unresolved issue; no eligibility use.
- `verified`: second-person review complete for the named cycle; eligible for controlled release checks.
- `published`: explicitly approved for display and the named cycle.
- `superseded`: retained for audit history but replaced by a newer cycle or corrected version.

A record must never move directly from `discovered` or `extracted` to `published`.

## Eligibility-engine release gate

The engine may consume a course rule only when all conditions are true:

- status is `verified` or `published`;
- exact Uni-Code and institution mapping are confirmed;
- the admission academic year matches the student's intended cycle;
- the A/L examination year and applicable attempt rules are explicit;
- all relevant A/L, O/L, aptitude and exception checks are either verified or explicitly marked not applicable with a source-backed reason;
- independent reviewer and review date are present;
- no unresolved discrepancy or reuse-rights restriction blocks the intended use.

Faculty guidance marked `faculty_published_guidance_needs_cycle_confirmation` is informational only. It must not be treated as a verified UGC course rule or included in eligibility calculations.

## Data rights and provenance gate

A public webpage is not automatically a commercial reuse licence. Prefer linking to official sources and storing original, normalized factual metadata. Do not reproduce protected handbook pages, tables, prose, logos or layouts. Before bulk use of UGC handbook-derived course requirements, obtain clarification or permission for the intended commercial use. Preserve third-party dataset attribution and licence conditions separately from UGC source provenance.

If permitted use is unresolved, keep the material out of commercial publication and automated eligibility decisions until reviewed.

## Student-facing wording

- Say **“meets the recorded minimum conditions”** only when every relevant condition is verified for the correct cycle.
- Say **“not enough information to confirm”** when any required input or source rule is unknown.
- Explain which requirement was not met when a verified rule fails.
- Do not claim that meeting minimum eligibility guarantees selection.
- Keep eligibility separate from historical cut-off comparisons.
- Do not show admission probabilities or Safe/Target/Reach labels without validated outcome data and documented back-testing.

## Reviewer record template

Use one record per Uni-Code and admission cycle:

| Field | Required value |
|---|---|
| Rule ID | Stable internal identifier |
| Uni-Code | Exact official code |
| Course / institution | Exact identity |
| Admission academic year | Explicit cycle |
| A/L examination year | Explicit year |
| Source references | URL + page/table/section |
| A/L conditions | Normalized, complete |
| O/L conditions | Normalized, complete or source-backed not applicable |
| Aptitude / practical tests | Normalized, complete or source-backed not applicable |
| Exceptions | Explicit list or source-backed none |
| Extracted by / date | Person and date |
| Reviewed by / date | Different person and date |
| Verification status | Current workflow state |
| Rights review | Cleared / pending / restricted |
| Notes | Unresolved items and decision rationale |
