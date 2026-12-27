import assert from "node:assert/strict";
import {TOOLS,calculate,getTool,toolPath} from "../lib/tools/catalog.ts";
import {findProducts} from "../lib/tools/finder.ts";
assert.equal(TOOLS.length,20);
assert.equal(new Set(TOOLS.map(t=>t.slug)).size,20);
assert.equal(TOOLS.filter(t=>t.group==="software").length,12);
assert.equal(TOOLS.filter(t=>t.group==="university").length,8);
const defaults=t=>Object.fromEntries(t.fields.map(f=>[f.id,f.initial]));
for(const t of TOOLS){
 const values=defaults(t),res=calculate(t,values);
 assert.equal(res.error,undefined,t.slug);
 assert.ok(Math.abs(res.value-t.example)<0.000001,t.slug+" expected "+t.example+" got "+res.value);
 assert.ok(getTool(t.slug,t.group));
 assert.ok(!getTool(t.slug,t.group==="software"?"university":"software"));
 assert.ok(toolPath(t).endsWith("/"+t.slug));
 for(const f of t.fields){
  for(const invalid of ["","NaN","Infinity",String(f.max+1),String(f.min-1)]){
   assert.ok(calculate(t,{...values,[f.id]:invalid}).error,t.slug+" should reject "+f.id+":"+invalid);
  }
  if(f.step===1)assert.ok(calculate(t,{...values,[f.id]:String(f.min+.5)}).error);
 }
}
const weighted=getTool("weighted-grade","university");
assert.ok(calculate(weighted,{...defaults(weighted),wa:"0",wb:"0",wc:"0"}).error);
const gpa=getTool("gpa","university");
assert.ok(calculate(gpa,{...defaults(gpa),ca:"0",cb:"0",cc:"0"}).error);
const credit=getTool("course-credit-progress","university");
assert.ok(calculate(credit,{completed:"130",total:"120"}).error);
const cutoff=getTool("cutoff-distance","university");
assert.equal(calculate(cutoff,{score:"-0.5",cutoff:"1"}).value,-1.5);
const p=[{slug:"b",name:"Beta",category:"Sales",tagline:"Sales pipeline",bestFor:["Clients"],keyFeatures:["Email"],freePlan:"",pricingSummary:"",tradeoffs:[]},{slug:"a",name:"Alpha",category:"Projects",tagline:"Task management",bestFor:["Teams"],keyFeatures:["Calendars"],freePlan:"",pricingSummary:"",tradeoffs:[]}];
assert.deepEqual(findProducts(p,"","").map(x=>x.slug),["a","b"]);
assert.deepEqual(findProducts(p,"Sales","EMAIL clients").map(x=>x.slug),["b"]);
assert.equal(findProducts(p,"Sales","calendar").length,0);
assert.equal(findProducts(p,"","not present").length,0);
console.log("20 calculator examples, invalid-input boundaries, group separation and finder filters passed.");
