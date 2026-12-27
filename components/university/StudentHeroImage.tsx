import Image from "next/image";
export default function StudentHeroImage(){
 return <div className="edu-hero-visual">
  <Image src="/images/university-students.webp" alt="University students talking together on a sunlit campus" width={1260} height={840} sizes="(max-width: 700px) 92vw, 48vw" priority className="object-cover"/>
 </div>;
}
