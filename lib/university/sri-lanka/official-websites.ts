/**
 * Official public websites confirmed on the institution's own pages.
 * Leave an institution out until a primary page states the URL.
 * Checked 2026-12-25.
 */
export type OfficialWebsite = {
  institutionId: string;
  url: string;
  sourceTitle: string;
  sourceUrl: string;
  checkedOn: string;
};

export const officialWebsites: OfficialWebsite[] = [
  {
    institutionId: "university-of-colombo",
    url: "https://cmb.ac.lk",
    sourceTitle: "University of Colombo — Websites",
    sourceUrl: "https://cmb.ac.lk/websites",
    checkedOn: "2026-12-25",
  },
  {
    institutionId: "sripalee-campus",
    url: "https://spc.cmb.ac.lk",
    sourceTitle: "University of Colombo — Websites (Sri Palee Campus)",
    sourceUrl: "https://cmb.ac.lk/websites",
    checkedOn: "2026-12-25",
  },
  {
    institutionId: "university-colombo-school-computing",
    url: "https://ucsc.cmb.ac.lk",
    sourceTitle: "University of Colombo — Websites (UCSC)",
    sourceUrl: "https://cmb.ac.lk/websites",
    checkedOn: "2026-12-25",
  },
  {
    institutionId: "university-of-peradeniya",
    url: "https://www.pdn.ac.lk/",
    sourceTitle: "University of Peradeniya home page",
    sourceUrl: "https://www.pdn.ac.lk/",
    checkedOn: "2026-12-25",
  },
  {
    institutionId: "university-of-moratuwa",
    url: "https://uom.lk/",
    sourceTitle: "University of Moratuwa — About the University",
    sourceUrl: "https://uom.lk/about-the-university",
    checkedOn: "2026-12-25",
  },
];

export function getOfficialWebsite(institutionId: string): OfficialWebsite | undefined {
  return officialWebsites.find((row) => row.institutionId === institutionId);
}
