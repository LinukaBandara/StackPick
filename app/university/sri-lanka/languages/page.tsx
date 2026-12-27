import Link from "next/link";
export const metadata={title:"Sri Lanka university guidance in Sinhala and Tamil",robots:{index:false,follow:true},alternates:{canonical:"/university/sri-lanka/languages"}};
const resources=[
 {lang:"en",title:"English",intro:"Plan your next step using official admissions information. The StackPick checker covers general minimum criteria only. Course-specific requirements and historical selection must be confirmed using the official sources.",labels:["Basic eligibility checker","Course directory","Official UGC website"]},
 {lang:"si",title:"සිංහල",intro:"විශ්වවිද්‍යාල ප්‍රවේශය සැලසුම් කිරීමේදී නිල තොරතුරු භාවිත කරන්න. StackPick පරීක්ෂාව මූලික සුදුසුකම් සඳහා පමණි. පාඨමාලාවට අදාළ අවශ්‍යතා සහ පෙර වසරවල තේරීම් නිල මූලාශ්‍ර මගින් තහවුරු කරන්න.",labels:["මූලික සුදුසුකම් පරීක්ෂාව","පාඨමාලා ලැයිස්තුව","UGC නිල වෙබ් අඩවිය"]},
 {lang:"ta",title:"தமிழ்",intro:"பல்கலைக்கழக அனுமதியைத் திட்டமிட அதிகாரப்பூர்வ தகவல்களைப் பயன்படுத்துங்கள். StackPick அடிப்படைத் தகுதிகளை மட்டுமே சரிபார்க்கிறது. பாடநெறிக்கான நிபந்தனைகளையும் முந்தைய தெரிவு விவரங்களையும் அதிகாரப்பூர்வ ஆதாரங்களில் உறுதிசெய்யுங்கள்.",labels:["அடிப்படைத் தகுதிச் சரிபார்ப்பு","பாடநெறிப் பட்டியல்","UGC அதிகாரப்பூர்வ இணையதளம்"]},
] as const;
export default function LanguageGuide(){
 return <div className="edu-wrap edu-section"><Link className="edu-secondary" href="/university/sri-lanka">← Sri Lanka</Link><h1 className="edu-display mt-6">Guidance in three languages</h1><p className="edu-muted mt-5 max-w-2xl">A translated navigation and information preview. The basic checker supports all three languages. Other tools currently remain in English. Sinhala and Tamil text awaits independent language review.</p>
 <div className="mt-8 grid gap-5 md:grid-cols-3">{resources.map(c=><section className="edu-card" lang={c.lang} key={c.lang}><h2 className="text-2xl font-semibold">{c.title}</h2><p className="edu-muted mt-4 leading-8">{c.intro}</p><ul className="mt-5 space-y-4"><li><Link className="underline underline-offset-4" href={`/university/sri-lanka?lang=${c.lang}#minimum-check`}>{c.labels[0]}</Link></li><li><Link className="underline underline-offset-4" href="/university/sri-lanka/courses">{c.labels[1]}</Link></li><li><a className="underline underline-offset-4" href="https://www.ugc.ac.lk/">{c.labels[2]}</a></li></ul></section>)}</div>
 </div>;
}
