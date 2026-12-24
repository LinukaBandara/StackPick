export type FacultySubjectGroup = {
  label: string;
  choose: number;
  subjects: string[];
};

export type FacultyIntakeGuidance = {
  id: string;
  institution: string;
  faculty: string;
  intakeName: string;
  summary: string;
  subjectGroups: FacultySubjectGroup[];
  sourceId: string;
  sourceUrl: string;
  sourceSection: string;
  checkedOn: string;
  status: "faculty_published_guidance_needs_cycle_confirmation";
  limitations: string[];
};

/**
 * Normalized factual subject combinations from the University of Colombo
 * Faculty of Science website. These are not a UGC Uni-Code eligibility engine.
 */
export const sriLankaFacultyGuidance: FacultyIntakeGuidance[] = [
  {
    id: "uoc-physical-science-intake",
    institution: "University of Colombo",
    faculty: "Faculty of Science",
    intakeName: "Physical Science",
    summary: "Faculty-published subject combination for the Physical Science intake.",
    subjectGroups: [
      { label: "Mathematics", choose: 1, subjects: ["Combined Mathematics", "Higher Mathematics"] },
      { label: "Physics or Chemistry", choose: 1, subjects: ["Chemistry", "Physics"] },
      { label: "Third subject", choose: 1, subjects: ["Agricultural Science", "Combined Mathematics", "Higher Mathematics", "Biology", "Chemistry", "Physics"] },
    ],
    sourceId: "uoc-faculty-science-undergraduate-programmes",
    sourceUrl: "https://science.cmb.ac.lk/undergraduate-programmes/",
    sourceSection: "Physical Science — Followed AL subjects",
    checkedOn: "2026-12-24",
    status: "faculty_published_guidance_needs_cycle_confirmation",
    limitations: ["Not linked to a confirmed current UGC Uni-Code.", "Confirm the applicable admission-cycle handbook before relying on this combination."],
  },
  {
    id: "uoc-biological-science-intake",
    institution: "University of Colombo",
    faculty: "Faculty of Science",
    intakeName: "Biological Science",
    summary: "Faculty-published subject combination for the Biological Science intake.",
    subjectGroups: [
      { label: "Biology", choose: 1, subjects: ["Biology"] },
      { label: "Chemistry", choose: 1, subjects: ["Chemistry"] },
      { label: "Third subject", choose: 1, subjects: ["Physics", "Agricultural Science", "Higher Mathematics", "Mathematics", "Combined Mathematics"] },
    ],
    sourceId: "uoc-faculty-science-undergraduate-programmes",
    sourceUrl: "https://science.cmb.ac.lk/undergraduate-programmes/",
    sourceSection: "Biological Science — Followed AL subjects",
    checkedOn: "2026-12-24",
    status: "faculty_published_guidance_needs_cycle_confirmation",
    limitations: ["Not linked to a confirmed current UGC Uni-Code.", "Confirm the applicable admission-cycle handbook before relying on this combination."],
  },
  {
    id: "uoc-industrial-statistics-mathematical-finance-intake",
    institution: "University of Colombo",
    faculty: "Faculty of Science",
    intakeName: "Industrial Statistics & Mathematical Finance",
    summary: "Faculty-published subject combination for the Industrial Statistics & Mathematical Finance intake.",
    subjectGroups: [
      { label: "Required subject", choose: 1, subjects: ["Combined Mathematics"] },
      { label: "Choose two", choose: 2, subjects: ["Higher Mathematics", "Physics", "Chemistry"] },
    ],
    sourceId: "uoc-faculty-science-undergraduate-programmes",
    sourceUrl: "https://science.cmb.ac.lk/undergraduate-programmes/",
    sourceSection: "Industrial Statistics & Mathematical Finance — Followed AL subjects",
    checkedOn: "2026-12-24",
    status: "faculty_published_guidance_needs_cycle_confirmation",
    limitations: ["Not linked to a confirmed current UGC Uni-Code.", "Confirm the applicable admission-cycle handbook before relying on this combination."],
  },
  {
    id: "uoc-biochemistry-molecular-biology-intake",
    institution: "University of Colombo",
    faculty: "Faculty of Science",
    intakeName: "Biochemistry & Molecular Biology",
    summary: "Faculty-published subject combination for the Biochemistry & Molecular Biology intake.",
    subjectGroups: [
      { label: "Required subject", choose: 1, subjects: ["Biology"] },
      { label: "Required subject", choose: 1, subjects: ["Chemistry"] },
      { label: "Required subject", choose: 1, subjects: ["Physics"] },
    ],
    sourceId: "uoc-faculty-science-undergraduate-programmes",
    sourceUrl: "https://science.cmb.ac.lk/undergraduate-programmes/",
    sourceSection: "Biochemistry & Molecular Biology — Followed AL subjects",
    checkedOn: "2026-12-24",
    status: "faculty_published_guidance_needs_cycle_confirmation",
    limitations: ["Not linked to a confirmed current UGC Uni-Code.", "Confirm the applicable admission-cycle handbook before relying on this combination."],
  },
  {
    id: "uoc-medical-imaging-technology-intake",
    institution: "University of Colombo",
    faculty: "Faculty of Science",
    intakeName: "Medical Imaging Technology",
    summary: "Faculty-published subject combination for the Medical Imaging Technology intake.",
    subjectGroups: [
      { label: "Required subject", choose: 1, subjects: ["Biology"] },
      { label: "Required subject", choose: 1, subjects: ["Chemistry"] },
      { label: "Required subject", choose: 1, subjects: ["Physics"] },
    ],
    sourceId: "uoc-faculty-science-undergraduate-programmes",
    sourceUrl: "https://science.cmb.ac.lk/undergraduate-programmes/",
    sourceSection: "Medical Imaging Technology — Followed AL subjects",
    checkedOn: "2026-12-24",
    status: "faculty_published_guidance_needs_cycle_confirmation",
    limitations: ["Not linked to a confirmed current UGC Uni-Code.", "Confirm the applicable admission-cycle handbook before relying on this combination."],
  },
];
