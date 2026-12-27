# Historical UGC source staging

Nine official documents were retrieved for the source registry. This is a local candidate extraction, not a verified dataset or authorization to publish. The 2017/2018 detailed table remains unlocated. The 2019/2020 and 2020/2021 sources cover new syllabus only.

| Cycle | PDF pages | Candidate tokens | Complete row shape | SHA-256 |
|---|---:|---:|---:|---|
| 2025/2026 | 10 | 6500 | 10 | `e1914bfbd287774c7879b7758eff9349c7a4ea40df4ca2ae9db92ac605e88ba0` |
| 2024/2025 | 10 | 6650 | 10 | `eee1dabff31ea41e619d60e372f9bd4032d79c86364babb00141ac63083bbcac` |
| 2023/2024 | 12 | 6550 | 10 | `7d03c7e3e46e48fa34e8ad305a99e51c69b022dfb1844e841aadda706e466224` |
| 2022/2023 | 10 | 6525 | 10 | `0fc95619d1a08f476ff29e3e77f811743dc156dc18519df6511d2ba182a35e7c` |
| 2021/2022 | 8 | 6375 | 8 | `b5effd59cc98b28af193dda194ddef600e56dff42c211ec1e1a996a3ff567b12` |
| 2020/2021 | 10 | 6175 | 10 | `a4bba62610ef823e25d8dc4a6c964d1467a3fb948da7087604565e53b45e7d97` |
| 2019/2020 | 9 | 5700 | 9 | `9c369838ca210bedb6ded03d9d2bc0cbd45c1df9488e55b5871ca33044e933ab` |
| 2018/2019 | 8 | 5550 | 8 | `c0f4f4f254e82d41ed9f840c4e9bb7f1d7d3c7e35e5e3a2c775e9248d1b90e15` |
| 2017/2018 | — | — | — | Source missing |
| 2016/2017 | 8 | 5325 | 8 | `d6a4de12e0e3e5b2f21b5291a66857d1195c49403bae31fdd12c2fc9dae7ea81` |

Total: 85 PDF pages, 83 complete row-shape pages, 55,350 candidate tokens (numeric or NQC), zero independently signed-off records. Two pages in the 2023/2024 PDF have no recognized district rows; inspect them visually before assuming they contain no table. A complete shape does not establish correct positioning or completeness.

## Reproduce privately

Install Python 3 and Poppler (pdftotext). Retrieve the documents linked in historical-sources.json into an external private directory, naming each YYYY-YYYY.pdf. Run:

```sh
python scripts/test-ugc-history.py
python scripts/stage-ugc-history.py --pdf-dir /private/ugc-pdfs --output-dir /private/new-review-directory
```

The script refuses repository-local output and existing output directories, preserves source PDF hash/page/district/token ordinal, does not infer course identity or turn NQC into zero, and flags malformed or unequal rows. Token ordinal is NOT a verified table column. Do not commit the PDFs or numeric review exports.

## Release gate

- Visually confirm each page, exact course/institution codes, district alignment, intake scope and footnotes; keep distinct syllabus editions separate.
- Resolve the missing 2017/2018 table or mark unavailable; do not interpolate.
- Record independent reviewer sign-off and applicable publication rights before publishing any new bulk tables.
- Use the source selector for direct PDF navigation and manual arithmetic only; no predictions or automatic recommendations.

## Follow-up — source located

The 2017/2018 gap in the original staging report is now resolved at source level: the official [2018/2019 UGC handbook, section 9](https://www.ugc.ac.lk/downloads/admissions/Handbook_2018_19/ENGLISH%20HANDBOOK.pdf#page=227), PDF pages 227–235, contains scanned 2017/2018 cutoff tables. First and last page headings were visually confirmed; no numerical OCR results were accepted. Full handbook SHA-256: `cdd6b9b2e580cae29c632b274575ee75c860b7283f3dd1479130866af8564e40`. Registry marks the source scanned; the text staging script skips it. Numeric counts above remain for the nine text PDFs. Ten cycles now have source links, not necessarily every syllabus edition.
