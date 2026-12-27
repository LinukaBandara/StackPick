# StackPick University — 100/10 product specification
**Version:** 1.0 (proposal for owner review) · **Date:** 2026-12-26  
**Scope:** Student-facing education discovery, not an admissions authority. No deployment, merge, or paid service is authorized by this specification. “100/10” is an aspiration, not a measured rating.

## 1. Product promise
Help a student understand their options, compare the evidence, and take the next sensible application step without creating an account. Make uncertainty obvious and show the official source beside every consequential claim. Stand alongside the existing software discovery vertical, which must retain its identity, routes and behavior.

**Success:** a student can locate a relevant programme, understand minimum conditions versus historical competitiveness, compare alternatives, and reach the official application site. A counselor can verify a claim from its citations. A student with incomplete data gets a useful next step, not a false rejection. Avoid collecting student identities; no index-number lookup, scraping of individual admissions results, or gatekeeping actual admission. No monetization features or advertising targeting are in scope.

## 2. Current state and evidence
Baseline: main commit 822312163e4ac90958e1ff527e06d59f6aefd4d6; see [phase progress](phase-progress.md), [global scorecard](global-scorecard.md), [rights register](sri-lanka-source-rights-register.md), [research reference](../sarungal-research-reference.md).
- Next.js App Router, TypeScript, React, Tailwind; keep the installed versions and lockfile unless independently justified. Existing /best, /software, /categories, /comparisons, /guides and related pages remain intact.
- Sri Lanka: 20 institution identities, 260 course–institution identity pairs, 25 districts; 43 worklist rows have programme metadata status per the 26 Dec note. These are identity/metadata observations, not 260 verified admissions rules.
- Basic minimum checker and directories are implemented. Rule engine/review scaffold exists but public rule registry is empty; /cutoffs is intentionally blocked with noindex/notFound.
- 6,500 imported cutoff cells cross-checked against another extraction; independent visual sign-off and documented publication basis still outstanding. Handbook rule reuse permission not requested or received in the repository record.
- 16 countries registered, one implemented public hub. Existing scorecards are approximate and partially dated; no new completion percentage is asserted.

## 3. Functional reference and differentiation
Sarungal public home and course index were inspected on 26 Dec; the existing 24 Dec research memo records additional observations. It advertises 260 course listings, 25 districts and nine years of historical data, and provides a guided input journey (stream, subjects/grades, district, Z-score), course search, historical tables, saved list, handbook guidance, language/theme controls, and its own estimates. These are the site's statements, not independently verified data. [Home](https://sarungal.website/) · [index](https://sarungal.website/cutoffs/).
| Student need | Reference capability | StackPick requirement |
|---|---|---|
| Know options quickly | Guided self-check | Explainable result groups, missing-evidence prompts and a browsable directory even without scores |
| Understand prior cutoffs | District/year history | Source-linked historical delta, comparable-cycle warnings, NQC/missing legend, accessible table alternative |
| Choose a course | Course pages and related courses | Verified fields, curriculum, duration, qualification, prerequisites, campus and career context; compare up to three |
| Stay organized | Saved list | Local-only shortlist and editable application checklist; print/export without grades |
| Trust the answer | Method and source disclosure | Evidence drawer per claim, version/date, independent review and correction channel |
| Learn in familiar language | Language controls | Reviewed English, Sinhala and Tamil; full keyboard/screen-reader support |
| Explore globally | Sri Lankan focus | Separate country adapters and qualification systems based on verified local authority sources |
Do not copy layouts, imagery (including the kite), text, code, compiled data, forecasts or design assets. No bulk ingestion from Sarungal. Use independently sourced data and original UI.

## 4. Users and end-to-end journeys
- First-time school leaver: choose country/cycle -> see admission pathways -> enter only necessary academic inputs -> read general requirements -> see verified matches or unsupported states -> compare -> shortlist -> official application.
- Undecided student: browse by interests, course, faculty, location and duration; compare outcomes and prerequisites; no pressure to choose based on rankings.
- Student missing Z-score or grades: choose browse-only or partial/self-check mode; explain missing inputs; never assume missing equals failure.
- Counselor/parent: use plain-language guide, evidence panel, print-friendly comparison and official links. Do not upload another person's results.
- Returning visitor: restore locally saved shortlist only if opted in; clear data in one action. No server-side profile, login or personalization required.

## 5. Information architecture (preserve existing URLs)
| Route | Job | Publish gate |
|---|---|---|
| /university | Country discovery, searchable published coverage, language | Source-backed hub; no empty country promises |
| /university/sri-lanka | Flagship home, start checker, browse, guide | Current public safe content |
| /university/sri-lanka#minimum-check | Basic minimums; new guided flow may progressively link | Preserve anchor and existing query context |
| /university/sri-lanka/check | Proposed full guided eligibility tool | Verified rule engine and correct unsupported states; noindex for personal results |
| /university/sri-lanka/courses | Search/filter list with meaningful summaries | Actual reviewed identity and scope |
| /university/sri-lanka/courses/[id] | Individual programme identity, official fields and evidence | Index only substantively unique, verified pages |
| /university/sri-lanka/universities | Institution directory and existing detail routes | Official institution URLs and profiles |
| /university/sri-lanka/cutoffs | Historical exploration by cycle/district/course | Maintain present block until cell review + rights satisfied |
| /university/sri-lanka/compare | Compare selected courses (support sharable public IDs only) | Missing values explicit; no personal input in URL |
| /university/sri-lanka/requirements | Subject guidance and rule explanation | Provisional guidance clearly distinguished |
| /university/sri-lanka/guide | Application milestones, terminology and primary links | Current cycle and source stamp |
| /university/sri-lanka/scholarships | Verified opportunities | Suppress empty/expired listings from index where appropriate |
| /university/sri-lanka/shortlist | Local shortlist and checklist | Noindex; no identity or scores in export |
| /university/methodology | Independent verification, limitations and corrections | Publish with evidence and correction process |
| /university/[country] | Country-specific hub | Adapter, data, verification, accessibility, localization and QA gates |
Keep /software and its nav/footer links. Legacy URL migration requires deliberate redirect mapping and regression tests; do not replace existing pages wholesale.

## 6. Original visual direction: “A clearer path”
Adapt StackPick's recognizable wordmark and navy neutral palette. Proposed education-specific semantic tokens: canvas #F7F8F5, surface #FFFFFF, ink #10262D, ocean #0D4C55, teal #067A70, accent #D6EAE3; semantic states use labeled icons/text and accessible contrasts. Test actual pairings rather than assuming palette conformance. Use local/system sans stack with Sinhala/Tamil fallbacks (font coverage and license verified); fluid type 16px base, comfortable 1.6 line height; hero 36–64px, no clipped text. 8px spacing rhythm; 16–24px card radii; responsive 12-column desktop, 4-column mobile; minimal shadows and motion.
- Home: restrained global header, country context bar, editorial hero “Find your next direction” + primary Start exploring CTA, authentic campus photography from permitted sources only, search/browse links, factual coverage panel with actual counts, simple guide links. One task-focused CTA and useful secondary actions. No fake statistics, empty badges or stock image implying a named campus.
- Wizard: compact progress stepper, one coherent section at a time, accessible form labels and help; previous/next, save progress opt-in, clear. Mobile CTA remains visible without covering content; preserve focus and answers.
- Results: separate sections for verified eligibility, requirements needing more information, not meeting a reviewed rule, and not yet supported. Each entry displays reasons, source, date, official link, and optional historical comparison (never a promise). Filters for interests, institutions, stream, duration and evidence coverage. Default sort by relevant matching evidence then title; disclose sort.
- Course detail: clear title/university, metadata grid, requirements, source-linked historical table/chart, study areas/career context, related programmes; compare/shortlist actions. No invented outcomes or salary promises.
- Compare: up to three programmes; aligned rows for qualifications, durations, conditions, locations, historical values for the same district/cycle only, and official links. Mobile stacked view with repeated row labels and no horizontal page overflow.
- Planner: editable checkbox tasks and manual deadlines with date/authority markers, local persistence and reset; expired dates visibly historical. No application submission.
- Accessible charts: readable axes and units, source/date, explicit gaps; legend text not just color; table equivalent.
- States: empty, loading, invalid, partial, blocked, unavailable, offline and restored; every state has a clear next action. Skeletons respect reduced motion. No misleading disabled buttons.

## 7. Functional and verification requirements
| ID | Requirement | Acceptance |
|---|---|---|
| U-01 | Country and intake context | Only supported cycles offered; explicit qualification system; no implicit Sri Lanka assumptions globally |
| U-02 | General eligibility | Existing verified minimum checker retained with reasons, source and lack of guarantee |
| U-03 | Programme-specific rules | Only independently reviewed, rights-cleared rules; OR branches, AND groups and distinct-subject allocation validated; exact mapped code/cycle |
| U-04 | Historical comparison | Correct selection basis, district/cycle, numeric precision, NQC/missing; independently signed-off values; user-score delta clearly historical |
| U-05 | Directory | Search, filter, paginate, accessible empty states, stable IDs and shareable public filters; no unsupported eligibility claims |
| U-06 | Programme profiles | Every factual field sourced; missing fields explicitly unknown; awards/pathways not conflated |
| U-07 | Compare | Up to three compatible listings, row-aligned comparable evidence, unknown values labeled |
| U-08 | Shortlist/planner | Local only, clear/reset, manual dates, safe print/export; no personal results in URLs or logs |
| U-09 | Scholarships | Official eligibility/amount/date/currency only if verified; expire gracefully, no invented awards |
| U-10 | Languages | English, Sinhala, Tamil reviewed for meaning and typography; fallback explicit; no fake translated pages |
| U-11 | Corrections | Source/date visible, simple correction link; never collect exam details; suspend disputed record pending review |
| U-12 | International | Country adapter and qualification schema, evidence provenance, local language and rules; publish only complete verified scope |
| U-13 | Performance/privacy | Budget, keyboard, screen-reader, no grades sent to services; existing software unaffected |
Forecast probabilities are a separate research-only future project; require defensible outcomes, lawful data, held-out temporal validation, calibration, uncertainty, limitations and independent review. Until then use descriptive historical comparisons; do not publish chance percentages or Safe/Reach labels.

## 8. Measures and non-goals
Targets (not achieved measurements): no known critical/high integrity, privacy, security or accessibility defects; 100% public admission-rule and cutoff records have source, reviewer, rights basis and exact cycle; all published translations reviewed; 5 representative student tasks completed without assistance in moderated usability testing, target 90% completion over a consented test sample; no personal data in logs. Measure site availability and consent-respecting aggregate usage only, never track student scores. No paid integrations, unauthorized publication, admissions guarantee, fake reviews, automated bulk content, user profiling, raw results upload or actual admission decisions.

See [data and architecture](100-10-data-architecture.md) and [delivery roadmap](100-10-implementation-roadmap.md).
