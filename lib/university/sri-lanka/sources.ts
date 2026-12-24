/**
 * StackPick University — Sri Lanka official-source register.
 * Keep source metadata and extracted records separate. Never publish an
 * extracted value until its academic year, page/table reference and review
 * status are recorded.
 */
export type SourceRecord = {
  id: string;
  authority: "primary_official" | "official_institution";
  publisher: string;
  title: string;
  academicYear: string;
  examinationYear?: number;
  url: string;
  sourceType: "handbook" | "notice" | "selection_portal";
  supports: string[];
  limitations: string[];
  checkedOn: string;
};

export const sriLankaSources: SourceRecord[] = [
  {
    id: "ugc-handbook-2025-2026",
    authority: "primary_official",
    publisher: "University Grants Commission, Sri Lanka",
    title: "Admission to Undergraduate Courses of the Universities in Sri Lanka",
    academicYear: "2025/2026",
    examinationYear: 2025,
    url: "https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf",
    sourceType: "handbook",
    supports: ["admissions policy", "minimum requirements", "Z-score and cut-off explanations", "course subject prerequisites", "Uni-Codes", "previous-year district/course cut-off tables"],
    limitations: ["Previous-year cut-offs are historical guidance, not current-year guarantees.", "The handbook is copyright-protected; link to it and write original summaries rather than republishing its pages.", "Every extracted requirement and cut-off needs an exact page/table reference."],
    checkedOn: "2026-12-24",
  },
  {
    id: "ugc-admission-notice-2025-2026",
    authority: "primary_official",
    publisher: "University Grants Commission, Sri Lanka",
    title: "University Admission — Academic Year 2025/2026",
    academicYear: "2025/2026",
    examinationYear: 2025,
    url: "https://www.ugc.ac.lk/downloads/admissions/paperAdvertisement/year2026/EnglishAd-2.pdf",
    sourceType: "notice",
    supports: ["minimum three-subject grade condition", "maximum number of A/L attempts", "Common General Paper minimum", "official application instructions"],
    limitations: ["Does not provide the complete course-by-course subject prerequisite matrix.", "Does not provide the full district/course cut-off dataset."],
    checkedOn: "2026-12-24",
  },
  {
    id: "ugc-selection-portal-2025-2026",
    authority: "primary_official",
    publisher: "University Grants Commission, Sri Lanka",
    title: "Detailed Information of Course Selection — Academic Year 2025/2026",
    academicYear: "2025/2026",
    examinationYear: 2025,
    url: "https://ugc.ac.lk/selection_26/",
    sourceType: "selection_portal",
    supports: ["official course selection result verification and context"],
    limitations: ["Individual selection lookup is not a public bulk dataset.", "Do not scrape, store or expose personal student records.", "UGC says online result information is not a valid admission certificate."],
    checkedOn: "2026-12-24",
  },
];