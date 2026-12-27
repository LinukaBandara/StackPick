import {checkBasicMinimums,type Answer} from "./basic-minimums.ts";
export const GRADES=["A","B","C","S","F"] as const;
export type Grade=typeof GRADES[number]|"";
export function gradePassStatus(grades:readonly Grade[],approved:Answer):Answer{
 if(grades.length!==3||grades.some(g=>g===""))return "";
 if(grades.some(g=>g==="F"))return "no";
 return approved;
}
export function gradeCheck(grades:readonly Grade[],approved:Answer,attempts:string,paper:Answer,previous:Answer){
 return checkBasicMinimums(gradePassStatus(grades,approved),attempts,paper,previous);
}
