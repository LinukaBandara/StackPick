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
    courseIdentityId: "quantity-surveying--university-of-moratuwa",
    courseTitle: "QUANTITY SURVEYING",
    institutionName: "University of Moratuwa",
    faculty: "Faculty of Architecture",
    qualificationAwarded: "Bachelor of Science Honours in Quantity Surveying",
    duration: "4 years",
    studyMode: "Full-time",
    campusOrLocation: "Moratuwa",
    officialCoursePage: "https://www.uom.lk/eap/academicprograms",
    sources: [{ label: "University of Moratuwa academic programmes", url: "https://www.uom.lk/eap/academicprograms" }],
    reviewedAt: "2026-12-26",
    review: "verified",
  },
  {
    courseIdentityId: "urban-informatics-and-planning--university-of-moratuwa",
    courseTitle: "URBAN INFORMATICS AND PLANNING",
    institutionName: "University of Moratuwa",
    faculty: "Faculty of Architecture",
    qualificationAwarded: "Bachelor of Science Honours in Urban Informatics and Planning",
    duration: "4 years",
    studyMode: "Full-time",
    campusOrLocation: "Moratuwa",
    officialCoursePage: "https://www.uom.lk/eap/academicprograms",
    sources: [{ label: "University of Moratuwa academic programmes", url: "https://www.uom.lk/eap/academicprograms" }],
    reviewedAt: "2026-12-26",
    review: "verified",
  },
  {
    courseIdentityId: "landscape-architecture--university-of-moratuwa",
    courseTitle: "LANDSCAPE ARCHITECTURE",
    institutionName: "University of Moratuwa",
    faculty: "Faculty of Architecture",
    qualificationAwarded: "Bachelor of Landscape Architecture Honours",
    duration: "4 years",
    studyMode: "Full-time",
    campusOrLocation: "Moratuwa",
    officialCoursePage: "https://www.uom.lk/eap/academicprograms",
    sources: [{ label: "University of Moratuwa academic programmes", url: "https://www.uom.lk/eap/academicprograms" }],
    reviewedAt: "2026-12-26",
    review: "verified",
  },
  {
    courseIdentityId: "design--university-of-moratuwa",
    courseTitle: "DESIGN",
    institutionName: "University of Moratuwa",
    faculty: "Faculty of Architecture",
    qualificationAwarded: "Bachelor of Design Honours",
    duration: "4 years",
    studyMode: "Full-time",
    campusOrLocation: "Moratuwa",
    officialCoursePage: "https://www.uom.lk/eap/academicprograms",
    sources: [{ label: "University of Moratuwa academic programmes", url: "https://www.uom.lk/eap/academicprograms" }],
    reviewedAt: "2026-12-26",
    review: "verified",
  },
  {
    courseIdentityId: "facilities-management--university-of-moratuwa",
    courseTitle: "FACILITIES MANAGEMENT",
    institutionName: "University of Moratuwa",
    faculty: "Faculty of Architecture",
    qualificationAwarded: "Bachelor of Science Honours in Facilities Management",
    duration: "4 years",
    studyMode: "Full-time",
    campusOrLocation: "Moratuwa",
    officialCoursePage: "https://www.uom.lk/eap/academicprograms",
    sources: [{ label: "University of Moratuwa academic programmes", url: "https://www.uom.lk/eap/academicprograms" }],
    reviewedAt: "2026-12-26",
    review: "verified",
  },
  {
    courseIdentityId: "medicine--university-of-colombo",
    courseTitle: "MEDICINE",
    institutionName: "University of Colombo",
    faculty: "Faculty of Medicine",
    qualificationAwarded: "MBBS",
    duration: "5 years",
    studyMode: "Full-time (UGC internal admission)",
    campusOrLocation: "Colombo",
    officialCoursePage: "https://med.cmb.ac.lk/mbbs/",
    notes: "Award and duration confirmed by the linked faculty source.",
    sources: [{ label: "Official faculty programme information", url: "https://med.cmb.ac.lk/mbbs/" }],
    reviewedAt: "2026-12-25",
    review: "verified",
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
    qualificationAwarded: "Bachelor of Architecture Honours",
    duration: "5 years",
    studyMode: "Full-time (UGC internal admission)",
    campusOrLocation: "Katubedda, Moratuwa",
    officialCoursePage: "https://uom.lk/archi/programs_ar",
    notes: "Award and duration confirmed by the linked faculty source.",
    sources: [{ label: "Official faculty programme information", url: "https://uom.lk/archi/programs_ar" }],
    reviewedAt: "2026-12-25",
    review: "verified",
  },
  {
    courseIdentityId: "dental-surgery--university-of-peradeniya",
    courseTitle: "DENTAL SURGERY",
    institutionName: "University of Peradeniya",
    faculty: "Faculty of Dental Sciences",
    qualificationAwarded: "Bachelor of Dental Surgery (BDS)",
    duration: "5 years",
    studyMode: "Full-time (UGC internal admission)",
    campusOrLocation: "Peradeniya",
    officialCoursePage: "https://dental.pdn.ac.lk/un_admission.php",
    notes: "Award and duration confirmed by the linked faculty source.",
    sources: [{ label: "Official faculty programme information", url: "https://dental.pdn.ac.lk/un_admission.php" }],
    reviewedAt: "2026-12-25",
    review: "verified",
  },
  {
    courseIdentityId: "veterinary-science--university-of-peradeniya",
    courseTitle: "VETERINARY SCIENCE",
    institutionName: "University of Peradeniya",
    faculty: "Faculty of Veterinary Medicine and Animal Science",
    qualificationAwarded: "Bachelor of Veterinary Science (BVSc)",
    duration: "5 years",
    studyMode: "Full-time (UGC internal admission)",
    campusOrLocation: "Peradeniya",
    officialCoursePage: "https://vet.pdn.ac.lk/five-year-curriculum.php",
    notes: "Award and duration confirmed by the linked faculty source.",
    sources: [{ label: "Official faculty programme information", url: "https://vet.pdn.ac.lk/five-year-curriculum.php" }],
    reviewedAt: "2026-12-25",
    review: "verified",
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
