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
  {
    "courseIdentityId": "engineering--university-of-peradeniya",
    "courseTitle": "ENGINEERING",
    "institutionName": "University of Peradeniya",
    "faculty": "Faculty of Engineering",
    "qualificationAwarded": "Bachelor of the Science of Engineering Honours (BScEngHons)",
    "duration": "4 years",
    "studyMode": "Full-time",
    "campusOrLocation": "Peradeniya",
    "officialCoursePage": "https://eng.pdn.ac.lk/academic/undergraduate-programme/",
    "notes": "The faculty describes a four-year full-time degree with a common first semester followed by specialization programmes. Specialization is not represented as a separate course identity here.",
    "sources": [
      {
        "label": "Faculty of Engineering — undergraduate programme",
        "url": "https://eng.pdn.ac.lk/academic/undergraduate-programme/"
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "electronic-and-intelligent-systems-engineering--university-of-peradeniya",
    "courseTitle": "Electronic and Intelligent Systems Engineering",
    "institutionName": "University of Peradeniya",
    "faculty": "Faculty of Engineering",
    "qualificationAwarded": "Bachelor of the Science of Engineering Honours in Electronic and Intelligent Systems Engineering",
    "duration": "4 years",
    "campusOrLocation": "Peradeniya",
    "officialCoursePage": "https://eng.pdn.ac.lk/academic/undergraduate-programme/",
    "notes": "The faculty's undergraduate programme page lists this as a degree offered alongside the four-year Engineering programme.",
    "sources": [
      {
        "label": "Faculty of Engineering — undergraduate programme",
        "url": "https://eng.pdn.ac.lk/academic/undergraduate-programme/"
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "agricultural-technology-and-management--university-of-peradeniya",
    "courseTitle": "AGRICULTURAL TECHNOLOGY & MANAGEMENT",
    "institutionName": "University of Peradeniya",
    "faculty": "Faculty of Agriculture",
    "qualificationAwarded": "BSc Degree in Agricultural Technology and Management",
    "duration": "4 years",
    "campusOrLocation": "Peradeniya",
    "officialCoursePage": "https://agri.pdn.ac.lk/undergraduate-programme",
    "notes": "The faculty describes an eight-semester degree programme completed over four academic years.",
    "sources": [
      {
        "label": "Faculty of Agriculture — undergraduate programmes",
        "url": "https://agri.pdn.ac.lk/undergraduate-programme"
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "animal-science-and-fisheries--university-of-peradeniya",
    "courseTitle": "ANIMAL SCIENCE & FISHERIES",
    "institutionName": "University of Peradeniya",
    "faculty": "Faculty of Agriculture",
    "qualificationAwarded": "BSc Degree in Animal Science and Fisheries",
    "duration": "4 years",
    "campusOrLocation": "Peradeniya",
    "officialCoursePage": "https://agri.pdn.ac.lk/undergraduate-programme",
    "notes": "The faculty describes this as a four-year degree programme with academic, practical, industrial-training and research components.",
    "sources": [
      {
        "label": "Faculty of Agriculture — undergraduate programmes",
        "url": "https://agri.pdn.ac.lk/undergraduate-programme"
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "food-science-and-technology--university-of-peradeniya",
    "courseTitle": "FOOD SCIENCE & TECHNOLOGY",
    "institutionName": "University of Peradeniya",
    "faculty": "Faculty of Agriculture — Department of Food Science and Technology",
    "qualificationAwarded": "BSc in Food Science and Technology",
    "duration": "8 semesters of full-time academic work",
    "studyMode": "Full-time",
    "campusOrLocation": "Peradeniya",
    "officialCoursePage": "https://agri.pdn.ac.lk/undergraduate-programme",
    "notes": "The faculty's programme page identifies the BSc FST and describes eight semesters of full-time academic work. Duration is therefore stated in semesters rather than converted to years.",
    "sources": [
      {
        "label": "Faculty of Agriculture — undergraduate programmes",
        "url": "https://agri.pdn.ac.lk/undergraduate-programme"
      },
      {
        "label": "Department of Food Science and Technology",
        "url": "https://agri.pdn.ac.lk/fods/"
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "biological-science--university-of-peradeniya",
    "courseTitle": "BIOLOGICAL SCIENCE",
    "institutionName": "University of Peradeniya",
    "faculty": "Faculty of Science",
    "qualificationAwarded": "Bachelor of Science or Bachelor of Science Honours",
    "duration": "3 years (BSc) or 4 years (BSc Honours)",
    "campusOrLocation": "Peradeniya",
    "officialCoursePage": "https://sci.pdn.ac.lk/undergraduate-programmes.php",
    "notes": "The faculty describes a general BSc route and an honours route. Entry to the honours route is subject to the faculty's selection criteria; this record does not represent a guaranteed honours progression.",
    "sources": [
      {
        "label": "Faculty of Science — undergraduate study programmes",
        "url": "https://sci.pdn.ac.lk/undergraduate-programmes.php"
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "physical-science--university-of-peradeniya",
    "courseTitle": "PHYSICAL SCIENCE",
    "institutionName": "University of Peradeniya",
    "faculty": "Faculty of Science",
    "qualificationAwarded": "Bachelor of Science or Bachelor of Science Honours",
    "duration": "3 years (BSc) or 4 years (BSc Honours)",
    "campusOrLocation": "Peradeniya",
    "officialCoursePage": "https://sci.pdn.ac.lk/undergraduate-programmes.php",
    "notes": "The faculty describes general BSc and honours study routes. Honours progression is subject to the published faculty selection criteria.",
    "sources": [
      {
        "label": "Faculty of Science — undergraduate study programmes",
        "url": "https://sci.pdn.ac.lk/undergraduate-programmes.php"
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "statistics-and-operations-research--university-of-peradeniya",
    "courseTitle": "STATISTICS & OPERATIONS RESEARCH",
    "institutionName": "University of Peradeniya",
    "faculty": "Faculty of Science",
    "qualificationAwarded": "Bachelor of Science Honours in Statistics and Operations Research",
    "duration": "4 years",
    "campusOrLocation": "Peradeniya",
    "officialCoursePage": "https://sci.pdn.ac.lk/undergraduate-programmes.php",
    "notes": "The faculty lists a four-year BSc Honours in Statistics and Operations Research programme for students admitted through separate UGC windows.",
    "sources": [
      {
        "label": "Faculty of Science — undergraduate study programmes",
        "url": "https://sci.pdn.ac.lk/undergraduate-programmes.php"
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "geographical-information-science--university-of-peradeniya",
    "courseTitle": "GEOGRAPHICAL INFORMATION SCIENCE",
    "institutionName": "University of Peradeniya",
    "faculty": "Faculty of Arts",
    "qualificationAwarded": "Bachelor of Science in Geographical Information Science (Honours)",
    "duration": "4 years",
    "campusOrLocation": "Peradeniya",
    "officialCoursePage": "https://arts.pdn.ac.lk/main/downloads/general/Undergraduate-Prospectus-2026-Entry.pdf",
    "notes": "The Faculty of Arts 2026-entry prospectus lists this as a four-year honours degree and states that the UGC determines its direct intake.",
    "sources": [
      {
        "label": "Faculty of Arts — Undergraduate Prospectus, 2026 Entry",
        "url": "https://arts.pdn.ac.lk/main/downloads/general/Undergraduate-Prospectus-2026-Entry.pdf"
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "arts--university-of-peradeniya",
    "courseTitle": "ARTS",
    "institutionName": "University of Peradeniya",
    "faculty": "Faculty of Arts",
    "qualificationAwarded": "Bachelor of Arts General or Bachelor of Arts Honours",
    "duration": "3 years (BA General) or 4 years (BA Honours)",
    "campusOrLocation": "Peradeniya",
    "officialCoursePage": "https://arts.pdn.ac.lk/academic/under_pro.php",
    "notes": "The faculty lists a three-year BA General route and four-year honours degrees. Individual honours disciplines have separate programme structures.",
    "sources": [
      {
        "label": "Faculty of Arts — undergraduate programmes",
        "url": "https://arts.pdn.ac.lk/academic/under_pro.php"
      },
      {
        "label": "Faculty of Arts — Undergraduate Prospectus, 2026 Entry",
        "url": "https://arts.pdn.ac.lk/main/downloads/general/Undergraduate-Prospectus-2026-Entry.pdf"
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "law--university-of-peradeniya",
    "courseTitle": "LAW",
    "institutionName": "University of Peradeniya",
    "faculty": "Department of Law, Faculty of Arts",
    "qualificationAwarded": "Bachelor of Laws (LLB)",
    "duration": "4 years",
    "campusOrLocation": "Peradeniya",
    "officialCoursePage": "https://arts.pdn.ac.lk/main/downloads/general/Undergraduate-Prospectus-2026-Entry.pdf",
    "notes": "The 2026-entry prospectus lists the Bachelor of Laws as a four-year programme and the Department of Law describes a fully-fledged four-year LLB.",
    "sources": [
      {
        "label": "Faculty of Arts — Undergraduate Prospectus, 2026 Entry",
        "url": "https://arts.pdn.ac.lk/main/downloads/general/Undergraduate-Prospectus-2026-Entry.pdf"
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "nursing--university-of-peradeniya",
    "courseTitle": "NURSING",
    "institutionName": "University of Peradeniya",
    "faculty": "Faculty of Allied Health Sciences",
    "qualificationAwarded": "Bachelor of Science Honours in Nursing",
    "duration": "4 years",
    "campusOrLocation": "Peradeniya",
    "officialCoursePage": "https://ahs.pdn.ac.lk/Academic/undgrad_degree.html",
    "notes": "The faculty lists Nursing among its undergraduate degrees and states that its allied-health honours degree programmes have four-year durations.",
    "sources": [
      {
        "label": "Faculty of Allied Health Sciences — undergraduate degree programmes",
        "url": "https://ahs.pdn.ac.lk/Academic/undgrad_degree.html"
      },
      {
        "label": "Faculty of Allied Health Sciences — Dean's message",
        "url": "https://ahs.pdn.ac.lk/deanmessage"
      },
      {
          "label": "Faculty of Allied Health Sciences — Handbook 2024/2025",
          "url": "https://ahs.pdn.ac.lk/downloads/HB_2024-25%20batch-%20to%20web.pdf"
        }
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "pharmacy--university-of-peradeniya",
    "courseTitle": "PHARMACY",
    "institutionName": "University of Peradeniya",
    "faculty": "Faculty of Allied Health Sciences",
    "qualificationAwarded": "Bachelor of Pharmacy Honours",
    "duration": "4 years",
    "campusOrLocation": "Peradeniya",
    "officialCoursePage": "https://ahs.pdn.ac.lk/Academic/undgrad_degree.html",
    "notes": "The faculty lists Pharmacy among its undergraduate degrees and states that its allied-health honours degree programmes have four-year durations.",
    "sources": [
      {
        "label": "Faculty of Allied Health Sciences — undergraduate degree programmes",
        "url": "https://ahs.pdn.ac.lk/Academic/undgrad_degree.html"
      },
      {
        "label": "Faculty of Allied Health Sciences — Dean's message",
        "url": "https://ahs.pdn.ac.lk/deanmessage"
      },
      {
          "label": "Faculty of Allied Health Sciences — Handbook 2024/2025",
          "url": "https://ahs.pdn.ac.lk/downloads/HB_2024-25%20batch-%20to%20web.pdf"
        }
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "medical-laboratory-sciences--university-of-peradeniya",
    "courseTitle": "MEDICAL LABORATORY SCIENCES",
    "institutionName": "University of Peradeniya",
    "faculty": "Faculty of Allied Health Sciences",
    "qualificationAwarded": "Bachelor of Science Honours in Medical Laboratory Science",
    "duration": "4 years",
    "campusOrLocation": "Peradeniya",
    "officialCoursePage": "https://ahs.pdn.ac.lk/Academic/undgrad_degree.html",
    "notes": "The faculty lists Medical Laboratory Science among its undergraduate degrees and states that its allied-health honours degree programmes have four-year durations.",
    "sources": [
      {
        "label": "Faculty of Allied Health Sciences — undergraduate degree programmes",
        "url": "https://ahs.pdn.ac.lk/Academic/undgrad_degree.html"
      },
      {
        "label": "Faculty of Allied Health Sciences — Dean's message",
        "url": "https://ahs.pdn.ac.lk/deanmessage"
      },
      {
          "label": "Faculty of Allied Health Sciences — Handbook 2024/2025",
          "url": "https://ahs.pdn.ac.lk/downloads/HB_2024-25%20batch-%20to%20web.pdf"
        }
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "radiography--university-of-peradeniya",
    "courseTitle": "RADIOGRAPHY",
    "institutionName": "University of Peradeniya",
    "faculty": "Faculty of Allied Health Sciences",
    "qualificationAwarded": "Bachelor of Science Honours in Radiography",
    "duration": "4 years",
    "campusOrLocation": "Peradeniya",
    "officialCoursePage": "https://ahs.pdn.ac.lk/Academic/undgrad_degree.html",
    "notes": "The faculty lists Radiography among its undergraduate allied-health degrees and states that the honours degree programmes have four-year durations.",
    "sources": [
      {
        "label": "Faculty of Allied Health Sciences — undergraduate degree programmes",
        "url": "https://ahs.pdn.ac.lk/Academic/undgrad_degree.html"
      },
      {
        "label": "Faculty of Allied Health Sciences — Dean's message",
        "url": "https://ahs.pdn.ac.lk/deanmessage"
      },
      {
          "label": "Faculty of Allied Health Sciences — Handbook 2024/2025",
          "url": "https://ahs.pdn.ac.lk/downloads/HB_2024-25%20batch-%20to%20web.pdf"
        }
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "physiotherapy--university-of-peradeniya",
    "courseTitle": "PHYSIOTHERAPY",
    "institutionName": "University of Peradeniya",
    "faculty": "Faculty of Allied Health Sciences",
    "qualificationAwarded": "Bachelor of Science Honours in Physiotherapy",
    "duration": "4 years",
    "campusOrLocation": "Peradeniya",
    "officialCoursePage": "https://ahs.pdn.ac.lk/Academic/undgrad_degree.html",
    "notes": "The faculty lists Physiotherapy among its undergraduate allied-health degrees and states that the honours degree programmes have four-year durations.",
    "sources": [
      {
        "label": "Faculty of Allied Health Sciences — undergraduate degree programmes",
        "url": "https://ahs.pdn.ac.lk/Academic/undgrad_degree.html"
      },
      {
        "label": "Faculty of Allied Health Sciences — Dean's message",
        "url": "https://ahs.pdn.ac.lk/deanmessage"
      },
      {
          "label": "Faculty of Allied Health Sciences — Handbook 2024/2025",
          "url": "https://ahs.pdn.ac.lk/downloads/HB_2024-25%20batch-%20to%20web.pdf"
        }
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "biochemistry-and-molecular-biology--university-of-colombo",
    "courseTitle": "BIOCHEMISTRY & MOLECULAR BIOLOGY",
    "institutionName": "University of Colombo",
    "faculty": "Faculty of Science",
    "qualificationAwarded": "Bachelor of Science or Bachelor of Science Honours",
    "duration": "3 years (BSc) or 4 years (BSc Honours)",
    "campusOrLocation": "Colombo",
    "officialCoursePage": "https://science.cmb.ac.lk/undergraduate-programmes/",
    "notes": "The Faculty of Science lists Biochemistry & Molecular Biology among its internal degree streams and states the BSc and BSc Honours durations as three and four years respectively.",
    "sources": [
      {
        "label": "Faculty of Science — undergraduate programmes",
        "url": "https://science.cmb.ac.lk/undergraduate-programmes/"
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "physical-science--university-of-colombo",
    "courseTitle": "PHYSICAL SCIENCE",
    "institutionName": "University of Colombo",
    "faculty": "Faculty of Science",
    "qualificationAwarded": "Bachelor of Science or Bachelor of Science Honours",
    "duration": "3 years (BSc) or 4 years (BSc Honours)",
    "campusOrLocation": "Colombo",
    "officialCoursePage": "https://science.cmb.ac.lk/undergraduate-programmes/",
    "notes": "The Faculty of Science lists Physical Sciences among its internal degree streams and states the BSc and BSc Honours durations as three and four years respectively.",
    "sources": [
      {
        "label": "Faculty of Science — undergraduate programmes",
        "url": "https://science.cmb.ac.lk/undergraduate-programmes/"
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "industrial-statistics-and-mathematical-finance--university-of-colombo",
    "courseTitle": "INDUSTRIAL STATISTICS & MATHEMATICAL FINANCE",
    "institutionName": "University of Colombo",
    "faculty": "Faculty of Science",
    "qualificationAwarded": "Bachelor of Science or Bachelor of Science Honours",
    "duration": "3 years (BSc) or 4 years (BSc Honours)",
    "campusOrLocation": "Colombo",
    "officialCoursePage": "https://science.cmb.ac.lk/undergraduate-programmes/",
    "notes": "The Faculty of Science lists Industrial Statistics & Mathematical Finance among its internal degree streams and states the BSc and BSc Honours durations as three and four years respectively.",
    "sources": [
      {
        "label": "Faculty of Science — undergraduate programmes",
        "url": "https://science.cmb.ac.lk/undergraduate-programmes/"
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "information-systems--university-of-colombo-school-of-computing",
    "courseTitle": "INFORMATION SYSTEMS",
    "institutionName": "University of Colombo School of Computing",
    "faculty": "University of Colombo School of Computing (UCSC)",
    "qualificationAwarded": "Bachelor of Science in Information Systems or Bachelor of Science Honours in Information Systems",
    "duration": "3 years or 4 years",
    "campusOrLocation": "Colombo",
    "officialCoursePage": "https://ucsc.cmb.ac.lk/ug-information-systems/",
    "notes": "UCSC's programme page identifies the BSc Information Systems degree and a three- or four-year pathway.",
    "sources": [
      {
        "label": "UCSC — Bachelor of Science in Information Systems",
        "url": "https://ucsc.cmb.ac.lk/ug-information-systems/"
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "artificial-intelligence--university-of-moratuwa",
    "courseTitle": "ARTIFICIAL INTELLIGENCE",
    "institutionName": "University of Moratuwa",
    "faculty": "Faculty of Information Technology",
    "qualificationAwarded": "Bachelor of Science Honours in Artificial Intelligence",
    "duration": "4 years",
    "campusOrLocation": "Katubedda, Moratuwa",
    "officialCoursePage": "https://www.uom.lk/itfac/bachelor-science-honours-artificial-intelligence",
    "notes": "The University's academic programme listing gives a four-year duration for the BSc Honours in Artificial Intelligence.",
    "sources": [
      {
        "label": "University of Moratuwa — academic programmes",
        "url": "https://www.uom.lk/eap/academicprograms"
      },
      {
        "label": "Faculty of Information Technology — BSc Honours in Artificial Intelligence",
        "url": "https://www.uom.lk/itfac/bachelor-science-honours-artificial-intelligence"
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "information-technology-it--university-of-moratuwa",
    "courseTitle": "INFORMATION TECHNOLOGY (IT)",
    "institutionName": "University of Moratuwa",
    "faculty": "Faculty of Information Technology",
    "qualificationAwarded": "Bachelor of Science Honours in Information Technology",
    "duration": "4 years",
    "campusOrLocation": "Katubedda, Moratuwa",
    "officialCoursePage": "https://uom.lk/honours-degree-bachelor-science-information-technology-programme",
    "notes": "The faculty describes the internal IT honours degree as a four-academic-year programme.",
    "sources": [
      {
        "label": "Faculty of Information Technology — undergraduate degree programme",
        "url": "https://uom.lk/honours-degree-bachelor-science-information-technology-programme"
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "information-technology-and-management--university-of-moratuwa",
    "courseTitle": "INFORMATION TECHNOLOGY & MANAGEMENT",
    "institutionName": "University of Moratuwa",
    "faculty": "Faculty of Information Technology",
    "qualificationAwarded": "Bachelor of Science Honours in Information Technology & Management",
    "duration": "4 years",
    "campusOrLocation": "Katubedda, Moratuwa",
    "officialCoursePage": "https://uom.lk/honours-degree-bachelor-science-information-technology-programme",
    "notes": "The faculty describes the internal IT & Management honours degree as a four-academic-year programme.",
    "sources": [
      {
        "label": "Faculty of Information Technology — undergraduate degree programme",
        "url": "https://uom.lk/honours-degree-bachelor-science-information-technology-programme"
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "engineering-em--university-of-moratuwa",
    "courseTitle": "ENGINEERING (EM)",
    "institutionName": "University of Moratuwa",
    "faculty": "Faculty of Engineering — Department of Earth Resources Engineering",
    "qualificationAwarded": "Bachelor of the Science of Engineering Honours in Earth Resources Engineering",
    "duration": "4 years",
    "campusOrLocation": "Katubedda, Moratuwa",
    "officialCoursePage": "https://uom.lk/eap/academicprograms",
    "notes": "The University's academic programme table maps Engineering (EM) to Earth Resources Engineering and lists a four-year duration.",
    "sources": [
      {
        "label": "University of Moratuwa — academic programmes",
        "url": "https://uom.lk/eap/academicprograms"
      },
      {
        "label": "Department of Earth Resources Engineering — undergraduate programmes",
        "url": "https://uom.lk/ere/undergraduate"
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "engineering-tm--university-of-moratuwa",
    "courseTitle": "ENGINEERING (TM)",
    "institutionName": "University of Moratuwa",
    "faculty": "Faculty of Engineering — Department of Textile and Apparel Engineering",
    "qualificationAwarded": "Bachelor of the Science of Engineering Honours in Textile & Apparel Engineering",
    "duration": "4 years",
    "campusOrLocation": "Katubedda, Moratuwa",
    "officialCoursePage": "https://uom.lk/eap/academicprograms",
    "notes": "The University's academic programme table maps Engineering (TM) to Textile & Apparel Engineering and lists a four-year duration.",
    "sources": [
      {
        "label": "University of Moratuwa — academic programmes",
        "url": "https://uom.lk/eap/academicprograms"
      },
      {
        "label": "Department of Textile and Apparel Engineering — undergraduate courses",
        "url": "https://uom.lk/textile/courses/undergraduate"
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "fashion-design-and-product-development--university-of-moratuwa",
    "courseTitle": "FASHION DESIGN & PRODUCT DEVELOPMENT",
    "institutionName": "University of Moratuwa",
    "faculty": "Faculty of Engineering — Department of Textile and Apparel Engineering",
    "qualificationAwarded": "Bachelor of Design Honours in Fashion Design & Product Development",
    "duration": "4 years",
    "campusOrLocation": "Katubedda, Moratuwa",
    "officialCoursePage": "https://uom.lk/eap/academicprograms",
    "notes": "The University's academic programme table lists the BDes Honours in Fashion Design & Product Development with a four-year duration.",
    "sources": [
      {
        "label": "University of Moratuwa — academic programmes",
        "url": "https://uom.lk/eap/academicprograms"
      },
      {
        "label": "Department of Textile and Apparel Engineering — B.Design",
        "url": "https://www.uom.lk/textile/courses/undergraduate/bdesign"
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "transport-management-and-logistics-engineering-tmle--university-of-moratuwa",
    "courseTitle": "TRANSPORT MANAGEMENT & LOGISTICS ENGINEERING (TMLE)",
    "institutionName": "University of Moratuwa",
    "faculty": "Faculty of Engineering — Department of Transport Management and Logistics Engineering",
    "qualificationAwarded": "Bachelor of the Science of Engineering Honours in Transport Management & Logistics Engineering",
    "duration": "4 years",
    "campusOrLocation": "Katubedda, Moratuwa",
    "officialCoursePage": "https://uom.lk/tmle/undergraduate-program",
    "notes": "The department's undergraduate programme page identifies the award and explicitly lists a four-year course duration.",
    "sources": [
      {
        "label": "Department of Transport Management & Logistics Engineering — undergraduate programme",
        "url": "https://uom.lk/tmle/undergraduate-program"
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
  },
  {
    "courseIdentityId": "business-science--university-of-moratuwa",
    "courseTitle": "BUSINESS SCIENCE",
    "institutionName": "University of Moratuwa",
    "faculty": "Faculty of Business",
    "qualificationAwarded": "Bachelor of Business Science Honours (BBScHons)",
    "duration": "4 years",
    "studyMode": "Full-time",
    "campusOrLocation": "Katubedda, Moratuwa",
    "officialCoursePage": "https://uom.lk/eap/academicprograms",
    "notes": "The University's academic programme listing states the BBScHons award and four-year duration. The 2025-intake performance criteria document describes eight semesters and industrial placement across four academic years.",
    "sources": [
      {
        "label": "University of Moratuwa — academic programmes",
        "url": "https://uom.lk/eap/academicprograms"
      },
      {
        "label": "Faculty of Business — BBScHons performance criteria (2025 intake)",
        "url": "https://uom.lk/sites/default/files/business/files/Performance%20Criteria%20Intake%202025%20for%20Website%2027-11-2025_0.pdf"
      }
    ],
    "reviewedAt": "2026-12-26",
    "review": "verified"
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
