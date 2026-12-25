import SriLankaNav from "@/components/university/SriLankaNav";

export default function SriLankaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SriLankaNav />
      {children}
    </>
  );
}
