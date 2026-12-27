import {parseScore} from "./historical-comparison.ts";

export const STREAMS = {
 "Biological Science": ["Biology","Chemistry","Physics","Agricultural Science"],
 "Physical Science": ["Combined Mathematics","Physics","Chemistry","Higher Mathematics","Information and Communication Technology"],
 "Commerce": ["Accounting","Business Studies","Economics","Business Statistics","Information and Communication Technology"],
 "Arts": ["Sinhala","Tamil","English","Pali","Sanskrit","Arabic","French","German","Japanese","Chinese","Hindi","History","Geography","Political Science","Logic and Scientific Method","Economics","Communication and Media Studies","Buddhism","Hinduism","Christianity","Islam","Art","Music","Dancing","Drama and Theatre","Information and Communication Technology","Home Economics"],
 "Engineering Technology": ["Engineering Technology","Science for Technology","Information and Communication Technology","Mathematics","Economics","Geography","Business Studies"],
 "Biosystems Technology": ["Biosystems Technology","Science for Technology","Agricultural Science","Information and Communication Technology","Economics","Geography","Home Economics"],
 "Other / not sure": []
} as const;
export type Stream = keyof typeof STREAMS;
export const GRADES = ["A","B","C","S","F"] as const;
export const SUBJECTS = [...new Set(Object.values(STREAMS).flat())].sort();
export const DISTRICTS = ["Colombo","Gampaha","Kalutara","Matale","Kandy","Nuwara Eliya","Galle","Matara","Hambantota","Jaffna","Kilinochchi","Mannar","Mullaitivu","Vavuniya","Trincomalee","Batticaloa","Ampara","Puttalam","Kurunegala","Anuradhapura","Polonnaruwa","Badulla","Monaragala","Kegalle","Ratnapura"] as const;

const topics: Record<Stream,RegExp|null> = {
 "Biological Science": /medicin|dental|veterinary|biolog|biochem|agricultur|food|nurs|pharmacy|medical|radiograph|physiother|therapy|optometr|health|marine|fisher|animal|bio\.sc|bioresource|speech|environment/i,
 "Physical Science": /engineering|physical|phy\.sc|mathemat|statistics|comput|software|artificial intelligence|data science|information|surveying|architecture|chemistry|electronics|technology/i,
 "Commerce": /commerce|management|business|finance|financial|banking|accounting|economics|entrepreneurship|insurance|tourism|hospitality/i,
 "Arts": /arts|language|music|dance|drama|theatre|film|communication|social|education|law|design|peace|studies|translation|music/i,
 "Engineering Technology": /technology|engineering|comput|software|information|electronics|surveying|design|logistics/i,
 "Biosystems Technology": /biosystems|food|agricultur|animal|environment|green|aquatic|bioresource|plantation|technology/i,
 "Other / not sure": null
};
export function isRelatedTopic(stream:Stream,title:string) {
 return topics[stream]?.test(title) ?? true;
}
export function subjectsComplete(subjects:readonly string[],grades:readonly string[]) {
 const normalized=subjects.map(s=>s.trim().toLowerCase());
 return subjects.length===3 && grades.length===3 && normalized.every(Boolean) && new Set(normalized).size===3 && grades.every(g=>(GRADES as readonly string[]).includes(g));
}
export type CutoffObservation={year:string;value:string};
// Only comparable, user-confirmed historical observations; never a forecast.
export function historicalRate(score:string,observations:readonly CutoffObservation[],confirmed:boolean) {
 const z=parseScore(score);
 if(!confirmed||z===null||new Set(observations.map(o=>o.year)).size!==observations.length)return null;
 const entered=observations.filter(o=>o.value.trim()!=="");
 const values:number[]=[];
 for(const o of entered){
  if(o.value.trim().toUpperCase()==="NQC")continue;
  const n=parseScore(o.value);if(n===null)return null;values.push(n);
 }
 const met=values.filter(n=>z>=n).length;
 return {met,numeric:values.length,nonNumeric:entered.length-values.length,percentage:values.length>=2?Math.round(met/values.length*1000)/10:null};
}
