import assert from "node:assert/strict";
import {TOOLS,toolPath} from "../lib/tools/catalog.ts";
const base=process.env.STACKPICK_TEST_URL||"http://127.0.0.1:3010";
const sitemap=await (await fetch(base+"/sitemap.xml")).text();
const paths=["/tools","/tools/software-finder","/tools/alternatives","/university/tools","/resources","/university/resources","/university/international/compare",...TOOLS.map(toolPath)];
for(const p of paths){
 const response=await fetch(base+p,{redirect:"manual"});assert.equal(response.status,200,p);
 const html=await response.text();
 assert.equal([...html.matchAll(/<h1[\s>]/g)].length,1,p+" H1");
 assert.ok(sitemap.includes(p+"</loc>"),p+" sitemap");
 if(p.startsWith("/university")){assert.match(html,/aria-label="Student navigation"/);assert.ok(!html.includes("districtCutoffs"));}
 if(TOOLS.some(t=>toolPath(t)===p))assert.match(html,/Your inputs/);
}
for(const p of ["/tools/unpublished-tool","/university/tools/unpublished-tool","/tools/gpa","/university/tools/hosting-cost"])assert.equal((await fetch(base+p,{redirect:"manual"})).status,404,p);
for(const t of TOOLS)assert.equal((await fetch(base+t.related,{redirect:"manual"})).status,200,t.related);
for(const file of ["software-evaluation.csv","subscription-inventory.csv","migration-checklist.md","degree-research.csv","study-schedule.csv","application-checklist.md","vendor-evidence-log.csv","degree-decision-matrix.csv"]){const res=await fetch(base+"/resources/"+file);assert.equal(res.status,200,file);assert.ok((await res.text()).length>50,file);}
console.log("27 toolkit routes, eight downloads, related guides, H1, sitemap, student shell and unknown/wrong-group 404s passed.");
