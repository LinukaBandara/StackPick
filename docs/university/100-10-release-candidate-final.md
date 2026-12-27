# StackPick University — engineering release candidate
Date: 2026-12-26. Feature branch only. No merge or deployment without explicit owner authorization. This supersedes the earlier numerical roadmap estimate; completion is measured by functioning modules and release gates, not an invented percentage.

## Delivered
- Original University experience within the existing StackPick site; course profiles and student workspace retain source evidence, print, local public-ID shortlist and cautious missing-data states.
- 260 provisional course–institution identities; 43 official programme-field records (42 reviewed and one partial). These are not course eligibility certifications. Basic minimum eligibility checker supports English, Sinhala and Tamil.
- Ten historical admission cycles have official source links; 2017/2018 is an image-only section of the 2018/2019 handbook. For nine text sources, 55,350 private staged tokens matched positioned words across 83 table-shaped pages. No unpublished numerical tables are exposed.
- Private review tooling now generates 2,214 column candidates and 55,350 cell candidates. Source cycle, hash, PDF page, token ordinal and district are retained. Validation rejects duplicate/missing rows, modified candidates, invalid dates, and a cell reviewer identical to its column reviewer. Unresolved transcription discrepancies must be corrected and re-staged. The blank generated worklist has zero structural errors and zero approved rows. It is intentionally blocked in strict mode. The final scanned source is separate and remains untranscribed; no right-to-publish determination is manufactured.
- The reviewed-rule adapter evaluates explicit alternative branches, minimum grades, distinct-subject matching, O/L and aptitude conditions and missing evidence. Free-text exceptions require individual official review. Synthetic branches pass; real rule registry remains empty as no independent approval has been recorded. The adapter is not connected to public automatic outcome claims.
- Five country guides and 20 official university examples (four per country). New sources checked in official university pages: UCL, Bristol, UNSW, Sydney, Toronto, McGill, Purdue, Michigan, RWTH Aachen and Freie Universität Berlin. Examples are neither rankings nor proof of recognition or eligibility. Country recognition authorities remain separately linked.
- Historical source archive and multi-year comparison form support English, Sinhala and Tamil with explicit translation-draft notices. Language switching retains in-memory comparison values; academic scores are not persisted or transmitted. Other pages remain English except the existing minimum checker and language guidance. The page's outer heading/navigation remain English on the history route.
- SEO: indexable source archive, private tools excluded from sitemap/indexing, canonical URLs, no fabricated course schema, existing software pages retained. No ranking or performance guarantees.
- CI now includes synthetic Python history parsing, geometry and review-worklist validation alongside existing TS, HTTP, security, metadata and workspace tests.

## Source review reproduction (private materials only)
```sh
python scripts/history-review-worklist.py generate --staged-dir /private/staged --review-dir /private/new-review
python scripts/history-review-worklist.py validate --staged-dir /private/staged --review-dir /private/new-review --require-complete
```
Keep raw PDFs, numeric candidates and reviewer identities outside the repository. Independent column reviewer must confirm programme title, institution, Uni-Code or explicit source reference, syllabus, selection basis and notes. A different cell reviewer must read every observed value against that source column. Do not mark anything verified without review. Strict completion is for the nine staged text editions only; the tool never declares publication ready. Scanned 2017/2018 requires a separate controlled transcription.

## Outstanding release gates (cannot be truthfully marked complete)
| Gate | Evidence needed |
|---|---|
| Numeric and rule publication | Documented rights basis for intended usage, independent course/column mapping and cell verification, explicit source editions and footnotes |
| 2017/2018 scan | Independent transcription and visual reconciliation; no OCR-only acceptance |
| Course-specific admission logic | Independently approved programme rule records, verified official sources and real golden tests; currently zero registered |
| Translation | Native-language reviewer checks all draft Sinhala and Tamil wording, remaining English-only tools as necessary |
| Accessibility | Manual screen-reader and real-device/cross-browser review; automated targeted scans are not certification |
| Production | Owner approves exact commit and rollout; verify hosting terms/version, rollback plan and post-release indexing/performance |
 
The scoped preview-quality engineering is ready for review; the complete automated admissions product is gated. Do not present any historical result as a likelihood of admission.

## Follow-up: complete scan-position inventory
See [2017/2018 scanned source staging and review packets](2017-18-scan-and-review-packets.md). All nine scanned pages now have geometry-backed candidate positions (5,475), including 2,750 two-mode preliminary OCR matches. Together with the nine text sources, all ten located cycles have 60,825 private candidate positions and 92 per-page review packets. Zero independent human approvals are recorded; scan and text validation remain blocked. No public runtime changes or raw data publication occurred in this tooling batch.

## Follow-up: practical 2025/26 cutoff preview
The owner requested a simpler review approach after reviewing the Sarungal functionality reference. See [2025/26 cutoff preview](2025-26-cutoff-preview.md). The existing credited 2025/26 transcription is now usable in an explicit local preview, with direct official PDF page links and automated parity evidence, not silently relabeled as human verified. Production remains off by default/noindex; no bulk release of other years or forecasts is approved.

## Follow-up: ten-cycle comparison and international coverage
See [ten-cycle workspace batch](ten-cycle-release-batch.md). The historical workspace accepts two to ten distinct source-checked manual entries or private pasted observations, with explicit confirmations, descriptive statistics and no predictive claim. The country directory now has 25 official-source examples across five countries. The production cutoff preview guard and remaining data/release gates are unchanged.

## Owner scope decision: current supported cycle only
The owner no longer requires old cutoff datasets. Historical bulk publication and production prediction are removed from launch scope. Existing optional archive and private research tools remain for backward compatibility; the student landing page and navigation prioritize the 2025/2026 supported cycle. Only the current-cycle publication basis and explicitly approved release remain necessary for the cutoff feature. Other applicable evidence and accessibility checks still apply; no public release or deployment is implied.

## Result-first cutoff match revision
The current-cycle review preview now keeps the bulk table out of browser props and JSON responses. The server computes the numeric record match rate and returns bounded examples, not individual thresholds or admission probability. This is a functional, original UI inspired only by the reference workflow. Existing repository data is not made private by this decision. The server receives a score/district/search for calculation; production logging, rate limiting/abuse controls and publication basis remain release gates. Grades and course-specific conditions remain separate from the percentage. Explicit owner release approval required.

## Final scoped student experience — 2026-12-27
The current-cycle result-first preview now includes the self-reported local grade/minimums check, separate from the server-side cutoff match rate. API input/media-type/origin checks and a bounded request body are included, with both release switch modes tested in CI. Grades are not sent to the calculation endpoint. The implementation is ready for owner review in its explicitly enabled local preview; production publication basis, hosting log/abuse controls, final approval and deployment remain separate gates. No claim of a verified admission likelihood, verified course-specific eligibility, or a live public release.

## Student-first editorial redesign — 2026-12-27
The University segment now has an isolated student navigation/footer, warm ivory and violet editorial visual system, responsive campus photography (original AI-generated illustrative asset, not a photograph of a named institution), refined home and local admission landing pages, course/institution discovery, international guides and result-first score cards. Software navigation/footer remain unchanged outside the University routes. The 2025/2026 data and calculator semantics, release guard, and no-deployment constraint remain unchanged. No claim of a full redesign of every legacy individual profile page or production publication approval.

### Student app visual system
All University routes inherit a distinct pastel, rounded-card design system, with a labelled five-item floating mobile navigation dock, desktop navigation, and student-focused directory layouts. The reference informed the visual direction, not an exact replica. Core admission rules, preview controls, official source disclosures and software pages are unchanged. The 2025/2026 source coverage details are progressively disclosed below the cutoff explorer.

### Mobile-first student journey
The gated 2025/2026 comparison now uses four steps: stream, optional on-device subjects/grades and general minimums, district, then Z-score and optional interest. Stream and grades are never sent to the match endpoint or persisted. The results provide three explicitly historical categories, bounded alphabetical examples, editable profile, score/search scenario with restore, and shortlist. No numeric cutoff cells, future probabilities, inferred subject eligibility, or unsupported rankings are returned. The directory and shortlist prioritize student actions and the shared pastel interface. The feature remains disabled by default in production; reviewer/source-release approval and independently reviewed course-specific rules remain unresolved.

### Guided questionnaire localization and current-cycle release preparation
- The guided preview supports English, Sinhala and Tamil across the page header, four-step questionnaire, district labels, grade/minimum feedback, calculation status/errors, profile, result metrics, result categories, scenario controls, source disclosures and shortlist actions. The language selector changes copy only and does not submit/reset the profile. Canonical district values and official course/institution names stay in English; searches use those official names. Draft Sinhala/Tamil wording still needs native-language review. Surrounding University navigation and linked English-only pages are not fully translated.
- The current 2025/2026 private verification was rerun against the existing staged source: 260 columns, 6,500 exact score/NQC matches, zero mismatches. This is automatic evidence, not human visual or programme-rule approval.
- A strict programme-rule worklist option now exits unsuccessfully unless all 260 records satisfy the existing independent review and documented rights checks. Current inventory: 260 course identities, 43 with official programme metadata (42 reviewed, one partial), zero independently approved programme-rule drafts.
- The preview endpoint now has a fixed, process-local request budget (120 valid match calculations per 60-second window). This retains no IP, score, district or identifiers. It is an extra safeguard, not a distributed production rate limiter or a guarantee against abuse. Hosting logs and distributed controls still require a production decision.
- Reproduction: `npm run test:university-expansion`; `node --experimental-strip-types scripts/validate-ugc-course-review-worklist.mjs --require-complete` (expected to fail until real review evidence exists); `python scripts/audit-cutoff-preview.py --staged /private/staged/2025-2026.jsonl` (private inputs; do not commit raw sources or review identities).
- The documented request for UGC reuse clarification is in `docs/university-ugc-permission-request.md`; it has not been sent. No permission is implied. Native-language and manual assistive-technology/cross-device checks remain external review tasks. Production and bulk data release remain off by default. No merge or deployment is authorized by this engineering batch.
