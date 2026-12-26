import { open, mkdir, readFile } from "node:fs/promises";
import { dirname } from "node:path";
import { buildCourseIdentities } from "../lib/university/sri-lanka/course-identity.ts";
import { getProgrammeFieldsByCourseId } from "../lib/university/sri-lanka/programme-fields.ts";

const output = "data/university/sri-lanka/review/ugc-course-rule-review-worklist-2025-2026.csv";
const dataset = JSON.parse(
  await readFile("data/university/sri-lanka/ugc-cutoffs-2025-2026.json", "utf8")
);
const identities = buildCourseIdentities(dataset);
const header = [
  "course_identity_id", "course_title", "institution_name",
  "admission_academic_year", "al_examination_year", "programme_metadata_status",
  "ugc_uni_code", "uni_code_mapping_status", "ugc_section_2_2_reference",
  "al_requirements_status", "ol_requirements_status",
  "aptitude_requirement_status", "exceptions_status", "rights_review",
  "review_status", "source_pdf_pages", "extracted_by", "extracted_at",
  "reviewed_by", "reviewed_at", "review_notes",
  "al_requirements_json", "ol_requirements_json", "ol_not_applicable_reason",
  "aptitude_requirement", "aptitude_notes", "aptitude_not_applicable_reason",
  "exceptions_json", "exceptions_not_applicable_reason", "source_references_json",
  "rights_evidence_reference", "rights_checked_by", "rights_checked_at",
];

function csv(value) {
  const text = String(value ?? "");
  return /[",\n\r]/.test(text) ? '"' + text.replaceAll('"', '""') + '"' : text;
}

const rows = identities.map((identity) => {
  const programme = getProgrammeFieldsByCourseId(identity.id);
  return [
    identity.id, identity.courseTitle, identity.institutionName,
    identity.admissionAcademicYear, identity.examinationYear,
    programme?.review ?? "not_started",
    "", "not_started", "",
    "not_started", "not_started", "not_started", "not_started",
    "pending", "discovered", "", "", "", "", "",
    "No Uni-Code or requirements extracted. Confirm the course/institution mapping and all cycle-specific requirements against the official handbook.",
    "", "", "", "", "", "", "", "", "", "", "", "",
  ];
});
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
