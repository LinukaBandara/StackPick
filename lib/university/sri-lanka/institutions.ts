export type UGCInstitution = {
  id: string;
  name: string;
  abbreviation: string;
  kind: "university" | "campus" | "school" | "institute";
};

export const sriLankaUGCInstitutions: UGCInstitution[] = [
  { id: "university-of-colombo", name: "University of Colombo", abbreviation: "CMB", kind: "university" },
  { id: "university-of-peradeniya", name: "University of Peradeniya", abbreviation: "PDN", kind: "university" },
  { id: "university-of-sri-jayewardenepura", name: "University of Sri Jayewardenepura", abbreviation: "SJP", kind: "university" },
  { id: "university-of-kelaniya", name: "University of Kelaniya", abbreviation: "KLN", kind: "university" },
  { id: "university-of-moratuwa", name: "University of Moratuwa", abbreviation: "MRT", kind: "university" },
  { id: "university-of-jaffna", name: "University of Jaffna", abbreviation: "UJA", kind: "university" },
  { id: "university-of-ruhuna", name: "University of Ruhuna", abbreviation: "RUH", kind: "university" },
  { id: "eastern-university-sri-lanka", name: "Eastern University, Sri Lanka", abbreviation: "EUSL", kind: "university" },
  { id: "south-eastern-university-sri-lanka", name: "South Eastern University of Sri Lanka", abbreviation: "SEUSL", kind: "university" },
  { id: "rajarata-university-sri-lanka", name: "Rajarata University of Sri Lanka", abbreviation: "RUSL", kind: "university" },
  { id: "sabaragamuwa-university-sri-lanka", name: "Sabaragamuwa University of Sri Lanka", abbreviation: "SUSL", kind: "university" },
  { id: "wayamba-university-sri-lanka", name: "Wayamba University of Sri Lanka", abbreviation: "WUSL", kind: "university" },
  { id: "uva-wellassa-university-sri-lanka", name: "Uva Wellassa University of Sri Lanka", abbreviation: "UWU", kind: "university" },
  { id: "university-visual-performing-arts", name: "University of the Visual & Performing Arts", abbreviation: "UVPA", kind: "university" },
  { id: "gampaha-wickramarachchi-university", name: "Gampaha Wickramarachchi University of Indigenous Medicine, Sri Lanka", abbreviation: "GWUIM", kind: "university" },
  { id: "university-of-vavuniya", name: "University of Vavuniya, Sri Lanka", abbreviation: "UOV", kind: "university" },
  { id: "sripalee-campus", name: "Sripalee Campus, University of Colombo", abbreviation: "SP", kind: "campus" },
  { id: "trincomalee-campus", name: "Trincomalee Campus, Eastern University, Sri Lanka", abbreviation: "TRINCO", kind: "campus" },
  { id: "university-colombo-school-computing", name: "University of Colombo School of Computing", abbreviation: "UCSC", kind: "school" },
  { id: "swamy-vipulananda-institute", name: "Swamy Vipulananda Institute of Aesthetic Studies, Eastern University, Sri Lanka", abbreviation: "SVIAS", kind: "institute" },
];
