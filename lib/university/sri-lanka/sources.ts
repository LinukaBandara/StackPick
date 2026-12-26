/**
 * Official-source register for the Sri Lanka admissions module.
 * Metadata only: do not copy or republish the protected UGC handbook.
 */
export type SourceRecord = {
  id: string;
  authority: "primary_official" | "official_institution";
  publisher: string;
  title: string;
  academicYear: string;
  examinationYear?: number;
  url: string;
  sourceType: "handbook" | "notice" | "selection_portal" | "copyright_notice" | "institution_webpage";
  supports: string[];
  limitations: string[];
  checkedOn: string;
  exactReferences: string[];
};

export const sriLankaSources: SourceRecord[] = [
  {
    id: "uom-academic-programmes",
    authority: "official_institution",
    publisher: "University of Moratuwa",
    title: "Academic Programs",
    academicYear: "Not confirmed for current UGC cycle; page references 2024/2025 handbook",
    url: "https://www.uom.ac.lk/eap/academicprograms",
    sourceType: "institution_webpage",
    supports: [
      "University-published programme descriptions and stated A/L subject eligibility for selected undergraduate programmes",
      "Engineering Common programme subject requirement: Chemistry, Combined Mathematics and Physics",
    ],
    limitations: [
      "The page identifies the linked UGC handbook as 2024/2025 and explicitly warns that rules may be revised.",
      "University course code 008 is not assumed to be a UGC Uni-Code.",
      "This normalized factual reference is informational only pending current-cycle confirmation and independent Uni-Code mapping.",
      "No permission to reproduce page text or branding is implied; link to the university source.",
    ],
    checkedOn: "2026-12-24",
    exactReferences: [
      "Academic Programs page, lines 516-522: UGC selection context and warning that rules may be revised",
      "Physical Science Stream, Engineering Common (Course Code 008): three passes in Chemistry, Combined Mathematics and Physics",
    ],
  },
  {
    id: "ugc-handbook-2025-2026",
    authority: "primary_official",
    publisher: "University Grants Commission, Sri Lanka",
    title: "Admission to Undergraduate Courses of the Universities in Sri Lanka",
    academicYear: "2025/2026",
    examinationYear: 2025,
    url: "https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf",
    sourceType: "handbook",
    supports: [
      "admissions policy and minimum requirements",
      "Z-score explanation and factors",
      "course-specific A/L subject prerequisites",
      "255 Uni-Codes and UGC HEI directory for the 2025/2026 admission cycle",
      "district and all-island selection policies",
      "previous-year district/course cut-off tables",
      "special provisions and aptitude/practical tests",
    ],
    limitations: [
      "Section 9 cut-offs are for academic year 2024/2025, based on 2024 A/L after re-scrutiny; they are historical guidance for 2025/2026 applicants, not 2025 A/L outcomes.",
      "The UGC says cut-offs vary between years and advises applicants not to rely only on prior-year cut-offs.",
      "The handbook is copyright-protected. Do not alter, commercially print, publish or distribute the handbook; link to the official source and obtain permission before any bulk reproduction or redistribution of handbook content.",
      "This source describes the 2025/2026 admission cycle based on 2025 A/L; do not reuse the rules for a later cycle without the next official handbook.",
      "Every extracted rule or value needs a precise page/table reference and independent review by a different person.",
      "StackPick has not received written reuse permission; handbook-derived structured rules remain unpublished and the eligibility registry stays empty until rights are cleared.",
    ],
    checkedOn: "2026-12-26",
    exactReferences: [
      "PDF printed pages 8-10: admission policy, minimum conditions, Z-score, cut-off and district rules",
      "Printed pages 31-110 (PDF pages 38-117): Section 2.2 A/L subject prerequisites",
      "Printed pages 142-148 (PDF pages 149-155): Uni-Code and institution directory",
      "Printed pages 149-150 (PDF pages 156-157): O/L requirements; printed pages 151-162 (PDF pages 158-169): aptitude/practical requirements",
      "PDF printed pages 171-174: UGC institution list and prior-year cut-offs",
    ],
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
    limitations: ["Admission notice is not a substitute for course-specific requirements in the handbook."],
    checkedOn: "2026-12-24",
    exactReferences: ["PDF page 1: minimum requirements and Common General Paper rule"],
  },
  {
    id: "ugc-course-selection-2025-2026",
    authority: "primary_official",
    publisher: "University Grants Commission, Sri Lanka",
    title: "Detailed Information of Course Selection — Academic Year 2025/2026",
    academicYear: "2025/2026",
    examinationYear: 2025,
    url: "https://ugc.ac.lk/selection_26/",
    sourceType: "selection_portal",
    supports: ["official selection verification and current admission-cycle context"],
    limitations: ["The portal requires an individual A/L index number; it is not a public bulk dataset.", "Never scrape, store or expose personal student records.", "UGC says the online result is not a valid admission certificate."],
    checkedOn: "2026-12-24",
    exactReferences: ["Official portal: cycle label and result disclaimer"],
  },
  {
    id: "ugc-handbook-copyright-2025-2026",
    authority: "primary_official",
    publisher: "University Grants Commission, Sri Lanka",
    title: "UGC handbook access and copyright notice",
    academicYear: "2025/2026",
    url: "https://eugc.ugc.ac.lk/ugc_handbook/",
    sourceType: "copyright_notice",
    supports: ["copyright and permitted-use warning"],
    limitations: ["The notice prohibits alteration, commercial printing, publishing and distribution of the handbook."],
    checkedOn: "2026-12-24",
    exactReferences: ["Online handbook access notice displayed before access"],
  },
  {
    id: "uoc-faculty-science-undergraduate-programmes",
    authority: "official_institution",
    publisher: "Faculty of Science, University of Colombo",
    title: "Undergraduate Programmes — Faculty of Science",
    academicYear: "Not cycle-specific",
    url: "https://science.cmb.ac.lk/undergraduate-programmes/",
    sourceType: "institution_webpage",
    supports: [
      "Faculty-published subject combinations for five science intakes",
      "Faculty overview of internal undergraduate science degree pathways",
    ],
    limitations: [
      "This is faculty guidance, not a substitute for the current UGC Uni-Code entry requirements.",
      "The page does not identify a current UGC Uni-Code for each intake.",
      "Subject combinations must be reconfirmed against the applicable admission cycle before use in an eligibility decision.",
      "No permission to reproduce page text or branding is implied; StackPick stores normalized factual subject metadata and links to the original source.",
    ],
    checkedOn: "2026-12-24",
    exactReferences: [
      "Page sections Physical Science, Biological Science, Industrial Statistics & Mathematical Finance, Biochemistry & Molecular Biology, and Medical Imaging Technology",
      "Detailed A/L subject combination lists under each intake heading",
    ],
  },
];
