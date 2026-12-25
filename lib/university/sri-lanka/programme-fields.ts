/**
 * Verified programme metadata for course identity pages.
 *
 * Only fields confirmed on official university/faculty pages are set.
 * Eligibility rules and Uni-Codes stay in verified-course-rules (still empty).
 * Cut-offs are never stored here.
 */

export type ProgrammeFieldReview = "verified" | "partial";

export type VerifiedProgrammeFields = {
  courseIdentityId: string;
  courseTitle: string;
  institutionName: string;
  faculty?: string;
  qualificationAwarded?: string;
  duration?: string;
  studyMode?: string;
  campusOrLocation?: string;
  officialCoursePage?: string;
  notes?: string;
  sources: Array<{ label: string; url: string }>;
  reviewedAt: string;
  review: ProgrammeFieldReview;
};

export const verifiedProgrammeFields: VerifiedProgrammeFields[] = [
  {
    courseIdentityId: "medicine--university-of-colombo",
    courseTitle: "MEDICINE",
    institutionName: "University of Colombo",
    faculty: "Faculty of Medicine",
    studyMode: "Full-time (UGC internal admission)",
    campusOrLocation: "Colombo",
    officialCoursePage: "https://med.cmb.ac.lk/",
    notes:
      "Undergraduate medical education is delivered by the Faculty of Medicine. Exact award title and duration should be confirmed against the current faculty prospectus for the admission cycle.",
    sources: [{ label: "Faculty of Medicine, University of Colombo", url: "https://med.cmb.ac.lk/" }],
    reviewedAt: "2026-12-25",
    review: "partial",
  },
  {
    courseIdentityId: "medicine--university-of-peradeniya",
    courseTitle: "MEDICINE",
    institutionName: "University of Peradeniya",
    faculty: "Faculty of Medicine",
    qualificationAwarded: "MBBS",
    duration: "5 years",
    studyMode: "Full-time (UGC internal admission)",
    campusOrLocation: "Peradeniya",
    officialCoursePage: "https://med.pdn.ac.lk/",
    notes:
      "Faculty states a five-year undergraduate medical curriculum ending in the Final MBBS examination.",
    sources: [
      { label: "Faculty of Medicine — curriculum introduction", url: "https://med.pdn.ac.lk/curriculum/introduction.htm" },
      { label: "Faculty of Medicine — student affairs", url: "https://med.pdn.ac.lk/studentaffairs.html" },
    ],
    reviewedAt: "2026-12-25",
    review: "verified",
  },
  {
    courseIdentityId: "engineering--university-of-moratuwa",
    courseTitle: "ENGINEERING",
    institutionName: "University of Moratuwa",
    faculty: "Faculty of Engineering",
    qualificationAwarded: "Bachelor of the Science of Engineering Honours [BScEngHons]",
    duration: "4 years",
    studyMode: "Full-time (UGC internal admission)",
    campusOrLocation: "Katubedda, Moratuwa",
    officialCoursePage: "https://uom.lk/eap/academicprograms",
    notes:
      "UGC Engineering-Common intake; specialisation fields are assigned after the first semester based on preference and performance (except fields selected directly by UGC).",
    sources: [
      { label: "University of Moratuwa — academic programmes (Engineering)", url: "https://uom.lk/eap/academicprograms" },
      { label: "University of Moratuwa — undergraduate degrees list", url: "https://uom.lk/education/degrees/undergraduate" },
    ],
    reviewedAt: "2026-12-25",
    review: "verified",
  },
  {
    courseIdentityId: "law--university-of-colombo",
    courseTitle: "LAW",
    institutionName: "University of Colombo",
    faculty: "Faculty of Law",
    qualificationAwarded: "Bachelor of Laws (LL.B)",
    duration: "4 years",
    studyMode: "Full-time (UGC internal admission)",
    campusOrLocation: "Colombo",
    officialCoursePage: "https://law.cmb.ac.lk/",
    notes: "Faculty describes a four-year programme of study leading to the Bachelor of Laws degree.",
    sources: [
      { label: "Faculty of Law, University of Colombo", url: "https://law.cmb.ac.lk/" },
      { label: "LL.B subjects offered", url: "https://law.cmb.ac.lk/academic/ll-b-degree/subjects-offered/" },
    ],
    reviewedAt: "2026-12-25",
    review: "verified",
  },
  {
    courseIdentityId: "computer-science--university-of-colombo-school-of-computing",
    courseTitle: "COMPUTER SCIENCE",
    institutionName: "University of Colombo School of Computing",
    faculty: "University of Colombo School of Computing (UCSC)",
    qualificationAwarded:
      "BSc in Computer Science (3-year) and/or BSc (Hons) in Computer Science / Software Engineering (4-year)",
    duration: "3 years (general) or 4 years (honours)",
    studyMode: "Full-time internal (UGC); English medium",
    campusOrLocation: "Colombo",
    officialCoursePage: "https://ucsc.cmb.ac.lk/undergraduate-programmes/",
    notes:
      "UCSC offers three-year and four-year programmes under the Computer Science intake. Industrial training is scheduled in the second semester of the third year.",
    sources: [
      { label: "UCSC undergraduate programmes", url: "https://ucsc.cmb.ac.lk/undergraduate-programmes/" },
      { label: "UCSC — BSc Computer Science pathway page", url: "https://ucsc.cmb.ac.lk/ug-computer-science/" },
    ],
    reviewedAt: "2026-12-25",
    review: "verified",
  },
  {
    courseIdentityId: "architecture--university-of-moratuwa",
    courseTitle: "ARCHITECTURE",
    institutionName: "University of Moratuwa",
    faculty: "Faculty of Architecture",
    studyMode: "Full-time (UGC internal admission)",
    campusOrLocation: "Katubedda, Moratuwa",
    officialCoursePage: "https://uom.lk/education/degrees/undergraduate",
    notes:
      "Listed among University of Moratuwa full-time undergraduate degrees. Confirm exact award title and duration on the Faculty of Architecture prospectus for the cycle.",
    sources: [
      { label: "University of Moratuwa — undergraduate degrees", url: "https://uom.lk/education/degrees/undergraduate" },
      { label: "University of Moratuwa official site", url: "https://uom.lk/" },
    ],
    reviewedAt: "2026-12-25",
    review: "partial",
  },
  {
    courseIdentityId: "dental-surgery--university-of-peradeniya",
    courseTitle: "DENTAL SURGERY",
    institutionName: "University of Peradeniya",
    faculty: "Faculty of Dental Sciences",
    studyMode: "Full-time (UGC internal admission)",
    campusOrLocation: "Peradeniya",
    officialCoursePage: "https://dental.pdn.ac.lk/",
    notes:
      "Faculty of Dental Sciences hosts the undergraduate dental programme. Confirm award title and duration on the current faculty prospectus.",
    sources: [{ label: "Faculty of Dental Sciences, University of Peradeniya", url: "https://dental.pdn.ac.lk/" }],
    reviewedAt: "2026-12-25",
    review: "partial",
  },
  {
    courseIdentityId: "veterinary-science--university-of-peradeniya",
    courseTitle: "VETERINARY SCIENCE",
    institutionName: "University of Peradeniya",
    faculty: "Faculty of Veterinary Medicine and Animal Science",
    studyMode: "Full-time (UGC internal admission)",
    campusOrLocation: "Peradeniya",
    officialCoursePage: "https://vet.pdn.ac.lk/",
    notes:
      "Faculty hosts the veterinary undergraduate programme. Confirm award title and duration on the current faculty prospectus.",
    sources: [{ label: "Faculty of Veterinary Medicine and Animal Science", url: "https://vet.pdn.ac.lk/" }],
    reviewedAt: "2026-12-25",
    review: "partial",
  },
  {
    courseIdentityId: "biological-science--university-of-colombo",
    courseTitle: "BIOLOGICAL SCIENCE",
    institutionName: "University of Colombo",
    faculty: "Faculty of Science",
    qualificationAwarded: "Bachelor of Science and Bachelor of Science (Honours)",
    duration: "3 years (BSc) or 4 years (BSc Honours)",
    studyMode: "Full-time internal (UGC)",
    campusOrLocation: "Colombo",
    officialCoursePage: "https://science.cmb.ac.lk/undergraduate-programmes/",
    notes:
      "Faculty offers BSc (3 years) and BSc Honours (4 years). Students follow common subjects for the first two years; honours selection is merit-based after year two.",
    sources: [
      { label: "Faculty of Science — undergraduate programmes", url: "https://science.cmb.ac.lk/undergraduate-programmes/" },
    ],
    reviewedAt: "2026-12-25",
    review: "verified",
  },
  {
    courseIdentityId: "management--university-of-colombo",
    courseTitle: "MANAGEMENT",
    institutionName: "University of Colombo",
    faculty: "Faculty of Management and Finance",
    studyMode: "Full-time (UGC internal admission)",
    campusOrLocation: "Colombo",
    officialCoursePage: "https://mgmt.cmb.ac.lk/",
    notes:
      "Management programmes are hosted by the Faculty of Management and Finance. Confirm exact degree titles and durations per stream on the faculty site for the admission cycle.",
    sources: [{ label: "Faculty of Management and Finance", url: "https://mgmt.cmb.ac.lk/" }],
    reviewedAt: "2026-12-25",
    review: "partial",
  },
];

export function getProgrammeFieldsByCourseId(
  courseIdentityId: string
): VerifiedProgrammeFields | undefined {
  return verifiedProgrammeFields.find((r) => r.courseIdentityId === courseIdentityId);
}

export function listVerifiedProgrammeFieldIds(): string[] {
  return verifiedProgrammeFields.map((r) => r.courseIdentityId);
}
