# StackPick University — data quality and source policy

## Non-negotiable publishing rules

1. Prefer primary authorities: UGC, Department of Examinations, the relevant ministry, and the university or official admissions body responsible for a course.
2. Every data point must record its publisher, exact source URL, academic year, examination year (where relevant), document page/table or official record identifier, extraction date, reviewer, and verification state.
3. Never mix an examination year with an admission academic year. Store both explicitly.
4. Never infer a missing cut-off, course prerequisite, district mapping, seat count, or aptitude-test rule.
5. Keep source files and extracted records separate. Preserve the original document reference and a checksum in the ingestion process.
6. A second reviewer must compare extracted values against the original PDF/table before a record can be published.
7. When a source is corrected or replaced, retain the old version and mark the new version as superseding it. Never silently overwrite published historical values.
8. Do not republish UGC handbook pages or reproduce protected handbook content. Link to official documents and provide original factual summaries. Confirm permissions before bulk extraction or republication.
9. Never describe historical cut-off proximity as a statistically validated admission probability.
10. Do not publish a percentage, Safe/Target/Reach category, or current selection claim until its method has been back-tested against held-out admission years and its limitations are disclosed.

## Record lifecycle

discovered -> extracted -> independently_checked -> approved -> published

Any mismatch, missing page reference, ambiguous course title, unclear academic year, or unverified transcription returns the record to needs_review.

## Sri Lanka cut-off record fields

- admission_academic_year
- examination_year
- course_code / Uni-Code
- course_title
- institution
- district (nullable only where the official selection basis is island-wide)
- minimum_z_score (decimal, preserve source precision)
- merit_basis
- source_id
- source_page_or_table
- extracted_at
- checked_by
- verified_at
- status

Store NOC as a distinct source status, never as zero or a numeric Z-score.

## Current verified source starting point

The official UGC 2025/2026 handbook is based on the 2025 G.C.E. A/L examination. It explains Z-score and cut-off methodology and includes previous-year cut-off tables for guidance. The official UGC notice separately states the minimum grade, attempt and Common General Paper conditions for that admission cycle.

The handbook warns that Z-scores and cut-offs vary with annual performance, course demand, available places and district population. Historical cut-offs must therefore not be presented as guaranteed admission thresholds.

## Prediction policy

A first release may provide official minimum-condition checks, course-specific eligibility checks after the prerequisite dataset is verified, and exact historical cut-off comparisons with year and district visible.

A statistical probability is a separate feature. It requires suitable historical applicant/cohort outcome data, an explicit target definition, a defensible training/validation split, calibration checks, and measured performance. If those data are unavailable, show a transparent historical comparison and no probability.


## Institution-published subject guidance

Institutional course/faculty pages may be used as source leads for independently authored, normalized factual metadata. Keep each entry separate from UGC Uni-Code eligibility unless the mapping is explicit and verified for the correct admission cycle. Store the original URL, exact section, access date, and limitations. Do not copy page prose, logos, prospectus layouts or other protected expression. A public webpage is not, by itself, an explicit commercial reuse licence.

The initial Faculty of Science subject-combination records from the University of Colombo are published as guidance only. They remain unavailable to the eligibility engine until current-cycle applicability and UGC course-code mapping are independently confirmed. The Wayamba entry-qualifications page reviewed on 2026-12-24 concerns a specific programme context and was not generalized into national UGC degree requirements.
