"use client";
import {usePathname} from "next/navigation";
export default function SoftwareChrome({children}:{children:React.ReactNode}){
 const path=usePathname();
 return path==="/university"||path?.startsWith("/university/")?null:<>{children}</>;
}
