export type GuideSource = { label: string; url: string };
export type InternationalGuide = {
  slug: string; name: string; region: string; introduction: string;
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
];
export const getInternationalGuide = (slug: string) => INTERNATIONAL_GUIDES.find(g => g.slug === slug);
