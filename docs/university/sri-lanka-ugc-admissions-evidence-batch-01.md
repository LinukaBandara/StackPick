# Sri Lanka UGC admissions evidence — Batch 01

Admission cycle under review: 2025/2026 (based on G.C.E. A/L 2025). Publication remains blocked pending written reuse clarification and independent review.

## Official source map

Primary source: University Grants Commission, Admission to Undergraduate Courses of the Universities in Sri Lanka, Academic Year 2025/2026.

- Handbook: https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf
- Uni-Code directory: printed pages 142–148 (PDF pages 149–155).
- A/L subject prerequisites: Section 2.2, printed pages 31–110.
- O/L requirements: printed pages 149–150 (PDF pages 156–157).
- Practical/aptitude requirements: printed pages 151–162 (PDF pages 158–169).

The handbook states that there are 255 Uni-Codes in this cycle and describes each as a unique identity for an individual course at a particular university, campus or institute.

## Evidence rules

- The Uni-Code directory maps course/institution pairs, not course titles alone.
- The same broad course may have several codes across institutions.
- Section 2.2 uses hierarchical heading references (for example, 2.2.3.1 for Medicine); these identify where prerequisite text appears, not a separate course code. Store the four-character Uni-Code separately and never derive it from a Section 2.2 heading.
- A/L requirements can contain alternative combinations, grade thresholds, O/L conditions, aptitude/practical tests and exceptions. Flattening these into one unordered subject list can change the rule.
- The handbook states that applicants must satisfy the relevant course prerequisites in addition to the general admission minimum.

## Coverage worklist

The current StackPick catalogue contains 260 course–institution identity pairs. This is a worklist from the existing imported identity dataset, not a claim that the UGC handbook has 260 Uni-Codes. Every pair needs exact matching against the official code directory.

Priority clusters:
1. Medicine (12 institution pairs), Dental Surgery and Veterinary Science.
2. Engineering and Moratuwa specialisations.
3. Agriculture, Agricultural Technology & Management, Food Science & Technology and Animal Science & Fisheries.
4. Computer Science, Information Systems, Software Engineering, AI and other IT programmes.
5. Law, Arts and Management.
6. Nursing, Pharmacy, Medical Laboratory Sciences, Radiography and Physiotherapy.

## Rights and independent review

The existing UGC permission-request document is a checklist, not proof a request was sent or permission granted. The course-rule workflow therefore blocks publication until intended reuse rights are explicitly cleared, exact identity and Uni-Code are confirmed, all A/L, O/L, aptitude and exception conditions have been checked, and a different person has independently reviewed the record.

No handbook-derived Uni-Code or prerequisite record is added to the public eligibility registry in this batch. The public registry remains empty.

## Engineering delivered

- Added a structured review-draft type separate from the public CourseRule type.
- Added a release-gate validator that blocks unresolved rights, missing O/L/aptitude review, ambiguous course mapping, missing source pages, same-person review and incomplete cycle metadata.
- Added synthetic fixture tests only. These fixtures are not actual UGC programme rules.
- Added a blank 260-pair review-worklist generator. The worklist contains no Uni-Codes or extracted prerequisites and is not imported into the public app.


## Worklist structure and validation

The blank internal worklist is:

\`data/university/sri-lanka/review/ugc-course-rule-review-worklist-2025-2026.csv\`

It contains one row for each of the 260 existing course–institution identities. It now has dedicated columns for:
- programme metadata status;
- four-character UGC Uni-Code and a separate hierarchical Section 2.2 heading reference;
- independent identity mapping status;
- A/L OR/AND alternative structures and O/L requirement structures;
- aptitude/practical conditions and exception records;
- exact source references and PDF pages;
- rights evidence and the person/date that checked it;
- extractor and independent reviewer identities/dates.

The 43 identity pairs with existing programme metadata have their metadata status carried into the worklist (42 verified fields, 1 partial); the other 217 are marked \`not_started\`. This does not imply any of the 43 Uni-Code mappings or admissions rules is verified.

CI runs:
- \`npm run test:university-course-rule-review\` — synthetic tests for the review gate and batch mapping uniqueness.
- \`npm run validate:university-course-rule-review-worklist\` — checks full 260-row identity coverage, cycle consistency, separate code formats, duplicate Uni-Codes, evidence structures, rights and two-person review gates.

The CSV is excluded from application imports. It is a review worksheet, not a public catalogue or evidence of completed human review. The generator uses exclusive-create mode and will not overwrite the worksheet if it already exists.
