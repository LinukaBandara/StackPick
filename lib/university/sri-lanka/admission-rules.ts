import type { OfficialSourceRef } from "./types";

export type AdmissionRule = {
  id: string;
  title: string;
  statement: string;
  appliesTo: string;
  source: OfficialSourceRef;
  interpretationNote: string;
};

const handbook = "https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf";
const notice = "https://www.ugc.ac.lk/downloads/admissions/paperAdvertisement/year2026/EnglishAd-2.pdf";

export const sriLankaAdmissionRules: AdmissionRule[] = [
  {
    id: "minimum-three-approved-subjects",
    title: "Three approved A/L subjects",
    statement: "At least S grades in all three approved subjects in one sitting, within a maximum of three attempts.",
    appliesTo: "UGC state-university and higher-educational-institute admissions for academic year 2025/2026, based on 2025 A/L.",
    source: { sourceId: "ugc-handbook-2025-2026", url: handbook, academicYear: "2025/2026", examinationYear: 2025, pageOrTable: "Printed page 9, section 1.2; also official admission notice page 1" },
    interpretationNote: "The notice says candidates must also be pronounced eligible by the Commissioner General of Examinations. Do not infer this status solely from a student's self-reported grades.",
  },
  {
    id: "common-general-paper-30",
    title: "Common General Paper",
    statement: "A minimum mark of 30% is required for registration to a selected course in the current academic year.",
    appliesTo: "UGC admissions for academic year 2025/2026, based on 2025 A/L.",
    source: { sourceId: "ugc-handbook-2025-2026", url: handbook, academicYear: "2025/2026", examinationYear: 2025, pageOrTable: "Printed page 9, section 1.2; official notice page 1" },
    interpretationNote: "A qualifying 30% result from a previous attempt within the three-attempt limit can be considered. A candidate without a qualifying result must obtain it in a next available year within the permitted attempts to register in a future academic year after selection.",
  },
  {
    id: "z-score-calculated-by-examinations-department",
    title: "Z-score authority and inputs",
    statement: "The Department of Examinations calculates the Z-score and provides it to the UGC; the stated factors are raw subject marks, the subject-year mean and standard deviation.",
    appliesTo: "G.C.E. A/L university selection.",
    source: { sourceId: "ugc-handbook-2025-2026", url: handbook, academicYear: "2025/2026", examinationYear: 2025, pageOrTable: "Printed page 10, section 1.3" },
    interpretationNote: "StackPick must not attempt to recreate an official Z-score from grades or guessed marks. Ask the student for the official Z-score.",
  },
  {
    id: "course-cutoffs-vary",
    title: "Cut-offs vary by year",
    statement: "UGC cut-offs depend on examination performance, course demand, places available and district population, and may change between years.",
    appliesTo: "UGC course selection.",
    source: { sourceId: "ugc-handbook-2025-2026", url: handbook, academicYear: "2025/2026", examinationYear: 2025, pageOrTable: "Printed page 10, section 1.4" },
    interpretationNote: "Previous-year cut-offs are context only. Never translate the distance from a historical cut-off into an admission probability.",
  },
  {
    id: "previous-cutoffs-cycle",
    title: "Previous-year cut-off dataset",
    statement: "The cut-offs shown in section 9 of the 2025/2026 handbook belong to academic year 2024/2025 and are based on 2024 A/L results after re-scrutiny.",
    appliesTo: "Historical reference data for students reading the 2025/2026 handbook.",
    source: { sourceId: "ugc-handbook-2025-2026", url: handbook, academicYear: "2025/2026", examinationYear: 2024, pageOrTable: "Printed pages 173-174, section 9" },
    interpretationNote: "Keep handbookAcademicYear, admissionAcademicYear and examinationYear as separate fields. The handbook year is not the cutoff cohort year.",
  },
  {
    id: "district-merit-allocation",
    title: "Selection basis differs by course category",
    statement: "The handbook describes up to 40% all-island merit, up to 55% district allocation and 5% for the listed educationally disadvantaged districts for the specified course categories; Arts courses are generally all-island merit with listed exceptions.",
    appliesTo: "Course categories and exceptions defined in section 1.1 of the 2025/2026 UGC handbook.",
    source: { sourceId: "ugc-handbook-2025-2026", url: handbook, academicYear: "2025/2026", examinationYear: 2025, pageOrTable: "Printed pages 8-9, section 1.1" },
    interpretationNote: "These are policy allocations, not a universal formula for every course. Each course must carry its own verified selection basis and exceptions.",
  },
];
