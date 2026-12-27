/** A bounded, process-local safeguard for the opt-in match preview.
 * No IP addresses, request contents or user identifiers are retained.
 * This is not a distributed production rate limiter. */
export function createPreviewBudget(limit=120,windowMs=60_000){
 if(!Number.isSafeInteger(limit)||limit<1||!Number.isSafeInteger(windowMs)||windowMs<1)throw new RangeError("Invalid preview budget");
 let start:number|undefined,used=0;
 return (now=Date.now())=>{
  if(!Number.isFinite(now))throw new RangeError("Invalid clock");
  if(start===undefined||now<start||now-start>=windowMs){start=now;used=0;}
  if(used>=limit)return {allowed:false,retryAfter:Math.max(1,Math.ceil((windowMs-(now-start))/1000))};
  used++;return {allowed:true,retryAfter:0};
 };
}
