import Image from "next/image";

const scenes = {
  local: {src:"/images/university-students.webp",alt:"Illustrative scene of Sri Lankan students walking together on a tropical university campus"},
  international: {src:"/images/university-international.webp",alt:"Illustrative scene of university students studying together in a bright campus library"},
} as const;

export default function StudentHeroImage({scene="local"}:{scene?:keyof typeof scenes}){
 const photo=scenes[scene];
 return <div className={"edu-hero-visual edu-hero-"+scene}>
  <Image src={photo.src} alt={photo.alt} width={1536} height={1024} sizes="(max-width: 700px) 92vw, (max-width: 1200px) 45vw, 540px" priority className="object-cover"/>
 </div>;
}
