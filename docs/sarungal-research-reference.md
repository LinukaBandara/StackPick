# Sarungal research reference for StackPick University

Research date: 2026-12-24

## Scope and attribution

Sarungal (https://sarungal.website/) is an independent Sri Lankan A/L university cut-off and chances project. It states that its historical cut-off figures are UGC figures checked value by value against the published UGC sheets; its 2026/27 forecasts and chance estimates are Sarungal's own estimates, and it is not affiliated with the UGC.

This document records product research and provenance pointers. It does **not** authorize copying, republishing, scraping, or redistributing Sarungal's database, text, forecasts, or other protected material. Do not ingest Sarungal's estimates as official data. Prefer primary UGC documents for StackPick's own dataset, and independently verify any fact before publication. Seek permission or legal review before bulk reuse of any third-party compilation.

## What Sarungal publicly exposes

Research found the following on its public cut-off index and a sample course page:

- The index advertises 260 Sri Lankan state-university courses, 25 districts, and nine historical academic-year columns spanning 2016/17 through 2025/26 (with gaps in the displayed sequence).
- Courses are grouped into seven streams: Biological Science (78), Physical Science (36), Commerce (25), Arts (34), Engineering Technology (9), Biosystems Technology (11), and courses open to several streams (67). These category counts total 260.
- Course pages show district-level cut-offs, links to corresponding UGC sheets for recent years, and a district selector.
- The sample course page includes a course title, institution, stream, a district-by-year cut-off table, a note distinguishing NQC from a missing figure, an 80% range for Sarungal's own 2026/27 forecast, a brief eligibility/stream note, degree names, a short degree description, study areas, career pathways, and related courses at the same institution.
- Sarungal warns that 2016/17 and 2018/19 were old-syllabus years and should be compared carefully.
- Sarungal's sample page explicitly says its degree/career guide is general guidance written by Sarungal, not official information, and that subjects differ by university.
- Sarungal says its historical cut-offs are checked value by value against UGC sheets. This is a useful validation workflow to emulate using primary sources, not evidence that StackPick may reuse Sarungal's compilation.

## Primary-source verification example

The Sarungal sample page for Biochemistry & Molecular Biology at the University of Colombo links to the official UGC 2025/26 cut-off PDF. The UGC PDF identifies the admission year as 2025/2026, says it is based on the 2025 G.C.E. A/L examination after re-scrutiny, and defines NQC as “No Qualified Candidates” with multiple possible reasons. It is important not to convert NQC to zero or treat it as a numeric cut-off.

For StackPick, record these fields separately:
- admission academic year (e.g. 2025/26);
- A/L examination year (e.g. 2025);
- course and institution identity;
- district;
- exact cut-off value or explicit NQC state;
- source document URL and page/table;
- retrieval date, reviewer, and verification status.

Do not conflate the current handbook/admission year with the examination year represented by historical cut-off values.

## Product capabilities worth considering

1. Course discovery by stream, course name, university, and district.
2. A course detail page with a complete district-by-year historical table.
3. Clear display of unavailable values versus NQC.
4. Links to original UGC documents beside each relevant year.
5. District-aware comparison of a student's Z-score against historical cut-offs.
6. A transparent explanation that a historical cut-off is a past selection threshold, not an admission guarantee.
7. A separate forecast layer with its own author, method, uncertainty interval, version, and validation record; never label it official.
8. Course profiles with verified subject prerequisites, degree structure, study areas, and career information, each with its own source and review status.
9. Related-course navigation and filters across streams/institutions.

## StackPick implementation policy

- Use UGC and institution sources as the authority for rules, course prerequisites, and historical cut-offs.
- Use Sarungal as a feature-discovery and cross-check reference only unless an explicit reuse licence/permission is obtained.
- Reconstruct the data model and UX independently; do not copy Sarungal's prose, page design, forecast values, or compiled tables.
- Historical comparison may be launched only when the corresponding UGC source has been located and the values independently checked.
- Probability/chance percentages and Safe/Target/Reach labels require a defensible outcome dataset and backtesting. Until then, show historical comparison and eligibility separately.
- Preserve an audit trail and version each imported UGC dataset.

## Research links

- Sarungal home: https://sarungal.website/
- Sarungal cut-off index: https://sarungal.website/cutoffs/
- Sarungal sample course page: https://sarungal.website/cutoffs/biochemistry-and-molecular-biology-colombo/
- Official UGC 2025/26 cut-off PDF linked from that course page: https://www.ugc.ac.lk/downloads/admissions/cutoff_2026/COP_2025_2026-ENGLISH_Final.pdf

## Source notes

Public web research performed 2026-12-24. Sarungal index and course-page details are observations of the pages at that time and may change. All published StackPick data must be checked against the original source, not this memo.
