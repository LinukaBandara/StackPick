import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildCourseIdentities } from "../lib/university/sri-lanka/course-identity.ts";

const worklistPath = "data/university/sri-lanka/review/ugc-course-rule-review-worklist-2025-2026.csv";
const datasetPath = "data/university/sri-lanka/ugc-cutoffs-2025-2026.json";
const worklistText = readFileSync(worklistPath, "utf8");
const dataset = JSON.parse(readFileSync(datasetPath, "utf8"));

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') {
        field += '"';
        i += 1;
      } else if (char === '"') {
        quoted = false;
      } else {
        field += char;
      }
    } else if (char === '"') {
      quoted = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (char !== "\r") {
      field += char;
    }
  }

  if (quoted) throw new Error("Unclosed CSV quoted field.");
  if (field.length || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

function parseJsonArray(value, label) {
  let result;
  try {
    result = JSON.parse(value);
  } catch {
    throw new Error(label + " must be valid JSON.");
  }
  assert.ok(Array.isArray(result), label + " must be a JSON array.");
  return result;
}

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00.000Z");
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

const rows = parseCsv(worklistText);
assert.ok(rows.length >= 2, "Review worklist has no data rows.");
const header = rows[0];
assert.equal(new Set(header).size, header.length, "Duplicate CSV header.");
const requiredHeaders = [
  "course_identity_id", "course_title", "institution_name",
  "admission_academic_year", "al_examination_year", "programme_metadata_status",
  "ugc_uni_code", "uni_code_mapping_status", "ugc_section_2_2_reference",
  "al_requirements_status", "ol_requirements_status",
  "aptitude_requirement_status", "exceptions_status", "rights_review",
  "review_status", "source_pdf_pages", "extracted_by", "extracted_at",
  "reviewed_by", "reviewed_at", "al_requirements_json", "ol_requirements_json",
  "ol_not_applicable_reason", "aptitude_requirement", "aptitude_notes",
  "aptitude_not_applicable_reason", "exceptions_json",
  "exceptions_not_applicable_reason", "source_references_json",
  "rights_evidence_reference", "rights_checked_by", "rights_checked_at",
];
for (const name of requiredHeaders) {
  assert.ok(header.includes(name), "Missing required worklist column: " + name);
}
assert.equal(rows.length - 1, header.length > 0 ? buildCourseIdentities(dataset).length : 0, "Worklist must contain exactly one row for every course–institution identity.");

const identities = new Map(buildCourseIdentities(dataset).map((identity) => [identity.id, identity]));
const records = new Map();
const codeToIdentity = new Map();
const identityToCode = new Map();
const index = Object.fromEntries(header.map((name, i) => [name, i]));
let withProgrammeMetadata = 0;
let completeDrafts = 0;

for (const row of rows.slice(1)) {
  assert.equal(row.length, header.length, "CSV row has an inconsistent number of columns.");
  const get = (name) => row[index[name]] ?? "";
  const id = get("course_identity_id");
  assert.ok(id, "Worklist row is missing course_identity_id.");
  assert.ok(!records.has(id), "Duplicate worklist identity: " + id);
  records.set(id, true);

  const identity = identities.get(id);
  assert.ok(identity, "Unknown course identity in worklist: " + id);
  assert.equal(get("course_title"), identity.courseTitle, "Course title mismatch: " + id);
  assert.equal(get("institution_name"), identity.institutionName, "Institution mismatch: " + id);
  assert.equal(get("admission_academic_year"), dataset.admissionAcademicYear, "Admission cycle mismatch: " + id);
  assert.equal(Number(get("al_examination_year")), dataset.examinationYear, "A/L examination year mismatch: " + id);

  const programmeStatus = get("programme_metadata_status");
  assert.ok(["not_started", "verified", "partial"].includes(programmeStatus), "Invalid programme metadata status: " + id);
  if (programmeStatus !== "not_started") withProgrammeMetadata += 1;

  const code = get("ugc_uni_code");
  const codeStatus = get("uni_code_mapping_status");
  assert.ok(["not_started", "pending", "confirmed", "mismatch"].includes(codeStatus), "Invalid Uni-Code mapping status: " + id);
  if (code) {
    assert.match(code, /^\d{3}[A-Z]$/, "Uni-Code must be four characters and separate from Section 2.2 code: " + id);
    const key = dataset.admissionAcademicYear + ":" + code;
    const previousIdentity = codeToIdentity.get(key);
    assert.ok(!previousIdentity || previousIdentity === id, "Duplicate Uni-Code assigned to multiple identities: " + code);
    codeToIdentity.set(key, id);
  }
  if (codeStatus === "confirmed") assert.ok(code, "Confirmed Uni-Code mapping must have a code: " + id);

  const sectionReference = get("ugc_section_2_2_reference");
  if (sectionReference) assert.match(sectionReference, /^2\.2(?:\.\d+)+$/, "Section 2.2 reference must be a hierarchical heading reference such as 2.2.3.1: " + id);

  const alStatus = get("al_requirements_status");
  const olStatus = get("ol_requirements_status");
  const aptitudeStatus = get("aptitude_requirement_status");
  const exceptionsStatus = get("exceptions_status");
  const rightsStatus = get("rights_review");
  const reviewStatus = get("review_status");
  for (const [field, value] of [
    ["al_requirements_status", alStatus],
    ["ol_requirements_status", olStatus],
    ["aptitude_requirement_status", aptitudeStatus],
    ["exceptions_status", exceptionsStatus],
  ]) {
    assert.ok(["not_started", "extracted", "reviewed", "not_applicable"].includes(value), "Invalid " + field + ": " + id);
  }
  assert.ok(["pending", "cleared", "restricted"].includes(rightsStatus), "Invalid rights_review: " + id);
  assert.ok(["discovered", "extracted", "needs_review", "verified", "published", "superseded"].includes(reviewStatus), "Invalid review_status: " + id);

  const al = get("al_requirements_json");
  const ol = get("ol_requirements_json");
  const exceptions = get("exceptions_json");
  const sources = get("source_references_json");

  if (alStatus === "reviewed") {
    const alternatives = parseJsonArray(al, id + " A/L requirements");
    assert.ok(alternatives.length > 0, "Reviewed A/L requirements cannot be empty: " + id);
    for (const alternative of alternatives) {
      assert.ok(typeof alternative.label === "string" && alternative.label.trim(), "A/L alternative needs a label: " + id);
      assert.ok(Array.isArray(alternative.groups) && alternative.groups.length > 0, "A/L alternative needs at least one AND-group: " + id);
      assert.equal(typeof alternative.distinctSubjectsAcrossGroups, "boolean", "A/L alternative must state whether different groups require different subjects: " + id);
      for (const group of alternative.groups) {
        assert.ok(Array.isArray(group.subjects) && group.subjects.length > 0, "A/L subject group needs subjects: " + id);
        assert.ok(group.subjects.every((subject) => typeof subject === "string" && subject.trim()), "A/L subjects cannot be blank: " + id);
        assert.equal(new Set(group.subjects).size, group.subjects.length, "A/L subject group cannot repeat subjects: " + id);
        assert.ok(Number.isInteger(group.count) && group.count > 0 && group.count <= group.subjects.length, "Invalid A/L subject count: " + id);
        assert.ok(["S", "C", "B", "A"].includes(group.minimumGrade), "Invalid A/L minimum grade: " + id);
      }
    }
  }
  if (olStatus === "reviewed") {
    const requirements = parseJsonArray(ol, id + " O/L requirements");
    assert.ok(requirements.length > 0, "Reviewed O/L requirements cannot be empty: " + id);
  }
  if (olStatus === "not_applicable") assert.ok(get("ol_not_applicable_reason").trim(), "O/L not-applicable needs source-backed reason: " + id);

  if (aptitudeStatus === "reviewed") {
    assert.ok(["required", "not_required"].includes(get("aptitude_requirement")), "Reviewed aptitude status must say required or not_required: " + id);
  }
  if (aptitudeStatus === "not_applicable") assert.ok(get("aptitude_not_applicable_reason").trim(), "Aptitude not-applicable needs source-backed reason: " + id);

  if (exceptionsStatus === "reviewed") {
    const items = parseJsonArray(exceptions, id + " exceptions");
    assert.ok(items.length > 0, "Reviewed exceptions cannot be empty: " + id);
  }
  if (exceptionsStatus === "not_applicable") assert.ok(get("exceptions_not_applicable_reason").trim(), "Exceptions not-applicable needs source-backed reason: " + id);

  if (sources) {
    const refs = parseJsonArray(sources, id + " source references");
    assert.ok(refs.length > 0, "Source reference JSON cannot be an empty array when present: " + id);
    for (const source of refs) {
      assert.ok(source.label && source.section && Number.isInteger(source.pdfPage) && source.pdfPage > 0, "Source reference needs label, section and PDF page: " + id);
      const url = new URL(source.url);
      assert.equal(url.protocol, "https:", "Source reference must use HTTPS: " + id);
    }
  }

  if (rightsStatus === "cleared") {
    assert.ok(get("rights_evidence_reference").trim(), "Cleared rights need a written evidence reference: " + id);
    assert.ok(get("rights_checked_by").trim(), "Cleared rights need a checker identity: " + id);
    assert.ok(validDate(get("rights_checked_at")), "Cleared rights need a valid check date: " + id);
  }

  if (reviewStatus === "verified" || reviewStatus === "published") {
    completeDrafts += 1;
    assert.equal(codeStatus, "confirmed", "Verified record must have confirmed Uni-Code mapping: " + id);
    assert.ok(code && sectionReference, "Verified record requires a Uni-Code and the Section 2.2 heading reference: " + id);
    assert.equal(alStatus, "reviewed", "Verified record requires reviewed A/L rules: " + id);
    assert.ok(["reviewed", "not_applicable"].includes(olStatus), "Verified record requires O/L review: " + id);
    assert.ok(["reviewed", "not_applicable"].includes(aptitudeStatus), "Verified record requires aptitude review: " + id);
    assert.ok(["reviewed", "not_applicable"].includes(exceptionsStatus), "Verified record requires exception review: " + id);
    assert.equal(rightsStatus, "cleared", "Verified record requires written rights clearance: " + id);
    assert.ok(sources, "Verified record needs exact source references: " + id);
    assert.ok(get("source_pdf_pages").trim(), "Verified record needs source PDF page references: " + id);
    assert.ok(get("extracted_by").trim() && validDate(get("extracted_at")), "Verified record needs extractor and date: " + id);
    assert.ok(get("reviewed_by").trim() && validDate(get("reviewed_at")), "Verified record needs reviewer and date: " + id);
    assert.notEqual(get("extracted_by"), get("reviewed_by"), "Extractor and reviewer must be different people: " + id);
  }

  if (codeStatus === "confirmed") {
    const key = dataset.admissionAcademicYear + ":" + id;
    const previousCode = identityToCode.get(key);
    assert.ok(!previousCode || previousCode === code, "Course identity has multiple confirmed Uni-Codes: " + id);
    identityToCode.set(key, code);
  }
}

assert.equal(records.size, identities.size, "Some source identities are missing from the worklist.");
console.log("Sri Lanka UGC course-rule worklist validation passed.");
console.log("Rows: " + records.size + "; identities with programme metadata: " + withProgrammeMetadata + "; verified/published rule drafts: " + completeDrafts + ".");
console.log("No eligibility rules are published by this validator.");

if(process.argv.includes("--require-complete")&&completeDrafts!==identities.size){
 console.error("Release gate blocked: "+(identities.size-completeDrafts)+" programme records still require independent review and rights evidence.");
 process.exitCode=1;
}
