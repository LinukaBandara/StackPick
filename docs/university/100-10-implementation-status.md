# StackPick University — implementation review

Review date: 2026-12-26. This is a working feature-branch release candidate, not an approved public release.

## Delivered
- Original teal/ivory university experience, responsive Sri Lanka landing, navigation and methodology.
- Guided general minimum-eligibility checker with previous-attempt handling; not a programme-specific eligibility decision or admission prediction.
- Searchable existing course directory, course profiles, device-local shortlist (up to 30 public course IDs), three-course comparison, application checklist and print. Missing fields are explicitly identified.
- Existing software routes and shared site layout retained. No new runtime dependencies, accounts, databases, payment services or tracking integrations.
- Thin course profiles and the empty scholarship page excluded from indexation; sitemap retains existing software pages and sourced education profiles.
- Regression tests cover the workspace and HTTP routes; workspace tests included in CI.

## Verification (local)
- Clean dependency installation, TypeScript check, lint (two pre-existing warnings in software components), link checker and existing education validation scripts passed.
- Production build succeeded (432 routes reported); HTTP probe checked 18 routes, blocked cutoff route and 180 unique sitemap URLs.
- Dataset parity: 260 rows, 25 districts, 6,500 cells. Programme metadata: 43 sourced records; 42 verified field records and one partial record. These are validation results, not publication permission.
- Chromium smoke: guided eligibility and reset, search/save, reload persistence, comparison, checklist and clearing; no page errors or horizontal overflow on tested 390px views.
- Automated axe scan of the university content on desktop workspace and mobile landing found no violations under WCAG 2.0/2.1 A/AA tags. This is not a complete accessibility certification.

### Reproduction
Run the commands in package.json for data and workspace validation, then build and start Next.js locally on port 3010 (`npm run start -- -H 127.0.0.1 -p 3010`). Run `node scripts/test-university-http.mjs` against the running server (see script for URL). Browser test is deliberately optional and isolated from application dependencies:
```sh
npm install --prefix /tmp/stackpick-test-tools --no-save playwright-core @axe-core/playwright @sparticuz/chromium
cp scripts/test-university-browser.mjs /tmp/stackpick-test-tools/smoke.mjs
STACKPICK_TEST_URL=http://127.0.0.1:3010 node /tmp/stackpick-test-tools/smoke.mjs
```
Run the browser test against a local server only; it writes local screenshots to /tmp.

## Release gates remaining
- **Dependency security:** the initial build exposed known vulnerabilities in the existing Next.js 16.4.2 dependency. Upgraded to 16.5.3 and `npm audit --omit=dev` reports zero known production dependency vulnerabilities. This is a point-in-time package audit, not a complete penetration test. Full audit including development tooling still reports eight moderate and one critical advisory (cross-spawn); resolve and retest before production approval. The build and HTTP/browser suite passed again on 16.5.3.
- **Cutoffs:** keep unpublished until reuse rights and independent human verification are documented. Internal extraction parity does not grant reuse rights.
- **Programme eligibility:** zero verified rules available; do not publish outcome claims or invented probability estimates. Continue official source review, record cycles/districts, and add independent approval.
- **Coverage:** expand sourced programme metadata, scholarships, country-specific admissions adapters, and Sinhala/Tamil localization with native-language review. No placeholder country data or unsupported claims.
- **Quality:** manual keyboard/screen-reader testing, actual device coverage, broader cross-browser and privacy review of shared site integrations, production performance and search-index verification after approved release. Search rankings are not guaranteed.
- **Operations:** owner review, source refresh ownership, rights clearance, security review, and explicit approval before merge/deployment. The existing branch-specific Vercel deployment exclusion remains in place. No hosting or billing changes were made.

The product specification, architecture and roadmap remain the source of truth for future phases.
