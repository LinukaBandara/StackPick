# StackPick University — final engineering handoff
Date: 2026-12-26. Feature branch only. Do not merge or deploy without explicit approval.

## Scope of this finishing batch
The basic minimum checker now offers English, Sinhala and Tamil prompts, controls, source labels and all seven outcomes, driven by the same typed result IDs and rule engine. Language can be chosen in the checker or from the existing language guide; the link uses only a language preference, never academic answers. Answers and current step survive language switching but are not persisted. Unreviewed translation previews explicitly request independent language review. The remaining tools and course metadata retain their original English text.

Added CI production HTTP smoke execution after build, localized checker assertions and translated browser flow. Public cutoff and automatic course-rule publication gates remain unchanged.

## What requires an authorized human decision
| Gate | Current status | Owner action / required artifact |
|---|---|---|
| Cutoff reuse | Pending | Obtain written UGC clarification or documented legal basis; record in source-rights register. Existing draft: ../university-ugc-permission-request.md. No request was sent. |
| Cutoff accuracy | Automated parity only | Assign independent reviewer(s) to review every source cell; retain completed worksheet with PDF references, reviewer identifiers, dates and discrepancy resolutions. |
| Course eligibility | 0 released rules | Review 260-row worklist; confirm cycle, Uni-Code, exact prerequisites and publication basis; rule engine can run only approved rules. |
| Language | Translations drafted/implemented | Native Sinhala and Tamil reviewer checks all seven outcomes, questions and labels against official terminology and English meaning. Other tools require separate localization. |
| International | Five official resource guides | Approved country datasets and independent qualification-rule review before local calculators/directories. |
| Accessibility | Automated tests, keyboard and reflow smoke | Independent screen reader, actual mobile devices and cross-browser acceptance; verify local-language glyph rendering and reading. |
| Release | Awaiting explicit owner approval | Review exact commit, scope limitations and rollback plan. No production action authorized. |

## Reviewer workflow
1. Read [cutoff review workflow](sri-lanka-cutoff-review-workflow.md) and [rights register](sri-lanka-source-rights-register.md).
2. Run `npm run generate:university-review` once to make the internal worksheet. It refuses to overwrite an existing file. Do not commit personal reviewer details into a publicly readable repo; use a controlled review workspace.
3. Compare each independent official source cell, record actual observed value or NQC, PDF page, review status and reviewer/date. Resolve mismatches; do not mark all rows verified mechanically.
4. Run `node scripts/validate-university-cutoff-review.mjs path/to/worksheet.csv --require-complete`. A passing validator only checks structure and agreement; it is not permission or proof of human review.
5. Review programme worklist and verified rule registry using `npm run validate:university-course-rule-review-worklist`. The empty registry is deliberate.
6. Native reviewers check the source-linked checker copy in `lib/university/sri-lanka/checker-language.ts`; use all seven outcomes, 320px reflow, keyboard navigation and screen reader language switching. File factual corrections with the relevant official source.
7. After independent evidence is available, update the relevant registry via a separate reviewed commit. Re-run all fixture, link, browser, build, HTTP and privacy tests before considering release.

## Rollback and deployment
- No new infrastructure or paid services. Existing software routes and Vercel branch exclusion are retained.
- Main branch and production remain untouched until explicit approval; don't enable preview deployments accidentally.
- Revert only the reviewed feature commits if any release issue occurs; retain evidence, disable disputed records immediately, and don't alter main until owner explicitly approves.
- Once permitted, review existing hosting terms and production integrations, use synthetic acceptance data and verify canonical URLs, noindex pages, sitemap, correct source links and absence of grade/score request leakage. No search-rank promises.

## Final batch verification
- TypeScript, lint (two previous software image warnings), 174-file link check, all eligibility/metadata/worklist/workspace/expansion tests passed. All seven result IDs have Sinhala and Tamil copy; language switch does not alter the underlying result.
- Production build: 440 routes. HTTP checks: 26/26, plus localized SSR language and fallback checks, 186 unique sitemap URLs; unreleased cutoff and unknown-country routes remain 404.
- Chromium: existing wizard and workspace, calculator keyboard operation, synthetic request-leak check, country navigation, Sinhala result switched to matching Tamil result, reset, 320px reflow. No page errors; zero axe violations on sampled sections including translated checker. Manual screen reader/native reviewer/physical-device checks remain outstanding.
- Cutoff worksheet generation and reconciliation tested: 6,500 pending rows, 0 verified, 0 structural errors. Strict release validation returned exit 1, correctly rejecting an incomplete review. Generated blank worksheet removed; the reproducible generator remains in repo.
- No dependency change in this finishing batch; previous full audit reported zero known advisories. No new runtime packages.
