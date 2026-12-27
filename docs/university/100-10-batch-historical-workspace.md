# StackPick University — historical workspace and evidence directory batch
Feature branch only; no merge or deployment authorized.

## Product coverage
- Official source archive at `/university/sri-lanka/sources`: links for all ten academic cycles 2016/2017–2025/2026. Earlier two new-syllabus-only editions are not claimed to be complete historical coverage.
- Found the previously missing 2017/2018 historical table in the 2018/2019 UGC handbook, section 9, scanned PDF pages 227–235. First and last table header confirmed visually. No scan-derived numeric data is accepted for release.
- Source-linked manual multi-year workspace at `/university/sri-lanka/history`: two to five distinct cycles, exact decimal arithmetic, NQC treated as nonnumeric, per-observation and comparability confirmation, no forecasts. Inputs stay in live browser state; reset/refresh clears them. Exclude this personal tool from indexing and sitemap.
- Course directory evidence filter distinguishes 42 reviewed field records, one partial field record and unsourced identity listings. Search includes available qualification/faculty text; cards expose sourced qualification/duration and direct programme links where available. Neither metadata nor flags imply course eligibility.
- Navigation and methodology route to the source archive. Source archive has a canonical URL and sitemap entry; existing software pages remain untouched.
- Coordinate audit compares each staged district row's token sequence against positioned PDF words, including row/column geometric spread. It never assigns course identity; source hashes are validated. An invalid XML control character encountered in one historical edition is replaced with a visible replacement marker, and the count is reported; numeric disagreement is flagged rather than silently repaired.

## Source and product release status
| Area | Status |
|---|---|
| Course identity directory | 260 provisional course–institution pairs |
| Official programme field evidence | 43 records (42 reviewed, 1 partial) |
| General eligibility checker | English/Sinhala/Tamil implementation; native review pending |
| Course-specific rules | 0 independently approved; blocked |
| Source discovery | 10 cycles linked; some syllabus editions may be missing |
| Historical text staging | 55,350 candidate entries across nine text PDFs, 83 structurally complete table pages |
| 2017/2018 | Official scanned source located; numerical review pending |
| International | Five country guides; ten example institutions with official links |
| Bulk cutoff publication | Blocked pending independent human verification and documented rights basis |
| Production | Owner approval required; no merge or deployment |

## Next release-critical work
1. Establish a controlled review worksheet for geometric candidate columns and scan transcription. Cross-check programme identity, Uni-Code, official source footnotes, exact district and syllabus coverage.
2. Resolve individual discrepancies and obtain independent reviewer evidence; do not approve by automation alone.
3. Expand field-level evidence using official university pages and verify course-specific rules in the cycle's UGC handbook.
4. Extend language review to the new source archive and workspace, conduct screen-reader and physical-device testing.
5. Retain publication and approval gates; no claim that an admission chance can be forecast from historical values.

## Executed geometry audit
Against the nine previously downloaded text PDFs and their private staged candidates, all 55,350 tokens reconciled to positioned district-row words. All 83 table-shaped pages met the 8-point center-spread rule. The two non-table-shaped pages in 2023/2024 remain separately flagged; one invalid control character in the 2019/2020 PDF bounding-box export was replaced with a visible marker. Three synthetic geometry tests passed (agreement, mismatch, column spread). This result does not verify course/code mapping, footnotes, syllabus coverage, accuracy of the original publication, or right to republish. No independently signed-off numerical entries were produced.

Re-run with `python scripts/test-ugc-geometry.py` and `python scripts/audit-ugc-history-geometry.py --pdf-dir /private/ugc-pdfs --staged-dir /private/staged --report /private/new-report.json`.
