/** Source-linked examples, not a mirror of a government database or a claim of admission. */
export const INSTITUTION_SOURCE_DATE = "2026-12-26";
type Source = {label: string; url: string};
export type InternationalInstitution = {id:string; name:string; country:string; source:Source; note:string; reviewedAt?:string};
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
  },
 ireland:{
  search:{label:"Education in Ireland higher education sector",url:"https://www.educationinireland.com/en/why-study-in-ireland/irish-higher-education-sector"},
  recognition:{label:"QQI Irish Register of Qualifications",url:"https://www.qqi.ie/what-we-do/the-qualifications-system/irish-register-of-qualifications"},
  note:"Check the qualification and awarding body in the national register, then contact the institution for the course and intake."
 },
 netherlands:{
  search:{label:"Study in NL Studyfinder",url:"https://www.studyinnl.org/dutch-education/studies"},
  recognition:{label:"NVAO accreditation organisation",url:"https://www.nvao.net/en/about-us"},
  note:"Consult the Dutch accreditation authority for the programme's current recognition information; verify admission conditions separately."
 },
 "new-zealand":{
  search:{label:"Study with New Zealand courses",url:"https://www.studywithnewzealand.govt.nz/en/study-options/courses-and-programmes"},
  recognition:{label:"NZQA education organisation search",url:"https://www.nzqa.govt.nz/providers/index.do"},
  note:"Check the provider and relevant qualification information with official sources and the institution."
 }

};
export const INTERNATIONAL_INSTITUTIONS:readonly InternationalInstitution[]=[
 {id:"warwick",name:"University of Warwick",country:"united-kingdom",source:{label:"Sri Lanka country admission guidance",url:"https://warwick.ac.uk/study/international/countryinformation/southasia/srilanka/"},note:"Check the undergraduate or foundation pathway and programme-specific conditions."},
 {id:"anu",name:"Australian National University",country:"australia",source:{label:"Sri Lankan GCE Advanced Level indicative requirements",url:"https://study.anu.edu.au/apply/international-applications/indicative-entry-requirement/sri-lankan-gce-advanced-level"},note:"Indicative scores do not guarantee admission; verify current programme prerequisites and language requirements."},
 {id:"alberta",name:"University of Alberta",country:"canada",source:{label:"International admission requirements",url:"https://www.ualberta.ca/en/admissions/how-to-apply/international-admission-requirements/index.html"},note:"Confirm required subjects, curriculum equivalencies and English proficiency for the chosen programme."},
 {id:"wisconsin",name:"University of Wisconsin–Madison",country:"united-states",source:{label:"International application guidance",url:"https://admissions.wisc.edu/international/"},note:"Check the first-year or transfer pathway, curriculum documents and deadlines."},
 {id:"bonn",name:"University of Bonn",country:"germany",source:{label:"Applications from international students",url:"https://www.uni-bonn.de/en/studying/application-admission-and-enrollment/applications-from-international-students"},note:"Confirm entrance qualification recognition, language requirements and degree-specific admission conditions."},
 {id:"ucl",name:"University College London",country:"united-kingdom",source:{label:"Sri Lanka qualification guidance",url:"https://www.ucl.ac.uk/study/international/region/south-asia/sri-lanka"},note:"Check the current entry year and the course-specific international qualification conditions."},
 {id:"bristol",name:"University of Bristol",country:"united-kingdom",source:{label:"Sri Lanka admissions guidance",url:"https://www.bristol.ac.uk/international/countries/sri-lanka.html"},note:"Confirm the relevant qualification route and whether a foundation or direct-entry pathway applies."},
 {id:"unsw",name:"UNSW Sydney",country:"australia",source:{label:"International entry requirements",url:"https://www.unsw.edu.au/study/how-to-apply/international/entry-requirements"},note:"Confirm accepted qualifications, course conditions, English requirements and application dates."},
 {id:"sydney",name:"University of Sydney",country:"australia",source:{label:"Official international entry score guide (PDF)",url:"https://www.sydney.edu.au/content/dam/corporate/documents/study/how-to-apply/usyd-international-guide-explanation-of-admission-scores.pdf.coredownload.pdf"},note:"This is a dated guide; verify the intake and individual degree conditions on the university's current admissions pages."},
 {id:"toronto",name:"University of Toronto",country:"canada",source:{label:"International high school requirements",url:"https://future.utoronto.ca/requirements-international-high-schools"},note:"Check the selected campus, programme prerequisites and applicable document deadlines."},
 {id:"mcgill",name:"McGill University",country:"canada",source:{label:"International high school admissions",url:"https://www.mcgill.ca/undergraduate-admissions/apply/requirements/international"},note:"Confirm the specific qualification route and programme-level requirements."},
 {id:"purdue",name:"Purdue University",country:"united-states",source:{label:"International high school curriculum requirements",url:"https://admissions.purdue.edu/become-student/international/"},note:"Check the documentation for your education system and the chosen programme."},
 {id:"michigan",name:"University of Michigan",country:"united-states",source:{label:"International undergraduate applicants",url:"https://admissions.umich.edu/apply/international-applicants"},note:"Read international application and qualification instructions; verify all relevant deadlines and costs directly."},
 {id:"rwth",name:"RWTH Aachen University",country:"germany",source:{label:"Bachelor selection procedure for non-EU/EEA applicants (PDF)",url:"https://www.rwth-aachen.de/global/show_document.asp?id=aaaaaaaaccfkzed"},note:"This source describes a specific selection procedure, not all degree or language requirements. Confirm the current full application conditions."},
 {id:"fu-berlin",name:"Freie Universität Berlin",country:"germany",source:{label:"Official application deadlines and qualification notes",url:"https://www.fu-berlin.de/en/studium/bewerbung/bewerbungsfristen/index.html"},note:"Check the appropriate degree type, intake, entrance qualification and preliminary review requirements."},

 {id:"edinburgh",name:"University of Edinburgh",country:"united-kingdom",source:{label:"Sri Lanka undergraduate entry guidance",url:"https://www.ed.ac.uk/studying/international/country/asia/south-asia/sri-lanka"},note:"Check the qualification route and individual programme. The source contains distinct qualification pathways; do not infer eligibility from one general statement."},
 {id:"manchester",name:"University of Manchester",country:"united-kingdom",source:{label:"Sri Lanka entry requirements",url:"https://www.manchester.ac.uk/study/international/country-specific-information/sri-lanka/entry-requirements/"},note:"Review country-specific entry guidance and confirm the exact programme conditions."},
 {id:"melbourne",name:"University of Melbourne",country:"australia",source:{label:"International undergraduate entry requirements",url:"https://study.unimelb.edu.au/how-to-apply/undergraduate-study/international-applications/entry-requirements"},note:"Confirm your recognised qualification, course prerequisites and language requirements."},
 {id:"monash",name:"Monash University",country:"australia",source:{label:"International undergraduate application guidance",url:"https://www.monash.edu/admissions/apply/international-ug"},note:"Check course-specific requirements and the applicable application pathway."},
 {id:"ubc",name:"University of British Columbia",country:"canada",source:{label:"Undergraduate application guidance",url:"https://you.ubc.ca/applying-ubc/how-to-apply/application"},note:"Check general and degree-specific requirements, language evidence and applicable dates."},
 {id:"waterloo",name:"University of Waterloo",country:"canada",source:{label:"Undergraduate application and document deadlines",url:"https://uwaterloo.ca/future-students/admissions/deadlines"},note:"Check your programme's deadline, supporting documents and any additional assessment."},
 {id:"asu",name:"Arizona State University",country:"united-states",source:{label:"International first-year admissions",url:"https://admission.asu.edu/apply/international/first-year"},note:"Verify country-specific qualification evidence and programme-level academic and language conditions."},
 {id:"illinois",name:"University of Illinois Urbana-Champaign",country:"united-states",source:{label:"International undergraduate requirements",url:"https://www.admissions.illinois.edu/international-requirements/"},note:"Confirm first-year international requirements and the selected programme's policy."},
 {id:"tum",name:"Technical University of Munich",country:"germany",source:{label:"International entrance qualification guidance",url:"https://www.tum.de/en/studies/application/application-info-portal/higher-education-entrance-qualification/international-higher-education-entrance-qualification"},note:"Check qualification comparability and any required additional documentation with TUM."},
 {id:"heidelberg",name:"Heidelberg University",country:"germany",source:{label:"International first-semester enrolment guidance",url:"https://www.uni-heidelberg.de/en/study/application-enrolment/enrolment/enrolment-in-the-1st-academic-semester-1?overlay=menu"},note:"After admission, follow the programme-specific enrolment instructions; confirm entry conditions separately."},
 {id:"trinity-dublin",name:"Trinity College Dublin",country:"ireland",source:{label:"Sri Lanka qualification guidance",url:"https://onprem.tcd.ie/study/country/sri-lanka/"},note:"Confirm the course-specific requirements and relevant direct or foundation entry route.",reviewedAt:"2026-12-28"},
 {id:"galway",name:"University of Galway",country:"ireland",source:{label:"International entry requirements",url:"https://www.universityofgalway.ie/global-galway/studyinireland/entryrequirements/"},note:"Confirm the academic qualification, language evidence and selected programme.",reviewedAt:"2026-12-28"},
 {id:"amsterdam",name:"University of Amsterdam",country:"netherlands",source:{label:"International qualification entry requirements",url:"https://www.uva.nl/en/education/admissions/entry-requirements-for-international-qualifications"},note:"Use the diploma finder and confirm the individual programme’s application and selection conditions.",reviewedAt:"2026-12-28"},
 {id:"delft",name:"TU Delft",country:"netherlands",source:{label:"Specific diploma requirements",url:"https://www.tudelft.nl/en/education/admission-and-application/bsc-international-diploma/admission-requirements/specific-diploma-requirements"},note:"Check the exact degree and diploma conditions; do not infer eligibility from another qualification.",reviewedAt:"2026-12-28"},
 {id:"auckland",name:"University of Auckland",country:"new-zealand",source:{label:"International entry requirements",url:"https://www.auckland.ac.nz/en/study/international-students/entry-requirements-international-students.html"},note:"Confirm academic and English requirements for your specific degree.",reviewedAt:"2026-12-28"},
 {id:"otago",name:"University of Otago",country:"new-zealand",source:{label:"International entrance requirements",url:"https://www.otago.ac.nz/future-students/entry-requirements/international-entrance-requirements"},note:"Check your entrance qualification and individual programme prerequisites.",reviewedAt:"2026-12-28"}

];
export function getInternationalInstitutions(country:string, query=""){
 const search=query.trim().toLocaleLowerCase("en");
 return INTERNATIONAL_INSTITUTIONS.filter(i=>i.country===country&&(!search||i.name.toLocaleLowerCase("en").includes(search)));
}
