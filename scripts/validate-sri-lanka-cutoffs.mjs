import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const csvText = fs.readFileSync(path.join(root, "data/university/sri-lanka/ugc-cutoffs-2025-2026-by-district.csv"), "utf8").trim();
const data = JSON.parse(fs.readFileSync(path.join(root, "data/university/sri-lanka/ugc-cutoffs-2025-2026.json"), "utf8"));

function parseCsvLine(line) {
  const fields = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (quoted && line[i + 1] === '"') { field += '"'; i++; }
      else quoted = !quoted;
    } else if (ch === "," && !quoted) {
      fields.push(field);
      field = "";
    } else field += ch;
  }
  if (quoted) throw new Error("Unterminated quoted CSV field");
  fields.push(field);
  return fields;
}
function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const lines = csvText.split(/\r?\n/);
const headers = parseCsvLine(lines[0]);
const rows = lines.slice(1).map((line, index) => {
  const values = parseCsvLine(line);
  assert(values.length === headers.length, "CSV line " + (index + 2) + " has wrong column count");
  return Object.fromEntries(headers.map((name, i) => [name, values[i]]));
});
assert(data.admissionAcademicYear === "2025/2026" && data.examinationYear === 2025, "Wrong cycle metadata");
assert(data.reviewStatus === "imported_needs_independent_review", "Do not remove the unverified status without approval");
assert(data.districts.length === 25, "Expected 25 districts");
assert(rows.length === 260 && data.courses.length === 260, "Expected 260 course–institution rows");
assert(headers.length === 29, "Expected 29 CSV columns");

const key = (course, university) => course + "::" + university;
const csvMap = new Map();
for (const row of rows) {
  const id = key(row.course, row.university);
  assert(!csvMap.has(id), "Duplicate CSV row: " + id);
  csvMap.set(id, row);
}
const expectedAptitude = [
  ["SPORTS SCIENCE", "University of Kelaniya"],
  ["MUSIC", "University of Sri Jayewardenepura"],
  ["MUSIC", "University of the Visual & Performing Arts"],
  ["MUSIC", "Swami Vipulananda Institute of Aesthetic Studies"]
];
const expectedAptitudeKeys = new Set(expectedAptitude.map(([course, university]) => key(course, university)));
const seen = new Set();
let scores = 0, nqc = 0, allIsland = 0, aptitude = 0;

for (const course of data.courses) {
  const id = key(course.course, course.university);
  assert(!seen.has(id), "Duplicate JSON row: " + id);
  seen.add(id);
  const csv = csvMap.get(id);
  assert(csv, "Missing CSV row: " + id);
  assert(csv.all_island_merit === String(course.allIslandMerit), "All-island flag mismatch: " + id);
  assert(csv.aptitude_test === String(course.aptitudeTest), "Aptitude flag mismatch: " + id);
  if (course.allIslandMerit) allIsland++;
  if (course.aptitudeTest) aptitude++;
  if (expectedAptitudeKeys.has(id)) assert(course.aptitudeTest === true, "Missing aptitude flag: " + id);

  for (const district of data.districts) {
    assert(Object.prototype.hasOwnProperty.call(course.districtCutoffs, district), "Missing district " + district + " for " + id);
    const value = course.districtCutoffs[district];
    const csvValue = csv[district];
    if (value === null) {
      nqc++;
      assert(csvValue === "NQC", "NQC mismatch: " + id + " / " + district);
    } else {
      scores++;
      assert(Number.isFinite(value) && Math.abs(value * 10000 - Math.round(value * 10000)) < 1e-7, "Invalid 4-decimal score: " + id + " / " + district);
      assert(Number(csvValue) === value, "Score mismatch: " + id + " / " + district);
    }
  }
}
assert(scores === 5474, "Expected 5,474 numeric cells, got " + scores);
assert(nqc === 1026, "Expected 1,026 NQC cells, got " + nqc);
assert(allIsland === 23, "Expected 23 all-island rows, got " + allIsland);
assert(aptitude === 24, "Expected 24 aptitude rows, got " + aptitude);

console.log("Sri Lanka 2025/2026 dataset checks passed.");
console.log("260 rows · 25 districts · 6,500 cells · 5,474 scores · 1,026 NQC");
console.log("23 all-island rows · 24 aptitude rows · CSV/JSON parity");
