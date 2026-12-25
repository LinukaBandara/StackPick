import fs from "node:fs";
import path from "node:path";

/**
 * Validate a Sri Lanka cutoff cell-review worksheet.
 *
 * Usage:
 *   node scripts/validate-university-cutoff-review.mjs [csvPath] [--require-complete] [--reconcile]
 *
 * - csvPath defaults to data/university/sri-lanka/review/ugc-cutoffs-2025-2026-cell-review.csv
 * - --require-complete fails if any row is not verified
 * - --reconcile (default on) checks every review_key + imported_value against the source JSON
 *
 * This script checks worksheet structure and internal consistency only.
 * It cannot confirm that a PDF value is correct, that a reviewer is independent,
 * or that publication rights exist.
 */

const root = process.cwd();
const args = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const flags = new Set(process.argv.slice(2).filter((a) => a.startsWith("--")));
const requireComplete = flags.has("--require-complete");
const reconcile = !flags.has("--no-reconcile");

const file =
  args[0] ||
  path.join(root, "data/university/sri-lanka/review/ugc-cutoffs-2025-2026-cell-review.csv");
const sourcePath = path.join(root, "data/university/sri-lanka/ugc-cutoffs-2025-2026.json");

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') {
        quoted = false;
      } else {
        cell += c;
      }
    } else if (c === '"') {
      quoted = true;
    } else if (c === ",") {
      row.push(cell);
      cell = "";
    } else if (c === "\n") {
      row.push(cell.replace(/\r$/, ""));
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += c;
    }
  }
  if (quoted) throw new Error("Unclosed CSV quote");
  if (cell || row.length) {
    row.push(cell.replace(/\r$/, ""));
    rows.push(row);
  }
  // Drop trailing empty row produced by final newline
  if (rows.length && rows[rows.length - 1].every((c) => c === "")) rows.pop();
  return rows;
}

function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const t = Date.parse(value + "T00:00:00.000Z");
  if (!Number.isFinite(t)) return false;
  const d = new Date(t);
  const [y, m, day] = value.split("-").map(Number);
  return d.getUTCFullYear() === y && d.getUTCMonth() + 1 === m && d.getUTCDate() === day;
}

function normalizeImported(value) {
  const v = String(value).trim();
  if (v.toUpperCase() === "NQC") return "NQC";
  const n = Number(v);
  if (Number.isFinite(n)) return String(n);
  return v;
}

if (!fs.existsSync(file)) {
  console.error("Worksheet not found: " + file);
  process.exit(1);
}

const raw = fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "");
const [header, ...rows] = parseCsv(raw);

if (!header || header.length === 0) {
  console.error("Empty or unreadable CSV header");
  process.exit(1);
}

const required = [
  "review_key",
  "imported_value",
  "official_pdf_page",
  "official_pdf_value",
  "review_result",
  "reviewer",
  "reviewed_at",
];

const missingCols = required.filter((k) => !header.includes(k));
if (missingCols.length) {
  console.error("Missing required columns: " + missingCols.join(", "));
  process.exit(1);
}

const idx = Object.fromEntries(header.map((v, i) => [v, i]));
const keys = new Set();
const errors = [];
let verified = 0;

for (const [i, row] of rows.entries()) {
  const line = i + 2;
  const get = (k) => (row[idx[k]] ?? "").trim();

  if (row.length !== header.length) {
    errors.push(`Row ${line}: column count ${row.length} does not match header (${header.length})`);
    continue;
  }

  const key = get("review_key");
  if (!key) {
    errors.push(`Row ${line}: empty review_key`);
  } else if (keys.has(key)) {
    errors.push(`Row ${line}: duplicate review_key ${key}`);
  }
  keys.add(key);

  const result = get("review_result");
  if (result && result !== "verified" && result !== "discrepancy" && result !== "") {
    // Allow blank (pending) and the two explicit states
    errors.push(`Row ${line}: unexpected review_result "${result}" (use blank, verified, or discrepancy)`);
  }

  if (result !== "verified") continue;

  const page = get("official_pdf_page");
  const date = get("reviewed_at");
  const reviewer = get("reviewer");
  const observed = get("official_pdf_value");
  const imported = get("imported_value");

  if (!/^\d+$/.test(page) || Number(page) < 1) {
    errors.push(`Row ${line}: official_pdf_page must be a positive integer`);
  }
  if (!reviewer) {
    errors.push(`Row ${line}: reviewer required when verified`);
  }
  if (!isValidDate(date)) {
    errors.push(`Row ${line}: reviewed_at must be a real calendar date YYYY-MM-DD`);
  }
  if (!observed) {
    errors.push(`Row ${line}: official_pdf_value required when verified`);
  } else if (normalizeImported(observed) !== normalizeImported(imported)) {
    errors.push(
      `Row ${line}: official_pdf_value "${observed}" does not match imported_value "${imported}"`
    );
  } else {
    verified++;
  }
}

// Source reconciliation
let expectedKeys = 0;
let missingFromWorksheet = 0;
let valueMismatches = 0;

if (reconcile) {
  if (!fs.existsSync(sourcePath)) {
    errors.push("Source dataset missing: " + sourcePath);
  } else {
    const dataset = JSON.parse(fs.readFileSync(sourcePath, "utf8"));
    const sourceMap = new Map();
    for (const course of dataset.courses) {
      for (const district of dataset.districts) {
        const value = course.districtCutoffs[district];
        const imported = value === null ? "NQC" : String(value);
        const key = JSON.stringify([
          dataset.admissionAcademicYear,
          course.course,
          course.university,
          district,
        ]);
        sourceMap.set(key, imported);
      }
    }
    expectedKeys = sourceMap.size;

    for (const [key, imported] of sourceMap) {
      if (!keys.has(key)) {
        missingFromWorksheet++;
        if (missingFromWorksheet <= 5) {
          errors.push(`Missing review row for source key: ${key}`);
        }
      }
    }

    // Check imported values for rows that exist
    for (const [i, row] of rows.entries()) {
      const line = i + 2;
      const key = (row[idx.review_key] ?? "").trim();
      const imported = (row[idx.imported_value] ?? "").trim();
      if (!key || !sourceMap.has(key)) continue;
      const expected = sourceMap.get(key);
      if (normalizeImported(imported) !== normalizeImported(expected)) {
        valueMismatches++;
        if (valueMismatches <= 10) {
          errors.push(
            `Row ${line}: imported_value "${imported}" does not match source dataset "${expected}"`
          );
        }
      }
    }

    if (missingFromWorksheet > 5) {
      errors.push(`... and ${missingFromWorksheet - 5} more missing source keys`);
    }
    if (valueMismatches > 10) {
      errors.push(`... and ${valueMismatches - 10} more imported_value mismatches`);
    }
  }
}

const summary = {
  worksheet: path.relative(root, file),
  total: rows.length,
  verified,
  pending: rows.length - verified,
  errors: errors.length,
  expectedSourceKeys: expectedKeys || undefined,
  missingFromWorksheet: missingFromWorksheet || undefined,
  valueMismatches: valueMismatches || undefined,
  requireComplete,
};

console.log(JSON.stringify(summary, null, 2));

if (errors.length) {
  console.error("\nValidation errors (first 30):");
  console.error(errors.slice(0, 30).join("\n"));
  process.exitCode = 1;
}

if (requireComplete && verified !== rows.length) {
  console.error(
    `\n--require-complete: expected ${rows.length} verified rows, got ${verified}`
  );
  process.exitCode = 1;
}

if (!process.exitCode) {
  console.log("\nWorksheet structure and reconciliation checks passed.");
  if (verified === 0) {
    console.log("No rows are marked verified yet — this is expected for a blank review template.");
  }
}
