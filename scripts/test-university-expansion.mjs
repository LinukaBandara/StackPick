import assert from "node:assert/strict";
import { CHECKER_COPY, LOCALIZED_RESULTS, normalizeCheckerLanguage } from "../lib/university/sri-lanka/checker-language.ts";
import { checkBasicMinimums } from "../lib/university/sri-lanka/basic-minimums.ts";
import {readFileSync} from "node:fs";
import {INTERNATIONAL_GUIDES,getInternationalGuide} from "../lib/university/international-guides.ts";
import {compareHistoricalScore,parseScore} from "../lib/university/sri-lanka/historical-comparison.ts";
assert.equal(INTERNATIONAL_GUIDES.length,8);
assert.equal(new Set(INTERNATIONAL_GUIDES.map(g=>g.slug)).size,8);
assert.equal(getInternationalGuide("unknown"),undefined);
for(const g of INTERNATIONAL_GUIDES){
 assert.ok(g.steps.length>=3);
 for(const source of [g.search,g.funding,...g.steps.map(s=>s.source)]){
  assert.ok(source.label.length>0);assert.equal(new URL(source.url).protocol,"https:");
 }
}
assert.equal(parseScore("1.0001"),10001);
assert.equal(parseScore("-0.0001"),-1);
assert.equal(parseScore(" 0 "),0);
for(const invalid of ["","NaN","Infinity","1e0","1.00001","2a","--1","NQC","0x10"])assert.equal(parseScore(invalid),null);
assert.deepEqual(compareHistoricalScore("1.01","1.0100"),{status:"equal",difference:0});
assert.deepEqual(compareHistoricalScore("1.0001","1"),{status:"above",difference:0.0001});
assert.deepEqual(compareHistoricalScore("-0.0001","0"),{status:"below",difference:-0.0001});
assert.deepEqual(compareHistoricalScore("1.2","nqc"),{status:"nqc"});
assert.deepEqual(compareHistoricalScore("1.2",""),{status:"invalid"});
assert.deepEqual(compareHistoricalScore("1.2","x"),{status:"invalid"});
const client=readFileSync("app/university/sri-lanka/z-score/ManualComparison.tsx","utf8");
assert.doesNotMatch(client,/fetch\(|sendBeacon\(|localStorage|sessionStorage|gtag\(|ugc-cutoffs/);
assert.match(readFileSync("app/university/sri-lanka/cutoffs/page.tsx","utf8"),/notFound\(\)/);
console.log("International source registry and exact historical comparison tests passed.");

assert.equal(normalizeCheckerLanguage("si"),"si");
assert.equal(normalizeCheckerLanguage("ta"),"ta");
assert.equal(normalizeCheckerLanguage(["ta"]),"en");
assert.equal(normalizeCheckerLanguage("invalid"),"en");
const keys=Object.keys(CHECKER_COPY.en).sort();
for(const lang of ["si","ta"]){
 assert.deepEqual(Object.keys(CHECKER_COPY[lang]).sort(),keys);
 assert.ok(Object.values(CHECKER_COPY[lang]).every(v=>typeof v==="string"&&v.length>0));
}
const ids=new Set();
for(const subjects of ["yes","no","unsure"])for(const attempts of ["1","2","3","4"])for(const paper of ["yes","no","unsure"])for(const previous of ["yes","no","unsure",""]){
 const result=checkBasicMinimums(subjects,attempts,paper,previous);
 if(!result)continue;
 ids.add(result.id);
 for(const lang of ["si","ta"]){
  const translation=LOCALIZED_RESULTS[lang][result.id];
  assert.ok(translation?.title&&translation?.body);
 }
}
assert.equal(ids.size,7);
for(const lang of ["si","ta"])assert.deepEqual(Object.keys(LOCALIZED_RESULTS[lang]).sort(),[...ids].sort());
console.log("All seven eligibility result states have complete multilingual copy.");

import { DIRECTORY_AUTHORITIES, INTERNATIONAL_INSTITUTIONS, getInternationalInstitutions } from "../lib/university/international-institutions.ts";
assert.equal(INTERNATIONAL_INSTITUTIONS.length,31);
assert.equal(new Set(INTERNATIONAL_INSTITUTIONS.map(i=>i.id)).size,31);
assert.deepEqual(Object.keys(DIRECTORY_AUTHORITIES).sort(),INTERNATIONAL_GUIDES.map(g=>g.slug).sort());
for(const guide of INTERNATIONAL_GUIDES){
 const authority=DIRECTORY_AUTHORITIES[guide.slug];
 assert.equal(new URL(authority.search.url).protocol,"https:");
 assert.equal(new URL(authority.recognition.url).protocol,"https:");
 assert.equal(getInternationalInstitutions(guide.slug).length,["ireland","netherlands","new-zealand"].includes(guide.slug)?2:5);
 assert.equal(getInternationalInstitutions(guide.slug,"not found").length,0);
}
assert.equal(getInternationalInstitutions("canada"," waterloo ")[0].id,"waterloo");
assert.equal(getInternationalInstitutions("unknown").length,0);
console.log("International institution directory and source registry tests passed.");

import {summarizeHistory} from "../lib/university/sri-lanka/history-workspace.ts";
const availableYears=["2025/2026","2024/2025","2023/2024"];
const observations=[{year:"2024/2025",value:"NQC",confirmed:true},{year:"2025/2026",value:"1.0001",confirmed:true}];
assert.deepEqual(summarizeHistory("1.0000",observations,availableYears),[
 {year:"2025/2026",value:"1.0001",status:"below",difference:-.0001},
 {year:"2024/2025",value:"NQC",status:"nqc"}
]);
assert.equal(summarizeHistory("1",[{...observations[0],confirmed:false},observations[1]],availableYears),null);
assert.equal(summarizeHistory("1",[observations[0],observations[0]],availableYears),null);
assert.equal(summarizeHistory("1",observations,["2025/2026"]),null);
assert.equal(summarizeHistory("1",[{...observations[0],value:"invalid"},observations[1]],availableYears),null);
assert.equal(summarizeHistory("NaN",observations,availableYears),null);
assert.equal(summarizeHistory("1",observations.slice(0,1),availableYears),null);
const historyClient=readFileSync("app/university/sri-lanka/history/HistoryWorkspace.tsx","utf8");
assert.doesNotMatch(historyClient,/fetch\(|sendBeacon\(|localStorage|sessionStorage|gtag\(|ugc-cutoffs/);
const historicalSources=JSON.parse(readFileSync("data/university/sri-lanka/historical-sources.json","utf8"));
assert.equal(new Set(historicalSources.map(s=>s.year)).size,historicalSources.length);
for(const s of historicalSources.filter(s=>s.url)){assert.equal(new URL(s.url).hostname,"www.ugc.ac.lk");assert.ok(s.scope);}
console.log("Multi-year history: arithmetic, duplicate/unavailable cycles, NQC, privacy and source registry passed.");

import {HISTORY_COPY,scopeText} from "../lib/university/sri-lanka/history-language.ts";
for(const lang of ["si","ta"]){
 assert.deepEqual(Object.keys(HISTORY_COPY[lang]).sort(),Object.keys(HISTORY_COPY.en).sort());
 assert.ok(Object.values(HISTORY_COPY[lang]).every(v=>typeof v==="string"&&v.length>0));
 assert.notEqual(scopeText("2017/2018","scanned",lang),"scanned");
 assert.notEqual(scopeText("2019/2020","new syllabus only",lang),"new syllabus only");
}
console.log("History workspace language schema and edition notes passed.");
import {ARCHIVE_COPY} from "../lib/university/sri-lanka/archive-language.ts";
for(const lang of ["si","ta"]){
 assert.deepEqual(Object.keys(ARCHIVE_COPY[lang]).sort(),Object.keys(ARCHIVE_COPY.en).sort());
 assert.ok(Object.values(ARCHIVE_COPY[lang]).every(v=>typeof v==="string"&&v.length>0));
}

import {compareCutoff,cutoffState,filterCutoffs,cutoffPreviewEnabled} from "../lib/university/sri-lanka/cutoff-preview.ts";
assert.equal(cutoffPreviewEnabled({NODE_ENV:"production"}),false);
assert.equal(cutoffPreviewEnabled({NODE_ENV:"production",STACKPICK_CUTOFF_PREVIEW:"0"}),false);
assert.equal(cutoffPreviewEnabled({NODE_ENV:"production",STACKPICK_CUTOFF_PREVIEW:"1"}),true);
assert.equal(cutoffPreviewEnabled({NODE_ENV:"development"}),true);
const fixture=[{id:"a",course:"Synthetic A",university:"Synthetic University",allIslandMerit:false,aptitudeTest:false,districtCutoffs:{Colombo:1.0001},nqcDistricts:[],sourcePage:1},{id:"b",course:"Synthetic B",university:"Synthetic University",allIslandMerit:false,aptitudeTest:false,districtCutoffs:{Colombo:null},nqcDistricts:["Colombo"],sourcePage:1}];
assert.deepEqual(compareCutoff("1.0000",1.0001),{relation:"below",difference:-.0001});
assert.equal(compareCutoff("1e0",1),null);
assert.equal(cutoffState(fixture[1],"Colombo").kind,"nqc");
assert.equal(cutoffState(fixture[1],"Galle").kind,"missing");
const filters={query:"",district:"Colombo",institution:"all",state:"all",sort:"name",score:""};
assert.equal(filterCutoffs(fixture,{...filters,state:"nqc"}).length,1);
assert.equal(filterCutoffs(fixture,{...filters,state:"at-or-above",score:"1.0000"}).length,0);
assert.equal(filterCutoffs(fixture,{...filters,state:"at-or-above",score:"1.0001"}).length,1);
assert.equal(filterCutoffs(fixture,{...filters,state:"at-or-above",score:"invalid"}).length,0);
assert.doesNotMatch(readFileSync("app/university/sri-lanka/cutoffs/CutoffExplorer.tsx","utf8"),/sendBeacon\(|localStorage|sessionStorage|gtag\(|ugc-cutoffs|districtCutoffs/);
console.log("Cutoff opt-in preview, precise arithmetic, distinct NQC and privacy tests passed.");

import {describeHistory} from "../lib/university/sri-lanka/history-workspace.ts";
const ten=historicalSources.map((s,i)=>({year:s.year,value:i===9?"NQC":(i/10).toFixed(4),confirmed:true}));
const years=ten.map(e=>e.year);
assert.equal(summarizeHistory("1",ten,years).length,10);
assert.deepEqual(describeHistory("1",ten,years),{numeric:9,nqc:1,min:0,max:.8,median:.4});
assert.deepEqual(describeHistory("1",ten.slice(0,2).map(e=>({...e,value:"NQC"})),years),{numeric:0,nqc:2,min:null,max:null,median:null});
assert.equal(describeHistory("1",ten.map(e=>({...e,confirmed:false})),years),null);
assert.deepEqual(describeHistory("1",[{year:years[0],value:"-0.0001",confirmed:true},{year:years[1],value:"0.0000",confirmed:true}],years),{numeric:2,nqc:0,min:-.0001,max:0,median:-.00005});
console.log("Ten-cycle comparison and exact descriptive summaries passed.");

import {parseHistoryPaste} from "../lib/university/sri-lanka/history-workspace.ts";
assert.deepEqual(parseHistoryPaste("2024/2025,nqc\n2025/2026,1.0001",years),[
 {year:"2025/2026",value:"1.0001",confirmed:false},{year:"2024/2025",value:"NQC",confirmed:false}]);
for(const bad of ["2025/2026,1","2025/2026,1\n2025/2026,2","2025/2026,1\n2024/2025,NaN","2025/2026,1\n2024/2025,1,2","2025/2026,1\n2030/2031,1"]){
 assert.equal(parseHistoryPaste(bad,years),null);
}
console.log("Private historic bulk paste validation passed.");

const primaryPage=readFileSync("app/university/sri-lanka/page.tsx","utf8");
assert.match(primaryPage,/Find my university matches/);
assert.doesNotMatch(primaryPage,/href: "\/university\/sri-lanka\/history"/);
assert.doesNotMatch(readFileSync("components/university/SriLankaNav.tsx","utf8"),/label: "Multi-year comparison"/);
console.log("Current-cycle scope: optional archive retained, multi-year workflow removed from primary navigation.");

import {matchCutoffs,validateMatchInput} from "../lib/university/sri-lanka/cutoff-match.ts";
const result=matchCutoffs(fixture,{district:"Colombo",score:"1.0001",interest:""});
assert.deepEqual(result,{total:2,numeric:1,matched:1,nqc:1,missing:0,percentage:100,examples:[{id:"a",course:"Synthetic A",university:"Synthetic University",aptitudeTest:false,allIslandMerit:false}],belowExamples:[],unavailableExamples:[{id:"b",course:"Synthetic B",university:"Synthetic University",aptitudeTest:false,allIslandMerit:false}]});
assert.equal(matchCutoffs(fixture,{district:"Colombo",score:"1.0000",interest:""}).percentage,0);
assert.equal(matchCutoffs(fixture,{district:"Colombo",score:"1",interest:"Synthetic B"}).percentage,null);
assert.equal(validateMatchInput({district:"Colombo",score:"1e0",interest:""},["Colombo"]),null);
assert.equal(validateMatchInput({district:"Colombo",score:"1",interest:"",name:"student"},["Colombo"]),null);
assert.equal(validateMatchInput({district:"Unknown",score:"1",interest:""},["Colombo"]),null);
assert.equal(validateMatchInput({district:"Colombo",score:"1.0001",interest:""},["Colombo"]).score,"1.0001");
console.log("Server match counts, NQC denominator, input validation and restricted response tests passed.");

import {gradeCheck,gradePassStatus} from "../lib/university/sri-lanka/grade-check.ts";
assert.equal(gradePassStatus(["A","B",""],"yes"),"");
assert.equal(gradePassStatus(["A","F","S"],"yes"),"no");
assert.equal(gradePassStatus(["A","B","S"],"unsure"),"unsure");
assert.equal(gradeCheck(["A","B","S"],"yes","1","yes","").id,"met");
assert.equal(gradeCheck(["A","F","S"],"yes","1","yes","").id,"subjects-not-met");
assert.equal(gradeCheck(["A","B","S"],"yes","2","no","yes").id,"paper-previous");
assert.equal(gradeCheck(["A","B","S"],"yes","4","yes","").id,"attempt-limit");
assert.equal(gradeCheck(["A","B","S"],"yes","2","no",""),null);
assert.doesNotMatch(readFileSync("app/university/sri-lanka/cutoffs/LocalGradeCheck.tsx","utf8"),/fetch\(|sendBeacon\(|localStorage|sessionStorage|gtag\(/);
console.log("Local grade minimums, incomplete and prior-attempt tests passed.");
const actualData=JSON.parse(readFileSync("data/university/sri-lanka/ugc-cutoffs-2025-2026.json","utf8"));
const actualRows=actualData.courses.map((c,i)=>({...c,id:String(i),sourcePage:1}));
for(const district of actualData.districts){
 const numeric=actualRows.filter(c=>typeof c.districtCutoffs[district]==="number").length;
 for(const score of ["-9.9999","0.0000","1.5000","9.9999"]){
  const expected=actualRows.filter(c=>typeof c.districtCutoffs[district]==="number"&&Number(score)>=c.districtCutoffs[district]).length;
  const actual=matchCutoffs(actualRows,{district,score,interest:""});
  assert.equal(actual.numeric,numeric);
  assert.equal(actual.matched,expected);
  assert.equal(actual.total,actual.numeric+actual.nqc+actual.missing);
  assert.equal(actual.percentage,numeric?Math.round(expected/numeric*1000)/10:null);
  assert.ok(actual.examples.length<=12);
  assert.equal(actual.belowExamples.length,Math.min(12,numeric-expected));
  assert.equal(actual.unavailableExamples.length,Math.min(12,actual.nqc+actual.missing));
  for(const card of [...actual.examples,...actual.belowExamples,...actual.unavailableExamples])assert.deepEqual(Object.keys(card).sort(),["allIslandMerit","aptitudeTest","course","id","university"]);
 }
}
console.log("All 25 districts, 100 actual-data comparison scenarios, and result projection checks passed.");

import {MATCH_COPY,matchText,matchDistrict} from "../lib/university/sri-lanka/match-language.ts";
for(const [key,pair] of Object.entries(MATCH_COPY)){
 assert.equal(pair.length,2);
 const tokens=s=>[...s.matchAll(/\{(\w+)\}/g)].map(x=>x[1]).sort();
 for(const localized of pair){assert.ok(localized.trim());assert.deepEqual(tokens(localized),tokens(key),key);}
 if(!key.includes("{"))assert.equal(matchText("en",key),key);
}
for(const d of actualData.districts){
 assert.ok(Object.hasOwn(MATCH_COPY,d));
 assert.equal(matchDistrict("en",d),d);
 assert.notEqual(matchDistrict("si",d),d);
 assert.notEqual(matchDistrict("ta",d),d);
}
assert.equal(matchText("si","Step {step} of {total}",{step:2,total:4}),"පියවර 2 / 4");
assert.equal(matchText("ta","{matched} of {numeric} numeric records",{matched:189,numeric:248}),"248 எண் பதிவுகளில் 189");
console.log("Guided match language completeness, placeholders, and 25 canonical district label mappings passed.");
import {createPreviewBudget} from "../lib/university/sri-lanka/preview-budget.ts";
const budget=createPreviewBudget(2,1000);
assert.equal(budget(0).allowed,true);
assert.equal(budget(1).allowed,true);
assert.deepEqual(budget(2),{allowed:false,retryAfter:1});
assert.equal(budget(1000).allowed,true);
assert.throws(()=>createPreviewBudget(0));
console.log("Bounded preview request budget passes limit/reset checks.");

import {PLANNER_COPY,filterPlannerCourses,toggleComparison,toggleResearchCheck,CHECKS} from "../lib/university/sri-lanka/pathway-planner.ts";
const plannerFixture=[
 {id:"a",courseTitle:"Computing",institutionName:"University A",aptitudeTest:false,evidence:{review:"verified",faculty:"Science"}},
 {id:"b",courseTitle:"Computing",institutionName:"University B",aptitudeTest:true,evidence:{review:"partial"}},
 {id:"c",courseTitle:"Arts",institutionName:"University B",aptitudeTest:false},
 {id:"d",courseTitle:"Engineering",institutionName:"University A",aptitudeTest:false}
];
assert.deepEqual(filterPlannerCourses(plannerFixture," computing ","",false).map(c=>c.id),["a","b"]);
assert.deepEqual(filterPlannerCourses(plannerFixture,"science","University A",true).map(c=>c.id),["a"]);
assert.deepEqual(filterPlannerCourses(plannerFixture,"","University B",true),[]);
assert.deepEqual(toggleComparison(["a","b","c"],"d",plannerFixture),["a","b","c"]);
assert.deepEqual(toggleComparison(["a","b"],"a",plannerFixture),["b"]);
assert.deepEqual(toggleComparison(["a","invalid","a"],"unknown",plannerFixture),["a"]);
assert.deepEqual(toggleResearchCheck(toggleResearchCheck([],"source"),"source"),[]);
assert.equal(CHECKS.length,4);
for(const lang of ["si","ta"]){assert.deepEqual(Object.keys(PLANNER_COPY[lang]).sort(),Object.keys(PLANNER_COPY.en).sort());assert.ok(Object.values(PLANNER_COPY[lang]).every(v=>v.length>0));}
console.log("Degree planner filtering, bounded comparison, research checklist and translation key tests passed.");
