import {cutoffPreviewEnabled} from "@/lib/university/sri-lanka/cutoff-preview";
import SriLankaNav from "@/components/university/SriLankaNav";

export default function SriLankaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SriLankaNav showCutoffPreview={cutoffPreviewEnabled(process.env)}/>
      {children}
    </>
  );
}
