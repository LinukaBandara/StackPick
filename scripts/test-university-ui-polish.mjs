import { chromium } from "playwright-core";
import sparticuz from "@sparticuz/chromium";
import { AxeBuilder } from "@axe-core/playwright";
import fs from "node:fs/promises";
import assert from "node:assert/strict";
const base=process.env.TEST_BASE||"http://127.0.0.1:3129";
const label=process.env.AUDIT_LABEL||"after";
const dir=process.env.STACKPICK_UI_AUDIT_DIR||"/tmp/stackpick-ui-audit-"+label+"/";
await fs.mkdir(dir,{recursive:true});
const browser=await chromium.launch({executablePath:await sparticuz.executablePath(),args:sparticuz.args,headless:true});
const routes=["/university","/university/sri-lanka","/university/sri-lanka/find","/university/sri-lanka/courses","/university/sri-lanka/universities","/university/sri-lanka/compare","/university/sri-lanka/shortlist","/university/sri-lanka/requirements","/university/sri-lanka/guide","/university/sri-lanka/z-score","/university/sri-lanka/sources","/university/sri-lanka/history","/university/sri-lanka/languages","/university/sri-lanka/scholarships","/university/methodology","/university/international","/university/international/united-kingdom","/university/international/australia","/university/international/canada","/university/international/united-states","/university/international/germany","/university/sri-lanka/courses/quantity-surveying--university-of-moratuwa","/university/sri-lanka/universities/university-of-moratuwa"];
const notes=[];
async function check(p,name,shot=false,axe=false){
 await p.locator(".sp-edu h1").waitFor({state:"visible"});
 await p.evaluate(()=>document.fonts.ready);
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const res=await p.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth,over:[...document.querySelectorAll(".sp-edu input,.sp-edu button,.sp-edu select,.sp-edu h1,.sp-edu h2,.sp-edu .edu-card,.sp-edu nav,.sp-edu img")].filter(e=>{let r=e.getBoundingClientRect();return r.width>0&&(r.right>innerWidth+1||r.left< -1);}).slice(0,8).map(e=>[e.tagName,e.className?.baseVal??e.className,e.textContent?.slice(0,35)]),broken:[...document.querySelectorAll(".sp-edu img")].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src)}));
 if(axe){const a=await new AxeBuilder({page:p}).include(".sp-edu").withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();res.axe=a.violations.map(v=>({id:v.id,nodes:v.nodes.slice(0,5).map(n=>n.target)}));}
 if(shot)await p.screenshot({path:dir+name+".png",fullPage:false});
 notes.push({name,...res});if(res.scroll>res.client||res.broken.length||res.axe?.length)console.log(name,JSON.stringify(res));
}
for(const width of (label==="before"?[390,1440]:[320,390,768,1024,1440])){
 const ctx=await browser.newContext({viewport:{width,height:width<700?844:900},deviceScaleFactor:1});
 const p=await ctx.newPage();
 await p.addInitScript(()=>{localStorage.setItem("stackpick-consent-v1",JSON.stringify({analytics:false,savedAt:"test"}))});
 p.on("pageerror",e=>console.log("PAGE ERROR",width,e.message));
 for(const [idx,r] of routes.entries()){
  if(label==="before"&&![0,1,2,3,6,7,15,16].includes(idx))continue;
  const status=(await p.goto(base+r,{waitUntil:"domcontentloaded"}))?.status();
  if(status!==200){console.log("HTTP",width,r,status);continue;}
  const shot=[0,1,2,3,6,7,15,16].includes(idx)&&(width===390||width===1440);
  await check(p,width+"-"+(idx+"").padStart(2,"0"),shot,(width===320||width===1440)&&[0,1,2,3,7,15,16].includes(idx));
 }
 await p.goto(base+"/university/sri-lanka/find",{waitUntil:"networkidle"});
 await p.getByRole("button",{name:"Physical Science",exact:true}).click();
 await p.getByRole("button",{name:"Continue"}).click();
 await p.locator("#finder-subject-0").selectOption("Combined Mathematics");
 await p.locator("#finder-subject-1").selectOption("Physics");
 await p.locator("#finder-subject-2").selectOption("Chemistry");
 for(const i of [1,2,3])await p.getByRole("group",{name:"Subject "+i+" grade"}).getByRole("button",{name:"A",exact:true}).click();
 await check(p,width+"-finder-subjects",width===390||width===1440,width===320||width===1440);
 await p.getByRole("button",{name:"Continue"}).click();
 await p.getByLabel("Admission district").selectOption("Ratnapura");
 await p.getByLabel("Your official Z-score").fill("1.6500");
 await check(p,width+"-finder-score",width===390||width===1440,width===320||width===1440);
 await p.getByRole("button",{name:"Explore my degrees"}).click();
 await p.getByRole("heading",{name:/related degree listings/}).waitFor();
 await check(p,width+"-finder-results",width===390||width===1440,width===320||width===1440);
 await p.getByText("Compare official historical cutoffs",{exact:true}).first().click();
 await p.locator("li.edu-result-list-card").first().locator("input").nth(0).fill("1.5000");
 await p.locator("li.edu-result-list-card").first().locator("input").nth(1).fill("1.8000");
 await p.locator("li.edu-result-list-card").first().getByRole("checkbox").check();
 await check(p,width+"-finder-comparison",width===390||width===1440,width===320||width===1440);
 if(label!=="before"){
  assert.equal(await p.locator("li.edu-result-list-card").first().getByText("50%",{exact:true}).count(),1);
  const input=p.getByLabel("Search degrees or universities");
  await input.fill("NOT A REAL DEGREE TITLE XYZ");await p.getByText("No listings match this search.",{exact:false}).first().waitFor({timeout:5000});
  await input.fill("");
  await p.getByText("Compare official historical cutoffs",{exact:true}).first().click();
  assert.equal(await p.locator("li.edu-result-list-card").first().locator("input").nth(0).inputValue(),"1.5000");
  assert.equal(await p.locator("li.edu-result-list-card").first().getByRole("checkbox").isChecked(),true);
  await p.locator(".edu-nav-menu summary").click();await p.keyboard.press("Escape");
  assert.equal(await p.locator(".edu-nav-menu").getAttribute("open"),null);
  await p.getByRole("button",{name:"Edit results"}).click();await p.getByRole("button",{name:"Continue"}).click();
  await p.locator("#finder-subject-0").selectOption("Higher Mathematics");
  assert.equal(await p.getByRole("button",{name:"Continue"}).isEnabled(),false);
 }
 await ctx.close();
}
await fs.writeFile(dir+"audit.json",JSON.stringify(notes,null,2));await browser.close();
assert.equal(notes.length,label==="before"?24:135);
assert.equal(notes.filter(x=>x.scroll>x.client||x.broken.length||x.axe?.length).length,0,"Responsive overflow, broken image or axe violations");
console.log("Checked",notes.length,"states");
