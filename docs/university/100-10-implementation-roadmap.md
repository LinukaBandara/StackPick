# StackPick University — Implementation roadmap and release rubric
**Status:** Feature-branch implementation in progress; see [current engineering release candidate and remaining release gates](100-10-release-candidate-final.md). No merge or deployment without explicit owner approval. This plan supplements rather than replaces [existing progress](phase-progress.md) and [product spec](100-10-product-spec.md).

## 1. Delivery sequence (dependency gated, not a deadline promise)
| Stage | Work packages | Exit gate |
|---|---|---|
| 0 — Baseline | Freeze main SHA, capture routing/style screenshots and link/CWV baseline, inventory data/CI/hosting, document acceptance targets, owner review | Approved spec; baseline evidence; no production modifications |
| 1 — Experience foundation | University scoped tokens/layout/nav, original hero and directory, accessible component/state library, mobile usability; preserve minimum checker & URLs | Screenshot review at mobile/tablet/desktop, keyboard/contrast pass, software route regression pass |
| 2 — Evidence operations (parallel with design after approval) | Reconcile identities and Uni-Codes, review 6,500 cutoff cells, documented rights, review all fields, add source/edition manifests and test review tooling | Independent reviewer sign-off, rights basis, reproducible validated dataset; otherwise hold related UI |
| 3 — Guided finder | Pure adapter, basic checker integration, verified course rules including alternative semantics, structured results/explanations and browse-only fallback | Synthetic and reviewed golden cases; unsupported never masquerades as failure; no personal network traffic; owner review |
| 4 — Z-score explorer | Publish gated source-linked historical records, district/cycle filters, accessible trends/compare, NQC/gaps handling | Complete applicable data/rights gates, numeric test cases, source traceability on every result |
| 5 — Decision workspace | Verified richer profiles, compare up to three, local shortlist, application guide, scholarships if sourced, print friendly | Cross-device functional tests, privacy check, no invented opportunities; useful incomplete states |
| 6 — Localization & quality | Reviewed English/Sinhala/Tamil, mobile/AT review, SEO quality audit, content correction workflow, performance/security/dependency checks | WCAG 2.2 AA audit with human checks; accurate sitemap/hreflang; zero critical/high open defects; owner review |
| 7 — Country expansion | Select one country via data feasibility; build adapter, verified directory and scoped rules; country acceptance gates; repeat | Independent country-level evidence, rights, maintenance, localization and usability review; no placeholder countries |
| 8 — Release readiness | Run full tests, record artifact hashes, review hosting costs/terms, rollback plan; separate owner approval for merge and deployment | Explicit approval and verified exact artifact; post-deploy tests only after approved deployment |

Effort assumptions: small team, manual evidence review is the critical path; design prototype and engineering phases may be scoped to days/weeks after approval, production data review and rights may take longer or be denied. Do not publish restricted portions to meet a target date. Keep progress as counts and gates rather than inventing percentages.

## 2. Prioritized backlog
| ID | Priority | Implementation unit | Dependency | Verification |
|---|---|---|---|---|
| F01 | P0 | Route inventory, safe baseline & design tokens | none | screenshots, route manifest |
| F02 | P0 | University shell + original landing | F01 | responsive and regression |
| F03 | P0 | Evidence panel / states / filter components | F01 | keyboard, screen reader, source render |
| D01 | P0 | Rights register review & owner-approved request if needed | current rights register | documented clearance or blocked |
| D02 | P0 | Cutoff worksheet visual review | source + worklist | 6,500 independent cells, reconciliation |
| D03 | P0 | Identity/Uni-Code mapping and rule evidence | handbook & D01 | all applicable fields, independent review |
| D04 | P0 | Publish-only manifests and coverage tests | D01–D03 | no draft leak, version hashes |
| F04 | P0 | Basic checker wizard, browse path | F02–F03 | preserve existing outputs |
| F05 | P0 | Programme rule adapter and result explanations | D03–D04, F04 | golden/negative cases and no admissions decision |
| F06 | P0 gated | Historical explorer & chart/table | D01–D02, D04 | exact score/NQC/cycle/selection match |
| F07 | P1 | Verified programme and institution profile fields | F03, evidence batches | field-level source checks |
| F08 | P1 | Compare & shortlist + safe local planner | F07 | mobile, print, reset, unknowns |
| F09 | P1 | Guide and verified scholarship publishing | evidence | cycle/expiry verification |
| Q01 | P0 | Technical SEO/privacy/performance review | F01 onward | sitemap, canonical, trace, audits |
| Q02 | P1 | Sinhala/Tamil localization and QA | stabilized UI | native speaker review |
| G01 | P1 | One-country evidence feasibility and adapter pilot | SL baseline accepted | local system/rights/cycle gate |
| G02 | P2 | Repeat approved country adapters | G01 | separate readiness evidence |
| R01 | P0 | Accessibility, security, regression, acceptance | all applicable | signed test report |
| R02 | P0 | Owner-controlled merge/deploy/rollback | R01 | explicit approval |
P0 = essential, P1 = meaningful expansion, P2 = later. Forecast research excluded from release backlog until independently justified.

## 3. Comprehensive test matrix
Every test report records commit, command, environment, expected/actual, results, artifact or screenshot, date and unresolved limitations. No fake passes. Existing CI commands from package.json:
- npm ci; npm run lint; npm run build; npm run check:links; npm run check:university-data; npm run test:university-eligibility; npm run test:university-programme-fields; npm run test:university-course-rule-review; npm run validate:university-course-rule-review-worklist; production dependency audit (review dev advisories separately).
- Existing cutoff review generator/validator and --require-complete/reconcile required only for cutoff release; don't regenerate over reviewed work. Read script usage first; validate actual worksheets.
Proposed additions (not implemented):
| Test layer | Required cases |
|---|---|
| Data | IDs unique, valid country/cycle/district, source/ref/rights/reviewer completeness, extractor ≠ reviewer, exact decimal values, 25 districts per relevant pair, NQC distinct from missing/zero, corrections/duplicates/identity mapping, reviewed-only manifest, no draft bundle/index leak |
| Rule unit/property | OR branch success, AND failure, same-subject allocation when forbidden, insufficient/unknown facts, boundary grades, failed/unknown aptitude, exception, missing verified rule, wrong cycle, malformed input, other systems unsupported, deterministic explanations |
| Historical unit | equal/above/below, decimal boundaries, negative if valid input, nonnumeric rejected, NQC and missing, merit vs district, incomparable/renamed cycle, gaps, source and edition |
| E2E | no-result and partial paths, back/next/reset, browse without grade, filters/pagination, course details/direct URLs, comparison 1–3, shortlist persistence/clear, invalid/malformed URL, keyboard navigation, official links, verify blocked cutoff route pre-release |
| Privacy/security | inspect network under both consent settings; grades/results never appear in request, logs, URL, storage by default or export; sanitize external links, CSP/headers, dependency/license scans, no secrets or draft data in assets; abuse malformed inputs and excessive payload |
| Accessibility | axe or equivalent automated checks, keyboard-only and focus order, screen reader (NVDA/VoiceOver as available), 320px reflow and 200% zoom, contrast, reduced motion, chart alternatives, error announcements, touch targets, translated labels and glyphs |
| Visual | Chromium/Firefox/WebKit where available; 320/375/390/768/1024/1440 CSS px; long titles, Tamil/Sinhala, empty/partial/offline states, mobile safe areas; screenshots checked at full size; no clips or unexpected layout shifts |
| Performance | Target p75 field LCP ≤2.5s, INP ≤200ms, CLS ≤0.1; before sufficient field data use reproducible lab proxies, no field-pass claim. Set initial university-page JS ≤170 KiB compressed and hero ≤200 KiB where feasible; measure baseline and justify exceptions; lazy-load charts, use static content and optimized images |
| SEO/discovery | Render actual production build; canonical www HTTPS, 200 canonical pages, noindex personal/blocked/thin pages, no sitemap orphan/duplicate/redirect, correct hreflang reciprocity, titles/headings, truthful structured data, crawlable links, genuine evidence/content; no ranking promise |
| Regression | Record and compare existing /, /best, /software, /categories, /comparisons, /guides, legal and representative article pages, current headers/footer/nav/analytics consent; no unexpected URL/content/style/SEO change |
| Usability | Consent-based nonpersonal synthetic scenarios: first-time A/L, no Z-score, unknown course rule, compare two programmes, locate official source and application, keyboard and localized tasks; record completion and friction |
If browser binaries or test tools unavailable, mark deferred, not passing. No production deployment for testing without approval; use local builds/screenshots. Use synthetic examples throughout; avoid real student records.

## 4. Release scorecard
100-point rubric as a reporting aid, not a promise or substitute for hard gates.
| Area | Weight | Required evidence |
|---|---:|---|
| Data integrity & provenance | 25 | independently reviewed record count/total, rights, manifests, reconciliation |
| Student journey & premium design | 20 | task completion, visual evidence, complete empty/partial states |
| Functional reliability | 15 | pass/fail matrix, all rule edge cases and regressions |
| Accessibility & localization | 15 | manual + automated WCAG checks and native-language review |
| Privacy & security | 10 | network/storage inspection, dependency and threat review |
| Performance | 8 | measured lab runs and field metrics when available |
| Technical discoverability | 7 | route/sitemap/canonical/metadata verification |
Unmeasured is not 100%; award points only against evidence. Any critical/high unresolved data, rights, security, privacy or accessibility issue blocks release regardless of total. Report country coverage separately (actual public scope) and distinguish code implementation from data release and deployment.

## 5. Change control and operational runbook
- Work on isolated feature branches; keep main intact. This specification branch includes a branch-specific Vercel auto-deployment exclusion to avoid automatic preview creation. Do not remove or merge that safeguard accidentally; explicitly review it before any approved merge. No Vercel dashboard settings change.
- Each implementation batch: design/requirements -> small commits -> local checks -> evidence -> owner review. No automatic merge, deployment or paid services. Coordinate with existing branches; no rewriting history or merging unrelated PRs.
- Confirm existing hosting terms/quotas, secure production configuration, rollback target and no paid upgrades before release. Release only explicit approved scope. On issue: hide disputed records or revert to last verified manifest; record change without deleting audit trail.
- When owner authorizes actual deployment, check live canonical URLs, source links, sitemap and privacy network traces; smoke-test software and education; monitor errors/coverage with consent-respecting aggregate metrics. Review source revisions per intake, scholarship closing dates regularly, and corrections as reported. Search Console can validate discoverability after authorized launch; no guaranteed rankings.
- Next decision: approve Stage 0–1 UX scope and design direction, assign independent reviewer, resolve rights. No need to wait on data rights for safe design prototypes; never show synthetic data as real.

## Sources and further reading
- [Sarungal functional reference](https://sarungal.website/) and [course index](https://sarungal.website/cutoffs/), observed 26 Dec 2026; not reused as data or design.
- [Project evidence memo](../sarungal-research-reference.md), [existing phase status](phase-progress.md), [rights register](sri-lanka-source-rights-register.md).
- [UGC](https://www.ugc.ac.lk/) and [handbook](https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf).
- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Web Vitals](https://web.dev/articles/vitals), [Google Search Central people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), [international site guidance](https://developers.google.com/search/docs/specialty/international).
- [Vercel Git configuration](https://vercel.com/docs/project-configuration/git-configuration) explains branch-specific deployment exclusion.

## Scope decision — 2026-12-26
Owner confirmed older datasets are not needed. The launch scope is now the existing 2025/2026 source-linked cutoff explorer, current-cycle course discovery, minimum checker, shortlist, international guides and supporting technical QA. Historical bulk data integration and predictive models based on older cycles are explicitly deferred and are no longer launch acceptance requirements. Existing archive/reference routes and private research code are retained without prioritizing them in the Sri Lanka student journey. The current-cycle preview's default-off publication guard and source basis, owner approval, and deployment guard remain unchanged. No claim that 2025/2026 is the latest publication beyond the currently supported edition.
