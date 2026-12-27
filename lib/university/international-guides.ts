export type GuideSource = { label: string; url: string };
export type InternationalGuide = {
  slug: string; name: string; region: string; introduction: string;
  reviewedAt?: string;
  steps: readonly { title: string; text: string; source: GuideSource }[];
  funding: GuideSource; search: GuideSource;
};
export const GUIDE_REVIEW_DATE = "2026-12-26";
export const INTERNATIONAL_GUIDES: readonly InternationalGuide[] = [
  {
    slug: "united-kingdom", name: "United Kingdom", region: "Europe",
    introduction: "Research undergraduate courses and confirm how your qualifications are assessed before submitting an application.",
    steps: [
      {title: "Find your undergraduate options", text: "Start with UCAS and compare subject, location and course structure. Use Discover Uni to explore official course information.", source: {label:"UCAS international student guidance", url:"https://www.ucas.com/international"}},
      {title: "Confirm international entry requirements", text: "Ask the selected institution about your specific qualifications, language evidence and any additional assessments. The requirements are course-specific.", source:{label:"Discover Uni international applicants",url:"https://discoveruni.gov.uk/international-applicants/"}},
      {title: "Confirm the application route", text: "UCAS is the usual undergraduate route; check the course and institution for the correct process, dates and supporting documents.", source:{label:"Discover Uni application guidance",url:"https://discoveruni.gov.uk/international-applicants/"}},
    ],
    search:{label:"Explore UCAS resources",url:"https://www.ucas.com/international"},
    funding:{label:"UCAS international undergraduate funding guide",url:"https://www.ucas.com/money-and-student-life/money/scholarships-grants-and-bursaries/eu-and-international-students"},
  },
  {
    slug:"australia",name:"Australia",region:"Oceania",
    introduction:"Explore courses and providers using the Australian Government's study resources, then verify entry requirements directly with your chosen provider.",
    steps:[
      {title:"Find courses and providers",text:"Use the official Study Australia directory to explore registered providers and compare study options.",source:{label:"Study Australia course search",url:"https://www.studyaustralia.gov.au/en/plan-your-studies/find-a-course"}},
      {title:"Check your qualification",text:"Read the provider's academic and language requirements. Request clarification about Sri Lankan or other international qualifications if needed.",source:{label:"Study Australia application guidance",url:"https://www.studyaustralia.gov.au/en/plan-your-studies/how-to-apply-to-study"}},
      {title:"Apply through the provider's stated process",text:"Follow the official application instructions for that course and intake. Confirm documents, dates and charges before applying.",source:{label:"Study Australia application guidance",url:"https://www.studyaustralia.gov.au/en/plan-your-studies/how-to-apply-to-study"}},
    ],
    search:{label:"Australian Government course search",url:"https://www.studyaustralia.gov.au/en/plan-your-studies/find-a-course"},
    funding:{label:"Study Australia scholarship guidance",url:"https://www.studyaustralia.gov.au/en/plan-your-studies/scholarships"},
  },
  {
    slug:"canada",name:"Canada",region:"North America",
    introduction:"Compare university programmes by province and subject using EduCanada; confirm details with each school.",
    steps:[
      {title:"Explore undergraduate programmes",text:"Use EduCanada's programme search to compare options and contact prospective institutions for current details.",source:{label:"EduCanada programme search",url:"https://www.educanada.ca/programs-programmes/template-gabarit/programsearch-rechercheprogramme.aspx?lang=eng"}},
      {title:"Check school-specific requirements",text:"Admission conditions, deadlines and application processes differ by school. Check your qualification and language evidence with the institution.",source:{label:"EduCanada application guidance",url:"https://www.educanada.ca/study-plan-etudes/before-avant/apply-school_canada_demande-ecole.aspx?lang=eng"}},
      {title:"Prepare the required evidence",text:"Confirm which academic records, translations and application documents the chosen school requires before you submit.",source:{label:"EduCanada application guidance",url:"https://www.educanada.ca/study-plan-etudes/before-avant/apply-school_canada_demande-ecole.aspx?lang=eng"}},
    ],
    search:{label:"EduCanada programmes and costs",url:"https://www.educanada.ca/programs-programmes/index.aspx?lang=eng"},
    funding:{label:"EduCanada scholarship search",url:"https://www.educanada.ca/scholarships-bourses/search-scholarships-rechercher-bourses.aspx?lang=eng"},
  },
  {
    slug:"united-states",name:"United States",region:"North America",
    introduction:"Research colleges according to academic fit, course options and personal needs using EducationUSA, then follow each institution's admission process.",
    steps:[
      {title:"Research undergraduate options",text:"Compare degree structures, academic programmes and student support rather than relying on a single ranking.",source:{label:"EducationUSA undergraduate research",url:"https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate"}},
      {title:"Confirm the requirements and dates",text:"Check each institution's published application instructions, academic evidence and any tests or other assessments. Do not assume that one policy applies everywhere.",source:{label:"EducationUSA research guidance",url:"https://educationusa.state.gov/your-5-steps-us-study/research-your-options"}},
      {title:"Plan funding alongside applications",text:"Compare the full cost of attendance and the institution's aid deadlines before committing to an option.",source:{label:"EducationUSA undergraduate funding",url:"https://educationusa.state.gov/your-5-steps-us-study/finance-your-studies/undergraduate"}},
    ],
    search:{label:"EducationUSA research resources",url:"https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate"},
    funding:{label:"EducationUSA funding guidance",url:"https://educationusa.state.gov/your-5-steps-us-study/finance-your-studies/undergraduate"},
  },
  {
    slug:"germany",name:"Germany",region:"Europe",
    introduction:"Explore bachelor's programmes using DAAD, and confirm whether your qualification meets the programme's entrance and language conditions.",
    steps:[
      {title:"Find degree programmes",text:"Search DAAD's programme resources and filter for bachelor's study and your preferred language.",source:{label:"DAAD degree programme guide",url:"https://www.daad.de/en/studying-in-germany/universities/the-right-degree-programme/"}},
      {title:"Check entrance qualifications",text:"Your school-leaving qualification and subject combination matter. Check the specific course with the institution; a general qualification statement is not an admission decision.",source:{label:"DAAD Sri Lanka bachelor studies",url:"https://www.daad-sri-lanka.org/en/bachelor-studies/"}},
      {title:"Confirm the application channel",text:"The application procedure depends on the institution and programme. Follow the official instructions and confirm deadlines.",source:{label:"DAAD application process",url:"https://www.daad.de/en/studying-in-germany/requirements/application-process/"}},
    ],
    search:{label:"DAAD study guide Germany",url:"https://www.daad.de/en/studying-in-germany/advisory-service/daad-study-guide-germany/"},
    funding:{label:"DAAD scholarship database",url:"https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/"},
  },
  {
    slug:"ireland",name:"Ireland",region:"Europe",reviewedAt:"2026-12-28",
    introduction:"Explore Ireland’s higher education sector and confirm the assessment of your qualifications with the institution offering the undergraduate programme.",
    steps:[
      {title:"Find recognised study options",text:"Explore the national education resource, then use the Irish Register of Qualifications to investigate the qualification and awarding body.",source:{label:"Irish higher education sector",url:"https://www.educationinireland.com/en/why-study-in-ireland/irish-higher-education-sector"}},
      {title:"Check entry and application details",text:"Ask the institution which academic evidence and English-language evidence apply to your course. Confirm its own application route, dates and documents.",source:{label:"Education in Ireland application guidance",url:"https://www.educationinireland.com/en/plan-your-study-abroad/the-application-process"}},
      {title:"Compare the total study cost",text:"Request a current fee quote for the course and intake. Research accommodation and other costs; do not rely on a general estimate.",source:{label:"Undergraduate tuition information",url:"https://www.educationinireland.com/en/plan-your-study-abroad/undergraduate-tuition-fees"}},
    ],
    search:{label:"Education in Ireland higher education sector",url:"https://www.educationinireland.com/en/why-study-in-ireland/irish-higher-education-sector"},
    funding:{label:"Trinity example: undergraduate scholarship guidance",url:"https://www.tcd.ie/study/international/scholarships/undergraduate/geug.php"},
  },
  {
    slug:"netherlands",name:"Netherlands",region:"Europe",reviewedAt:"2026-12-28",
    introduction:"Use Study in NL to research English-taught programmes and check the institution's entry requirements and registration instructions for your qualification.",
    steps:[
      {title:"Explore study programmes",text:"Filter the national Studyfinder by level and subject. Check the qualification awarded, language and curriculum directly with the institution.",source:{label:"Study in NL programme search",url:"https://www.studyinnl.org/dutch-education/studies"}},
      {title:"Verify diploma and language requirements",text:"The institution determines its admission requirements. Compare the requested diploma with your own qualification and ask about any programme-specific prerequisites.",source:{label:"Study in NL admission requirements",url:"https://www.studyinnl.org/plan-your-stay/admission-requirements"}},
      {title:"Check the application channel",text:"Many programmes use Studielink, but international applicants should confirm the applicable registration process and exact deadline with the institution.",source:{label:"Study in NL application guidance",url:"https://www.studyinnl.org/plan-your-stay/how-to-apply"}},
    ],
    search:{label:"Studyfinder",url:"https://www.studyinnl.org/dutch-education/studies"},
    funding:{label:"Study in NL scholarship guidance",url:"https://studyinnl.org/finances/scholarships"},
  },
  {
    slug:"new-zealand",name:"New Zealand",region:"Oceania",reviewedAt:"2026-12-28",
    introduction:"Research degree programmes using Education New Zealand’s study resources and confirm recognition, qualifications and the specific intake with the provider.",
    steps:[
      {title:"Explore courses and programmes",text:"Choose the level of study and relevant subject, then read the provider's official programme description.",source:{label:"Study with New Zealand course resources",url:"https://www.studywithnewzealand.govt.nz/en/study-options/courses-and-programmes"}},
      {title:"Check the provider and admission route",text:"Use the NZQA recognition search and ask the university about the academic and language requirements for your own qualification.",source:{label:"NZQA education organisation search",url:"https://www.nzqa.govt.nz/providers/index.do"}},
      {title:"Investigate funding and costs",text:"Research awards offered by individual providers, checking eligibility, study level and dates. Request current tuition and other cost details separately.",source:{label:"Study with New Zealand scholarships",url:"https://www.studywithnewzealand.govt.nz/en/plan-your-studies/scholarships"}},
    ],
    search:{label:"Study with New Zealand programme resources",url:"https://www.studywithnewzealand.govt.nz/en/study-options/courses-and-programmes"},
    funding:{label:"Study with New Zealand scholarship search",url:"https://www.studywithnewzealand.govt.nz/en/plan-your-studies/scholarships"},
  },

];
export const getInternationalGuide = (slug: string) => INTERNATIONAL_GUIDES.find(g => g.slug === slug);
