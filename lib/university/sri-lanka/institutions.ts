/**
 * UGC state HEI directory for Sri Lanka (admissions handbook 2025/2026 scope).
 * officialWebsite/websiteSource: MOHE/parent pages (2026-12-25).
 * location/province: MOHE address directory + parent pages.
 * identityNames: exact cutoff-extract strings for course linking.
 */

export type UGCInstitution = {
  id: string;
  name: string;
  abbreviation: string;
  kind: "university" | "campus" | "school" | "institute";
  officialWebsite: string;
  websiteSource: string;
  location: string;
  province: string;
  identityNames: string[];
};

export const sriLankaUGCInstitutions: UGCInstitution[] = [
  { id: "university-of-colombo", name: "University of Colombo", abbreviation: "CMB", kind: "university", officialWebsite: "https://cmb.ac.lk/", websiteSource: "https://newweb.mohe.gov.lk/?page_id=1683", location: "Colombo", province: "Western", identityNames: ["University of Colombo"] },
  { id: "university-of-peradeniya", name: "University of Peradeniya", abbreviation: "PDN", kind: "university", officialWebsite: "https://www.pdn.ac.lk/", websiteSource: "https://newweb.mohe.gov.lk/?page_id=1683", location: "Peradeniya", province: "Central", identityNames: ["University of Peradeniya"] },
  { id: "university-of-sri-jayewardenepura", name: "University of Sri Jayewardenepura", abbreviation: "SJP", kind: "university", officialWebsite: "https://www.sjp.ac.lk/", websiteSource: "https://newweb.mohe.gov.lk/?page_id=1683", location: "Nugegoda / Gangodawila", province: "Western", identityNames: ["University of Sri Jayewardenepura"] },
  { id: "university-of-kelaniya", name: "University of Kelaniya", abbreviation: "KLN", kind: "university", officialWebsite: "https://www.kln.ac.lk/", websiteSource: "https://newweb.mohe.gov.lk/?page_id=1683", location: "Kelaniya", province: "Western", identityNames: ["University of Kelaniya"] },
  { id: "university-of-moratuwa", name: "University of Moratuwa", abbreviation: "MRT", kind: "university", officialWebsite: "https://www.mrt.ac.lk/web/index.php", websiteSource: "https://newweb.mohe.gov.lk/?page_id=1683", location: "Katubedda, Moratuwa", province: "Western", identityNames: ["University of Moratuwa"] },
  { id: "university-of-jaffna", name: "University of Jaffna", abbreviation: "UJA", kind: "university", officialWebsite: "https://www.jfn.ac.lk/", websiteSource: "https://newweb.mohe.gov.lk/?page_id=1683", location: "Thirunelvely, Jaffna", province: "Northern", identityNames: ["University of Jaffna"] },
  { id: "university-of-ruhuna", name: "University of Ruhuna", abbreviation: "RUH", kind: "university", officialWebsite: "https://www.ruh.ac.lk/", websiteSource: "https://newweb.mohe.gov.lk/?page_id=1683", location: "Wellamadama, Matara", province: "Southern", identityNames: ["University of Ruhuna"] },
  { id: "eastern-university-sri-lanka", name: "Eastern University, Sri Lanka", abbreviation: "EUSL", kind: "university", officialWebsite: "https://www.esn.ac.lk/", websiteSource: "https://newweb.mohe.gov.lk/?page_id=1683", location: "Vantharumoolai, Chenkalady", province: "Eastern", identityNames: ["Eastern University, Sri Lanka"] },
  { id: "south-eastern-university-sri-lanka", name: "South Eastern University of Sri Lanka", abbreviation: "SEUSL", kind: "university", officialWebsite: "https://www.seu.ac.lk/", websiteSource: "https://newweb.mohe.gov.lk/?page_id=1683", location: "Oluvil", province: "Eastern", identityNames: ["South Eastern University of Sri Lanka"] },
  { id: "rajarata-university-sri-lanka", name: "Rajarata University of Sri Lanka", abbreviation: "RUSL", kind: "university", officialWebsite: "https://www.rjt.ac.lk/", websiteSource: "https://newweb.mohe.gov.lk/?page_id=1683", location: "Mihintale", province: "North Central", identityNames: ["Rajarata University of Sri Lanka"] },
  { id: "sabaragamuwa-university-sri-lanka", name: "Sabaragamuwa University of Sri Lanka", abbreviation: "SUSL", kind: "university", officialWebsite: "https://www.sab.ac.lk/", websiteSource: "https://newweb.mohe.gov.lk/?page_id=1683", location: "Belihuloya", province: "Sabaragamuwa", identityNames: ["Sabaragamuwa University of Sri Lanka"] },
  { id: "wayamba-university-sri-lanka", name: "Wayamba University of Sri Lanka", abbreviation: "WUSL", kind: "university", officialWebsite: "https://www.wyb.ac.lk/", websiteSource: "https://newweb.mohe.gov.lk/?page_id=1683", location: "Kuliyapitiya", province: "North Western", identityNames: ["Wayamba University of Sri Lanka"] },
  { id: "uva-wellassa-university-sri-lanka", name: "Uva Wellassa University of Sri Lanka", abbreviation: "UWU", kind: "university", officialWebsite: "https://www.uwu.ac.lk/", websiteSource: "https://newweb.mohe.gov.lk/?page_id=1683", location: "Badulla", province: "Uva", identityNames: ["Uva Wellassa University of Sri Lanka"] },
  { id: "university-visual-performing-arts", name: "University of the Visual & Performing Arts", abbreviation: "UVPA", kind: "university", officialWebsite: "https://www.vpa.ac.lk/", websiteSource: "https://newweb.mohe.gov.lk/?page_id=1683", location: "Colombo", province: "Western", identityNames: ["University of the Visual & Performing Arts"] },
  { id: "gampaha-wickramarachchi-university", name: "Gampaha Wickramarachchi University of Indigenous Medicine, Sri Lanka", abbreviation: "GWUIM", kind: "university", officialWebsite: "https://gwu.ac.lk/", websiteSource: "https://newweb.mohe.gov.lk/?page_id=1600", location: "Yakkala", province: "Western", identityNames: ["Gampaha Wickramarachchi University of Indigenous Medicine, Sri Lanka"] },
  { id: "university-of-vavuniya", name: "University of Vavuniya, Sri Lanka", abbreviation: "UOV", kind: "university", officialWebsite: "https://www.vau.ac.lk/", websiteSource: "https://newweb.mohe.gov.lk/?page_id=1683", location: "Vavuniya", province: "Northern", identityNames: ["University of Vavuniya, Sri Lanka"] },
  { id: "sripalee-campus", name: "Sripalee Campus, University of Colombo", abbreviation: "SP", kind: "campus", officialWebsite: "https://spc.cmb.ac.lk/", websiteSource: "https://cmb.ac.lk/websites/", location: "Horana", province: "Western", identityNames: ["Sripalee Campus, University of Colombo", "University of Colombo - Sri Palee Campus"] },
  { id: "trincomalee-campus", name: "Trincomalee Campus, Eastern University, Sri Lanka", abbreviation: "TRINCO", kind: "campus", officialWebsite: "https://www.tc.esn.ac.lk/", websiteSource: "https://www.esn.ac.lk/index.php/", location: "Trincomalee", province: "Eastern", identityNames: ["Trincomalee Campus, Eastern University, Sri Lanka"] },
  { id: "university-colombo-school-computing", name: "University of Colombo School of Computing", abbreviation: "UCSC", kind: "school", officialWebsite: "https://ucsc.cmb.ac.lk/", websiteSource: "https://cmb.ac.lk/websites/", location: "Colombo", province: "Western", identityNames: ["University of Colombo School of Computing"] },
  { id: "swamy-vipulananda-institute", name: "Swamy Vipulananda Institute of Aesthetic Studies, Eastern University, Sri Lanka", abbreviation: "SVIAS", kind: "institute", officialWebsite: "https://www.svias.esn.ac.lk/", websiteSource: "https://www.esn.ac.lk/index.php/", location: "Batticaloa", province: "Eastern", identityNames: ["Swamy Vipulananda Institute of Aesthetic Studies, Eastern University, Sri Lanka", "Swami Vipulananda Institute of Aesthetic Studies"] },
];
