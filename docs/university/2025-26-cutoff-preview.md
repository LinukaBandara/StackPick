# 2025/2026 cutoff explorer — source-linked review preview
Date: 2026-12-26. Owner requested a practical verification approach similar to the reference project's functionality. StackPick's optional two-human-review gate is no longer required to use the explicitly enabled review preview. This is not a claim of manual review or third-party publication clearance. No merge, deployment or production activation authorized.

## Evidence
- Use only the existing attributed Hirantha Sandaruwan CC BY 4.0 transcription already in StackPick, based on the official UGC 2025/2026 PDF. No Sarungal values, forecasts, code, wording or visuals copied.
- The [transcription repository](https://github.com/HiranthaSandaruwan/sri-lanka-university-cutoff-marks) states CC BY 4.0 and provides its attribution link. The [official UGC PDF](https://www.ugc.ac.lk/downloads/admissions/cutoff_2026/COP_2025_2026-ENGLISH_Final.pdf) remains authoritative. An earlier audit found all 6,500 cells matched another transcription and corrected four aptitude flags.
- This batch directly reconciled all 260 source column sequences and 6,500 district score/NQC cells against the private positioned official PDF extraction: zero mismatches. Source hash and page per column are pinned in the metadata-only page map. This is automatic corroboration, not an independent visual sign-off; exact source header/selection basis should still be checked.
- Upstream attribution is visible next to the explorer. CC BY attribution does not settle whether any underlying third-party materials have additional rights. No rights clearance is represented for other historical years or handbook-derived rules.

## Feature
- Original StackPick university UI: search, 25 districts, institution filter, numeric/NQC/arithmetic-only comparison filters, sorting, pagination and existing course shortlist integration. Explicit missing/NQC distinction, source page links, four-decimal arithmetic, browser-only score input, limitations on each output. No ranking by admission chance, invented probability or forecast.
- Nine other admission cycles remain source-linked and manually comparable; raw historical staging is not exposed. Later expansion should use independently corroborated identities and appropriate source basis rather than copying a competitor dataset.
- Route is disabled by default in a production build/server. The developer preview is opt-in and excluded from sitemap/search indexing. No production enablement, domain change or hosting costs.

## Local review
```sh
npm run dev
# Open http://localhost:3000/university/sri-lanka/cutoffs
```
Or review a production build locally; set the explicit variable at build/start to also show the navigation item:
```sh
STACKPICK_CUTOFF_PREVIEW=1 npm run build
STACKPICK_CUTOFF_PREVIEW=1 npm run start -- -H 127.0.0.1 -p 3010
STACKPICK_TEST_CUTOFF_PREVIEW=1 node scripts/test-university-http.mjs
```
Without the flag the production route returns 404. The flag is a developer review switch, not publication or owner release approval; do not set it on the live service without a separate decision. Build-time navigation reflects build-time configuration. Explicit production review build can still be tested against a default server with the route blocked.
 
## Reproduce source audit
```sh
python scripts/audit-cutoff-preview.py --staged /private/ugc-stage/2025-2026.jsonl
```
Keep the staged data outside git. The audit checks source hash, column inventory, district coverage and exact value/NQC parity. It does not verify rights or all programme headers. The current public site's existing software routes remain unchanged.

## Remaining
Obtain owner approval of the exact preview and document the publication basis before enabling the live site. More years, course prerequisites and calibrated forecasts need separate evidence. The private review tooling remains available for corrections and stronger data review.

## Result-first revision (owner requested no raw cutoff table)
The preview now accepts district, Z-score and optional course/institution search via a bounded same-origin JSON POST to /api/university/cutoff-match. It returns the count of numeric cutoff records met divided by all numeric records in that search and district; NQC/missing records are explicitly excluded. Up to twelve alphabetical matched identities are returned without exact cutoff values, differences or the underlying district table. No admission probability or verified programme eligibility is claimed. A/L general minimums remain a separate checker because specific rules are not verified. The original dataset remains in the repository as previously imported; hiding the web table does not make any existing repository data private. Repeated adaptive queries may infer thresholds; no confidentiality guarantee. App code does not persist or log the request body or transmit it to analytics; hosting logs and production abuse controls must be reviewed before public activation. The result endpoint and page are default-off and noindex. No deployment, release switch, or publication approval implied.

## Final student flow and API hardening — 2026-12-27
Integrated optional local A/L grades, approved-subject/one-sitting confirmation, attempt count, Common General Paper and previous qualifying result into the predictor page. These fields never enter the match API payload, browser storage, or analytics code; the result is a self-reported general minimums check, not eligibility certification. The match result stays first when available, reports the denominator and below-cutoff count separately, and moves keyboard focus to the result heading. API requires exact JSON media type, rejects explicit cross-origin browser requests, caps declared and actual payload size, rejects extra fields, does not send cookies from the client, and has a client timeout. CI now checks both default-off and explicit preview operation. No distributed rate limiter or hosting log policy has been configured; verify those in the actual hosting environment before public activation. Raw data remains in the existing public repo history. Production release still requires owner approval and a documented publication basis.
