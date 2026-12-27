# 2017/2018 scanned source staging and complete private review packets
Date: 2026-12-26. The public University application remains unchanged by this internal tooling batch. No release or deployment authorization.

## Executed source audit
The official 2018/2019 UGC handbook (section 9, PDF pages 227–235) contains the 2017/2018 cutoff tables. Its full PDF SHA-256 remains `cdd6b9b2e580cae29c632b274575ee75c860b7283f3dd1479130866af8564e40`.

Rendered all nine pages at 110 DPI for grid coordinates and 220 DPI for optional preliminary OCR. The geometry algorithm identified 25 candidate row positions per page and the following candidate column counts. Column identity, row labels, footnotes, selection scope and data values are still subject to direct independent review.

| PDF page | Candidate columns | Candidate positions | Two-mode OCR agreement |
|---:|---:|---:|---:|
| 227 | 24 | 600 | 276 |
| 228 | 24 | 600 | 282 |
| 229 | 25 | 625 | 136 |
| 230 | 24 | 600 | 337 |
| 231 | 24 | 600 | 362 |
| 232 | 24 | 600 | 379 |
| 233 | 24 | 600 | 389 |
| 234 | 24 | 600 | 372 |
| 235 | 26 | 650 | 217 |
| Total | 219 | 5,475 | 2,750 |

The 2,750 matching OCR candidates were obtained using Tesseract page segmentation modes 6 and 11 with confidence and bounding-box checks. They are not independent human transcriptions, and OCR agreement is not a guarantee of accuracy. The remaining 2,725 candidates are blank, not estimated or filled with zero. No numeric scan values were committed.

All ten source cycles now have private review positions: 2,433 candidate columns, 60,825 candidate cells (55,350 from text PDFs and 5,475 scan positions). This covers the located editions only; earlier new-syllabus-only documents are not full syllabus coverage. All review worksheets start with zero approved cells. Text and scan validators flag zero structural errors on their generated blank worklists and reject strict completion.

## Reproduce
Install Python 3, Poppler (`pdftoppm`), Pillow, NumPy and, optionally, Tesseract. Retrieve the linked official handbook. Keep PDF images, source data, OCR candidates and reviewer identities outside the repository.

```sh
python scripts/stage-ugc-scanned-history.py --pdf /private/handbook-2018-2019.pdf --output-dir /private/new-scan-review --ocr
python scripts/validate-ugc-scan-review.py --review-dir /private/new-scan-review --require-complete
```

The scan validator checks exact inventory, district uniqueness on each page, verified column/row mappings, numeric or NQC transcription in two separate entries, distinct reviewer identities and matching observed values. It never treats OCR output as a signed-off result and never authorizes publication.

## Distribute independent work in PDF-page packets
Use the existing private text worklist generator and the scan generator above. Split the appropriate source worklist:

```sh
python scripts/batch-ugc-review.py split --kind text --source /private/text-review --packets /private/text-packets
python scripts/batch-ugc-review.py split --kind scan --source /private/scan-review --packets /private/scan-packets
```

This produced 83 text-page packets and nine scan-page packets (92 total). Assign pages to reviewers. Preserve immutable columns and candidate fields and fill only review columns after observing the official source. Independently transcribe scan cells twice. Do not approve mechanically or use another reviewer's values. A documented discrepancy must be investigated before completing review.

Reassemble into a new directory; partial packets are rejected if rows are missing/duplicated/relocated, schema changes or source candidate edits occur.

```sh
python scripts/batch-ugc-review.py merge --kind text --source /private/text-review --packets /private/text-packets --output /private/text-reviewed
python scripts/batch-ugc-review.py merge --kind scan --source /private/scan-review --packets /private/scan-packets --output /private/scan-reviewed
python scripts/university-review-status.py --staged-dir /private/staged --text-review-dir /private/text-reviewed --scan-review-dir /private/scan-reviewed
```

This aggregate report always retains the external publication, human verification, translation/accessibility, and owner approval gates. Even successful structural validation cannot demonstrate that an actual independent person checked a source.

## Testing
Synthetic scan geometry, review agreement/disagreement (including identical reviewers with casing/whitespace changes), packet split/merge and tamper detection tests execute without real data in CI. The actual nine text PDFs and scanned handbook were processed privately; no raw source documents or worksheet values are added to git.

## Release decision
The unresolved task is independent evidence approval, not merely code. The bulk cutoff explorer remains unavailable and no automated recommendation or verified eligibility claim is published. The owner should assign qualified independent reviewers and document the intended publication rights basis before unlocking any gated functionality. Production merge and deployment require separate explicit approval.
