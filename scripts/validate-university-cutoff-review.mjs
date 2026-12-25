import fs from "node:fs";
const file = process.argv[2] || "data/university/sri-lanka/review/ugc-cutoffs-2025-2026-cell-review.csv";
function parse(text) {
  const rows = []; let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i+1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cell); cell = ""; }
    else if (c === '\n') { row.push(cell.replace(/\r$/, "")); rows.push(row); row = []; cell = ""; }
    else cell += c;
  }
  if (quoted) throw Error("Unclosed CSV quote");
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}
const [header, ...rows] = parse(fs.readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
const required = ["review_key","imported_value","official_pdf_page","official_pdf_value","review_result","reviewer","reviewed_at"];
for (const key of required) if (!header?.includes(key)) throw Error("Missing column: " + key);
const idx = Object.fromEntries(header.map((v,i) => [v,i]));
const keys = new Set(); let verified = 0; const errors = [];
for (const [i,row] of rows.entries()) {
  const get = k => (row[idx[k]] || "").trim();
  const key = get("review_key");
  if (row.length !== header.length || !key || keys.has(key)) errors.push("Invalid or duplicate row " + (i+2));
  keys.add(key);
  if (get("review_result") !== "verified") continue;
  const page = get("official_pdf_page"), date = get("reviewed_at");
  if (!/^\d+$/.test(page) || Number(page) < 1 || !get("reviewer") || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) || !get("official_pdf_value") || get("official_pdf_value") !== get("imported_value")) errors.push("Incomplete or mismatched verification at row " + (i+2));
  else verified++;
}
console.log(JSON.stringify({total: rows.length, verified, pending: rows.length - verified, errors: errors.length}, null, 2));
if (errors.length) { console.error(errors.slice(0,20).join("\n")); process.exitCode = 1; }
if (process.argv.includes("--require-complete") && verified !== rows.length) process.exitCode = 1;
