import {NextResponse} from "next/server";
import {cutoffPreviewEnabled} from "@/lib/university/sri-lanka/cutoff-preview";

// Exact matcher: software routes and all other university routes are unaffected.
// Block before streaming begins so the default production response is a real 404.
export function proxy(){
 if(!cutoffPreviewEnabled(process.env)){
  return new NextResponse("Not found",{status:404,headers:{"Cache-Control":"no-store","X-Robots-Tag":"noindex, nofollow","Content-Type":"text/plain; charset=utf-8"}});
 }
 return NextResponse.next();
}
export const config={matcher:["/university/sri-lanka/cutoffs"]};
