# International source coverage — follow-up review
Date: 2026-12-26. Feature branch only.

## Coverage delivered
Each country guide now has two separate paths: programme/institution discovery through official resources, and recognition/accreditation research through the relevant authority. Ten manually source-linked university examples (two per country) provide a searchable starting point. Institution pages are checked as sources, not as proof of individual admission, current accreditation, or available places. This is intentionally not an exhaustive local database and uses no copied handbook text, rankings, tuition or admissions estimates.
- UK: GOV.UK degree recognition; UCAS; official Edinburgh and Manchester Sri Lanka admissions resources. Edinburgh's page describes multiple qualification pathways; no blanket eligibility inference.
- Australia: Study Australia and TEQSA; Melbourne and Monash international undergraduate pages.
- Canada: EduCanada and CICIC; UBC and Waterloo undergraduate admissions pages.
- US: NCES College Navigator and Department of Education DAPIP; ASU and Illinois international undergraduate pages.
- Germany: HRK Higher Education Compass; TUM qualification and Heidelberg first-semester enrolment pages.

Exact URLs are recorded in `lib/university/international-institutions.ts`, with source date and context. External authority links offer broader discovery without copying their databases; live availability and current records remain under that authority's control. The directory does not claim registration status for the listed examples. Search is client-local and only filters the two curated entries.

## Future full local database
US College Scorecard is listed in the Federal data catalog with downloadable institution-level data: https://catalog.data.gov/dataset/college-scorecard. This is a candidate for a separately reviewed import, with explicit release/version, data dictionary and reuse terms checked before installation. Do not interpret institution-level statistics as individual admission probabilities.
For other countries, first obtain clear reuse terms or a licensed dataset for the intended fields, maintain the local snapshot with correct provider IDs, provenance, and update dates, and independently verify qualification rules. No full local import or matching algorithm has been published.

## Sri Lanka and release blockers
The existing UGC rights register and independent review requirements remain in force. Source links, automated reconciliation and functional QA do not constitute independent human sign-off. Existing full cutoff route is blocked. No UGC correspondence sent or clearance asserted. Independent native-language review, manual screen-reader/real-device testing, full translations and country-level dataset/rule review still need evidence. No production deployment authorized.

A fresh isolated worktree was used to preserve earlier local changes. No existing software content or production services modified.

## Local regression evidence
- Fresh locked dependency installation; no lockfile/runtime dependency changes. Lint 0 errors, two existing unrelated software image warnings. 175-file link check passed; workspace and international registry tests passed.
- Original production build: 440 routes. HTTP 26/26, 186 sitemap URLs; withheld cutoff route stays 404. Data parity and 260-row course-rule worklist validated; verified/published rules remain zero.
- Chromium browser suite: directory search, empty state, clear, existing eligibility/score/shortlist/localization workflows. All five country guides at 320px showed no horizontal overflow and zero targeted WCAG 2.0/2.1 A/AA axe violations in the university section. No page errors. Germany desktop/mobile screenshot inspected; removed a decorative unsupported arrow from the hero CTA.
- These checks are simulated browser tests, not independent assistive technology or physical-device sign-off.
