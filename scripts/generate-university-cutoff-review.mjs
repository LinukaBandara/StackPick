import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const inputPath = path.join(root, "data/university/sri-lanka/ugc-cutoffs-2025-2026.json");
const outputPath = path.join(root, "data/university/sri-lanka/review/ugc-cutoffs-2025-2026-cell-review.csv");
const dataset = JSON.parse(fs.readFileSync(inputPath, "utf8"));

function csv(value) {
  const text = value === null || value === undefined ? "" : String(value);
  return /[",\r\n]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
}

const columns = [
  "admission_academic_year",
  "examination_year",
  "review_key",
  "course",
  "institution",
  "district",
  "imported_value",
  "value_type",
  "official_pdf_page",
  "official_pdf_value",
  "review_result",
  "reviewer",
  "reviewed_at",
  "review_notes",
];

const rows = [columns];
for (const course of dataset.courses) {
  for (const district of dataset.districts) {
    const value = course.districtCutoffs[district];
    rows.push([
      dataset.admissionAcademicYear,
      dataset.examinationYear,
      JSON.stringify([dataset.admissionAcademicYear, course.course, course.university, district]),
      course.course,
      course.university,
      district,
      value === null ? "NQC" : value,
      value === null ? "nqc" : "z_score",
      "",
      "",
      "",
      "",
      "",
      "",
    ]);
  }
}

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
try {
  fs.writeFileSync(outputPath, rows.map((row) => row.map(csv).join(",")).join("\n") + "\n", { encoding: "utf8", flag: "wx" });
} catch (error) {
  if (error.code === "EEXIST") {
    console.error("Review worksheet already exists. Preserve it and move it to a safe location before generating a fresh copy.");
    process.exit(1);
  }
  throw error;
}
console.log("Created " + path.relative(root, outputPath));
console.log((rows.length - 1) + " review rows across " + dataset.courses.length + " course–institution pairs and " + dataset.districts.length + " districts.");
console.log("For each row, compare imported_value with the official UGC PDF, record the printed/PDF page, enter the observed value, and complete reviewer/date/result.");
