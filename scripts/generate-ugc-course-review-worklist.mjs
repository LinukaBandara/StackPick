import { open, mkdir, readFile } from "node:fs/promises";
import { dirname } from "node:path";
import { buildCourseIdentities } from "../lib/university/sri-lanka/course-identity.ts";

const output = "data/university/sri-lanka/review/ugc-course-rule-review-worklist-2025-2026.csv";
const dataset = JSON.parse(
  await readFile("data/university/sri-lanka/ugc-cutoffs-2025-2026.json", "utf8")
);
const identities = buildCourseIdentities(dataset);
const header = [
  "course_identity_id", "course_title", "institution_name",
  "admission_academic_year", "examination_year", "uni_code",
  "identity_match", "ugc_course_code", "source_pdf_page",
  "al_requirements_status", "ol_requirements_status",
  "aptitude_requirement_status", "exceptions_status", "rights_review",
  "review_status", "extracted_by", "extracted_at", "reviewed_by",
  "reviewed_at", "review_notes",
];

function csv(value) {
  const text = String(value ?? "");
  return /[",\n\r]/.test(text) ? '"' + text.replaceAll('"', '""') + '"' : text;
}

const rows = identities.map((identity) => [
  identity.id, identity.courseTitle, identity.institutionName,
  identity.admissionAcademicYear, identity.examinationYear, "",
  "pending", "", "", "not_started", "not_started", "not_started",
  "not_started", "pending", "discovered", "", "", "", "",
  "No Uni-Code or requirement has been extracted. Confirm exact identity and all requirements against the official cycle source.",
]);
const content = [header, ...rows].map((row) => row.map(csv).join(",")).join("\n") + "\n";

await mkdir(dirname(output), { recursive: true });
const file = await open(output, "wx");
try {
  await file.writeFile(content, "utf8");
} finally {
  await file.close();
}

console.log("Created " + output);
console.log(identities.length + " course–institution pairs; evidence fields are intentionally blank/pending.");
