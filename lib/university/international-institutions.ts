/** Source-linked examples, not a mirror of a government database or a claim of admission. */
export const INSTITUTION_SOURCE_DATE = "2026-12-26";
type Source = {label: string; url: string};
export type InternationalInstitution = {id:string; name:string; country:string; source:Source; note:string};
export type DirectoryAuthority = {search:Source; recognition:Source; note:string};
export const DIRECTORY_AUTHORITIES:Record<string,DirectoryAuthority>={
 "united-kingdom":{
  search:{label:"UCAS international study resources",url:"https://www.ucas.com/international"},
  recognition:{label:"UK Government degree recognition guidance",url:"https://www.gov.uk/check-university-award-degree"},
  note:"Check the actual degree-awarding body, not just the teaching institution. The official recognition route differs across UK nations."
 },
 australia:{
  search:{label:"Study Australia course search",url:"https://www.studyaustralia.gov.au/en/plan-your-studies/find-a-course"},
  recognition:{label:"TEQSA provider and accreditation checks",url:"https://www.teqsa.gov.au/students/checking-provider-registration-or-course-accreditation"},
  note:"Confirm provider registration and, for international study, the relevant CRICOS registration. A provider may accredit its own courses."
 },
 canada:{
  search:{label:"EduCanada programme search",url:"https://www.educanada.ca/programs-programmes/template-gabarit/programsearch-rechercheprogramme.aspx?lang=eng"},
  recognition:{label:"CICIC institution directory",url:"https://www.cicic.ca/868/find_an_educational_institution.canada"},
  note:"Use the provincial or territorial recognition information and confirm the programme and current intake directly with the school."
 },
 "united-states":{
  search:{label:"NCES College Navigator",url:"https://nces.ed.gov/collegenavigator/"},
  recognition:{label:"U.S. Department of Education accreditation database",url:"https://ope.ed.gov/dapip/"},
  note:"Check current accreditation with the relevant accreditor and institution. Database listings do not constitute endorsement."
 },
 germany:{
  search:{label:"HRK Higher Education Compass degree search",url:"https://www.hochschulkompass.de/en/degree-programmes/study-in-germany-search.html"},
  recognition:{label:"Higher Education Compass source and coverage",url:"https://www.hochschulkompass.de/en/about-us.html"},
  note:"Use the HRK resource for public and state-recognised institutions, then confirm programme-level admission conditions with the university."
 }
};
export const INTERNATIONAL_INSTITUTIONS:readonly InternationalInstitution[]=[
 {id:"edinburgh",name:"University of Edinburgh",country:"united-kingdom",source:{label:"Sri Lanka undergraduate entry guidance",url:"https://www.ed.ac.uk/studying/international/country/asia/south-asia/sri-lanka"},note:"Check the qualification route and individual programme. The source contains distinct qualification pathways; do not infer eligibility from one general statement."},
 {id:"manchester",name:"University of Manchester",country:"united-kingdom",source:{label:"Sri Lanka entry requirements",url:"https://www.manchester.ac.uk/study/international/country-specific-information/sri-lanka/entry-requirements/"},note:"Review country-specific entry guidance and confirm the exact programme conditions."},
 {id:"melbourne",name:"University of Melbourne",country:"australia",source:{label:"International undergraduate entry requirements",url:"https://study.unimelb.edu.au/how-to-apply/undergraduate-study/international-applications/entry-requirements"},note:"Confirm your recognised qualification, course prerequisites and language requirements."},
 {id:"monash",name:"Monash University",country:"australia",source:{label:"International undergraduate application guidance",url:"https://www.monash.edu/admissions/apply/international-ug"},note:"Check course-specific requirements and the applicable application pathway."},
 {id:"ubc",name:"University of British Columbia",country:"canada",source:{label:"Undergraduate application guidance",url:"https://you.ubc.ca/applying-ubc/how-to-apply/application"},note:"Check general and degree-specific requirements, language evidence and applicable dates."},
 {id:"waterloo",name:"University of Waterloo",country:"canada",source:{label:"Undergraduate application and document deadlines",url:"https://uwaterloo.ca/future-students/admissions/deadlines"},note:"Check your programme's deadline, supporting documents and any additional assessment."},
 {id:"asu",name:"Arizona State University",country:"united-states",source:{label:"International first-year admissions",url:"https://admission.asu.edu/apply/international/first-year"},note:"Verify country-specific qualification evidence and programme-level academic and language conditions."},
 {id:"illinois",name:"University of Illinois Urbana-Champaign",country:"united-states",source:{label:"International undergraduate requirements",url:"https://www.admissions.illinois.edu/international-requirements/"},note:"Confirm first-year international requirements and the selected programme's policy."},
 {id:"tum",name:"Technical University of Munich",country:"germany",source:{label:"International entrance qualification guidance",url:"https://www.tum.de/en/studies/application/application-info-portal/higher-education-entrance-qualification/international-higher-education-entrance-qualification"},note:"Check qualification comparability and any required additional documentation with TUM."},
 {id:"heidelberg",name:"Heidelberg University",country:"germany",source:{label:"International first-semester enrolment guidance",url:"https://www.uni-heidelberg.de/en/study/application-enrolment/enrolment/enrolment-in-the-1st-academic-semester-1?overlay=menu"},note:"After admission, follow the programme-specific enrolment instructions; confirm entry conditions separately."}
];
export function getInternationalInstitutions(country:string, query=""){
 const search=query.trim().toLocaleLowerCase("en");
 return INTERNATIONAL_INSTITUTIONS.filter(i=>i.country===country&&(!search||i.name.toLocaleLowerCase("en").includes(search)));
}
