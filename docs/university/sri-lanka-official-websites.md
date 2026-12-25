# Sri Lanka institution website verification

**Checked:** 25 December 2026  
**Scope:** Official website links for the 20 institutions already represented in the StackPick Sri Lanka directory.  
**Rule:** A URL is included only where it is listed by the Ministry of Higher Education or by the institution's own official parent-unit directory / official institutional page. No domains are guessed from abbreviations.

## Primary institutional directories

1. Ministry of Higher Education, Links to the Universities: https://newweb.mohe.gov.lk/?page_id=1683  
   This page lists the official websites for Colombo, Peradeniya, Sri Jayewardenepura, Kelaniya, Moratuwa, Jaffna, Ruhuna, Eastern, South Eastern, Rajarata, Sabaragamuwa, Wayamba, Visual & Performing Arts, Uva Wellassa and Vavuniya.
2. Ministry of Higher Education, Universities: https://newweb.mohe.gov.lk/?page_id=1600  
   This directory entry identifies Gampaha Wickramarachchi University of Indigenous Medicine and links to https://gwu.ac.lk/.
3. University of Colombo, Websites: https://cmb.ac.lk/websites/  
   The university's own directory lists Sri Palee Campus (https://spc.cmb.ac.lk/) and University of Colombo School of Computing (https://ucsc.cmb.ac.lk/).
4. Eastern University, Sri Lanka, official home page: https://www.esn.ac.lk/index.php/  
   The university page lists Trincomalee Campus and Swamy Vipulananda Institute of Aesthetic Studies with their respective Visit links. Their official websites are https://www.tc.esn.ac.lk/ and https://www.svias.esn.ac.lk/.

## Registry links and evidence

| Directory institution | Official website wired | Evidence source |
|---|---|---|
| University of Colombo | https://cmb.ac.lk/ | Ministry university links directory |
| University of Peradeniya | https://www.pdn.ac.lk/ | Ministry university links directory |
| University of Sri Jayewardenepura | https://www.sjp.ac.lk/ | Ministry university links directory |
| University of Kelaniya | https://www.kln.ac.lk/ | Ministry university links directory |
| University of Moratuwa | https://www.mrt.ac.lk/web/index.php | Ministry university links directory |
| University of Jaffna | https://www.jfn.ac.lk/ | Ministry university links directory |
| University of Ruhuna | https://www.ruh.ac.lk/ | Ministry university links directory |
| Eastern University, Sri Lanka | https://www.esn.ac.lk/ | Ministry university links directory |
| South Eastern University of Sri Lanka | https://www.seu.ac.lk/ | Ministry university links directory |
| Rajarata University of Sri Lanka | https://www.rjt.ac.lk/ | Ministry university links directory |
| Sabaragamuwa University of Sri Lanka | https://www.sab.ac.lk/ | Ministry university links directory |
| Wayamba University of Sri Lanka | https://www.wyb.ac.lk/ | Ministry university links directory |
| Uva Wellassa University of Sri Lanka | https://www.uwu.ac.lk/ | Ministry university links directory |
| University of the Visual & Performing Arts | https://www.vpa.ac.lk/ | Ministry university links directory |
| Gampaha Wickramarachchi University of Indigenous Medicine | https://gwu.ac.lk/ | Ministry university directory |
| University of Vavuniya, Sri Lanka | https://www.vau.ac.lk/ | Ministry university links directory |
| Sripalee Campus, University of Colombo | https://spc.cmb.ac.lk/ | University of Colombo websites directory |
| Trincomalee Campus, Eastern University | https://www.tc.esn.ac.lk/ | Eastern University official home page |
| University of Colombo School of Computing | https://ucsc.cmb.ac.lk/ | University of Colombo websites directory |
| Swamy Vipulananda Institute of Aesthetic Studies | https://www.svias.esn.ac.lk/ | Eastern University official home page |

## Verification limits

- **20/20 registry records now have an evidence-backed official website URL.**
- This verifies the URL's institutional association from official directories/pages, not continuous uptime or every subpage.
- The Ministry directory is the source of truth for the 15 university entries listed there; GWUIM comes from the Ministry's separate universities directory.
- The three campus/school/institute entries are verified through the official parent institution's own directory/page.
- Website links do not verify programme availability, admission requirements, Uni-Codes, cut-off values, scholarships, or current application deadlines.
- Recheck redirects and availability during release QA. If an official link changes, update the URL and evidence source together.

## Implementation

- lib/university/sri-lanka/institutions.ts stores officialWebsite and websiteSource for every directory record.
- /university/sri-lanka/universities now exposes a separate Official website link on each institution card.
- The profile routes and course identity data are unchanged.
