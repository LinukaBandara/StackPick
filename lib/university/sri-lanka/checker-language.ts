import type { CheckResultId } from "./basic-minimums";
export type CheckerLanguage = "en" | "si" | "ta";
type CheckerCopy = {
  label:string; heading:string; introduction:string; preview:string; language:string;
  linked:string; linkedWarning:string; backToCourse:string; complete:string; question:string; of:string;
  progress:string; subjects:string; attempts:string; paper:string; previous:string;
  yes:string; no:string; unsure:string; four:string; result:string; courseReminder:string;
  back:string; next:string; seeResult:string; browse:string; reset:string; sources:string;
  handbook:string; notice:string; and:string;
};
const en: CheckerCopy = {
 label:"BASIC ELIGIBILITY CHECK",heading:"Check the published minimum conditions.",introduction:"For UGC admission academic year 2025/2026, based on the 2025 A/L examination. This is a guidance check, not an official decision.",preview:"",language:"Checker language",
 linked:"Linked from course directory",linkedWarning:"No verified course-specific rule is available for this listing. These questions cover only general UGC minimum conditions, not programme requirements, aptitude tests or district cutoffs.",backToCourse:"Back to course details →",complete:"Review complete",question:"Question",of:"of",progress:"Basic minimum check progress",
 subjects:"Did you obtain at least an S grade in all three approved A/L subjects in one sitting?",attempts:"How many times have you sat the A/L examination?",paper:"Did you obtain at least 30% for the Common General Paper?",previous:"Did you obtain 30% or more in a previous A/L attempt within the three permitted attempts?",
 yes:"Yes",no:"No",unsure:"Not sure",four:"4 or more",result:"YOUR CHECK · NOT AN OFFICIAL DECISION",courseReminder:"This result is not specific to the linked course.",back:"Back",next:"Continue",seeResult:"See basic result",browse:"Browse degree options",reset:"Start over",
 sources:"Your answers are processed in this browser and are not submitted to StackPick. Sources:",handbook:"UGC 2025/2026 handbook (printed page 9)",notice:"UGC admission notice",and:"and"
};
const si: CheckerCopy = {
 label:"මූලික සුදුසුකම් පරීක්ෂාව",heading:"ප්‍රකාශිත මූලික සුදුසුකම් පරීක්ෂා කරන්න.",introduction:"2025 උසස් පෙළ විභාගය මත පදනම් වූ 2025/2026 UGC අධ්‍යයන වර්ෂය සඳහා මාර්ගෝපදේශයකි. මෙය නිල තීරණයක් නොවේ.",preview:"මෙම සිංහල පරිවර්තනය ස්වාධීන භාෂා සමාලෝචනයකට යටත් වේ. නිල මූලාශ්‍ර තහවුරු කරන්න.",language:"පරීක්ෂාවේ භාෂාව",
 linked:"පාඨමාලා ලැයිස්තුවෙන්",linkedWarning:"මෙම පාඨමාලාවට අදාළ තහවුරු කළ විශේෂ නියමයක් තවම නොමැත. මෙහි පරීක්ෂා කරන්නේ UGC පොදු මූලික කොන්දේසි පමණි. විෂය අවශ්‍යතා, යෝග්‍යතා පරීක්ෂණ හෝ දිස්ත්‍රික් කඩඉම් මෙයට ඇතුළත් නොවේ.",backToCourse:"පාඨමාලා විස්තර වෙත →",complete:"පරීක්ෂාව අවසන්",question:"ප්‍රශ්නය",of:"/",progress:"මූලික පරීක්ෂාවේ ප්‍රගතිය",
 subjects:"එක් උසස් පෙළ විභාග වාරයකදී අනුමත විෂය තුනටම අවම වශයෙන් S සාමාර්ථ ලබා ගත්තාද?",attempts:"ඔබ උසස් පෙළ විභාගයට කී වතාවක් පෙනී සිටියාද?",paper:"සාමාන්‍ය පොදු පරීක්ෂණයට අවම වශයෙන් 30%ක් ලබා ගත්තාද?",previous:"අවසර ලත් විභාග වාර තුන ඇතුළත පෙර වාරයකදී 30%ක් හෝ ඊට වැඩි ලකුණු ලබා ගත්තාද?",
 yes:"ඔව්",no:"නැහැ",unsure:"නිශ්චිත නැහැ",four:"4ක් හෝ වැඩි",result:"ඔබේ පරීක්ෂාව · නිල තීරණයක් නොවේ",courseReminder:"මෙම ප්‍රතිඵලය සම්බන්ධිත පාඨමාලාවට විශේෂිත නොවේ.",back:"පසුපසට",next:"ඉදිරියට",seeResult:"මූලික ප්‍රතිඵලය බලන්න",browse:"උපාධි පාඨමාලා බලන්න",reset:"නැවත ආරම්භ කරන්න",
 sources:"ඔබේ පිළිතුරු මෙම බ්‍රවුසරය තුළ පමණක් සකසනු ලැබේ. StackPick වෙත යවන්නේ නැත. නිල මූලාශ්‍ර:",handbook:"UGC 2025/2026 අත්පොත (මුද්‍රිත පිටුව 9)",notice:"UGC ප්‍රවේශ නිවේදනය",and:"සහ"
};
const ta: CheckerCopy = {
 label:"அடிப்படைத் தகுதிச் சரிபார்ப்பு",heading:"வெளியிடப்பட்ட குறைந்தபட்ச நிபந்தனைகளைச் சரிபார்க்கவும்.",introduction:"2025 உயர்தரப் பரீட்சையை அடிப்படையாகக் கொண்ட 2025/2026 UGC கல்வியாண்டுக்கான வழிகாட்டல். இது அதிகாரப்பூர்வ முடிவு அல்ல.",preview:"இந்தத் தமிழ் மொழிபெயர்ப்பு தனித்த மொழி மீளாய்வுக்காகக் காத்திருக்கிறது. அதிகாரப்பூர்வ ஆதாரங்களைச் சரிபார்க்கவும்.",language:"சரிபார்ப்பின் மொழி",
 linked:"பாடநெறிப் பட்டியலிலிருந்து",linkedWarning:"இந்தப் பாடநெறிக்கான தனிப்பட்ட விதி இன்னும் உறுதிசெய்யப்படவில்லை. இவை UGC பொதுவான குறைந்தபட்ச நிபந்தனைகள் மட்டுமே; பாடத் தேவைகள், தகுதிச் சோதனைகள் அல்லது மாவட்ட வெட்டுப்புள்ளிகள் அல்ல.",backToCourse:"பாடநெறி விவரங்களுக்குத் திரும்பவும் →",complete:"சரிபார்ப்பு முடிந்தது",question:"கேள்வி",of:"/",progress:"அடிப்படைச் சரிபார்ப்பின் முன்னேற்றம்",
 subjects:"ஒரே உயர்தரப் பரீட்சை அமர்வில் அங்கீகரிக்கப்பட்ட மூன்று பாடங்களிலும் குறைந்தது S சித்தி பெற்றீர்களா?",attempts:"உயர்தரப் பரீட்சைக்கு எத்தனை முறை தோற்றியுள்ளீர்கள்?",paper:"பொதுப் பரீட்சையில் குறைந்தது 30% பெற்றீர்களா?",previous:"அனுமதிக்கப்பட்ட மூன்று முயற்சிகளுக்குள் முந்தைய முயற்சியில் 30% அல்லது அதற்கு மேல் பெற்றீர்களா?",
 yes:"ஆம்",no:"இல்லை",unsure:"உறுதியாகத் தெரியாது",four:"4 அல்லது அதற்கு மேல்",result:"உங்கள் சரிபார்ப்பு · அதிகாரப்பூர்வ முடிவு அல்ல",courseReminder:"இந்த முடிவு இணைக்கப்பட்ட பாடநெறிக்கான தனிப்பட்ட முடிவு அல்ல.",back:"பின்னால்",next:"தொடரவும்",seeResult:"அடிப்படை முடிவைக் காண்க",browse:"பட்டப்படிப்புகளைப் பார்க்கவும்",reset:"மீண்டும் தொடங்கவும்",
 sources:"உங்கள் பதில்கள் இந்த உலாவியில் மட்டுமே செயலாக்கப்படுகின்றன; StackPick இற்கு அனுப்பப்படுவதில்லை. ஆதாரங்கள்:",handbook:"UGC 2025/2026 கையேடு (அச்சுப் பக்கம் 9)",notice:"UGC அனுமதி அறிவிப்பு",and:"மற்றும்"
};
export const CHECKER_COPY: Record<CheckerLanguage,CheckerCopy>={en,si,ta};
type ResultCopy={title:string;body:string};
export const LOCALIZED_RESULTS:Record<Exclude<CheckerLanguage,"en">,Record<CheckResultId,ResultCopy>>={
 si:{
  "attempt-limit":{title:"විභාග වාර සීමාව නිල වශයෙන් තහවුරු කළ යුතුය",body:"2025/2026 නියම අනුව උපරිම වාර තුනකි. විශේෂ තත්ත්ව හෝ නිවැරදි කළ වාර්තා මෙම පරීක්ෂාවට තීරණය කළ නොහැක. UGC වෙතින් තහවුරු කරන්න."},
  "subjects-not-met":{title:"ඔබේ පිළිතුරු අනුව විෂය තුනේ මූලික කොන්දේසිය සපුරා නැත",body:"අනුමත විෂය තුනටම එක් වාරයකදී අවම S සාමාර්ථ අවශ්‍ය වේ. නිල විභාග සුදුසුකම සහ අදාළ වර්ෂයේ නියම පරීක්ෂා කරන්න."},
  unknown:{title:"තවත් තොරතුරු අවශ්‍යයි",body:"විභාග දෙපාර්තමේන්තුවේ නිල ප්‍රතිඵල සහ UGC නිවේදනය පරීක්ෂා කරන්න. StackPick ඔබේ විභාග වාර්තාව තහවුරු නොකරයි."},
  met:{title:"ඔබේ පිළිතුරු අනුව මෙම මූලික කොන්දේසි සපුරා ඇත",body:"එක් වාරයකදී අනුමත විෂය තුන සමත් වීම, වාර තුනේ සීමාව සහ සාමාන්‍ය පොදු පරීක්ෂණයේ 30% සපුරා ඇති බව ඔබ සඳහන් කළා. මෙය නිල සුදුසුකම්, පාඨමාලා සුදුසුකම් හෝ තේරීම තහවුරු කිරීමක් නොවේ."},
  "paper-first":{title:"මෙම ප්‍රවේශ වර්ෂයට පොදු පරීක්ෂණ කොන්දේසිය සපුරා නැත",body:"30% නොමැතිව වත්මන් වර්ෂයට තේරුණු පාඨමාලාවට ලියාපදිංචි වීමට නොහැක. පළමු වාරයට පෙර වාර ප්‍රතිපාදනය අදාළ නොවේ. අවසර ලත් වාර තුළ ඉදිරි වාරයක සුදුසු ලකුණක් ලබා ගැනීමෙන් පසුව තේරීමක් ලැබී ඇත්නම් ඉදිරි වර්ෂයක ලියාපදිංචිය හැකි විය හැක."},
  "paper-previous":{title:"පෙර වාරයක සුදුසු පොදු පරීක්ෂණ ප්‍රතිඵලයක් සැලකිය හැක",body:"අවසර ලත් වාර තුන ඇතුළත පෙර වාරයක 30% ලකුණ සලකා බැලිය හැක. UGC වෙතින් ප්‍රතිඵලය සහ වාර ඉතිහාසය තහවුරු කරන්න. මෙය පාඨමාලා සුදුසුකම හෝ තේරීම තහවුරු නොකරයි."},
  "paper-not-met":{title:"පොදු පරීක්ෂණ කොන්දේසිය දැනට සපුරා නැත",body:"සුදුසු 30% ලකුණක් නැතිව වත්මන් වර්ෂයට තේරුණු පාඨමාලාවට ලියාපදිංචි විය නොහැක. තේරීමෙන් පසු ඉදිරි වර්ෂයක ලියාපදිංචිය සඳහා අවසර ලත් වාර තුළ සුදුසු ලකුණ ලබා ගැනීම අවශ්‍යයි."}
 },
 ta:{
  "attempt-limit":{title:"முயற்சி வரம்பை அதிகாரப்பூர்வமாக உறுதிப்படுத்த வேண்டும்",body:"2025/2026 விதிகள் அதிகபட்சம் மூன்று முயற்சிகளைக் குறிப்பிடுகின்றன. விதிவிலக்குகள் அல்லது திருத்தப்பட்ட பரீட்சைப் பதிவுகளை இந்தச் சரிபார்ப்பு தீர்மானிக்காது. UGC இடம் உறுதிப்படுத்துங்கள்."},
  "subjects-not-met":{title:"உங்கள் பதில்களின்படி மூன்று பாடங்களுக்கான குறைந்தபட்ச நிபந்தனை நிறைவேறவில்லை",body:"அங்கீகரிக்கப்பட்ட மூன்று பாடங்களிலும் ஒரே அமர்வில் குறைந்தது S சித்தி தேவை. அதிகாரப்பூர்வ பரீட்சைத் தகுதியையும் உரிய ஆண்டின் விதிகளையும் சரிபார்க்கவும்."},
  unknown:{title:"கூடுதல் தகவல் தேவை",body:"பரீட்சைகள் திணைக்களத்தின் அதிகாரப்பூர்வ முடிவுகளையும் UGC அறிவிப்பையும் சரிபார்க்கவும். StackPick உங்கள் பரீட்சைப் பதிவை உறுதிப்படுத்தாது."},
  met:{title:"உங்கள் பதில்களின்படி இந்த அடிப்படை நிபந்தனைகள் நிறைவேறியுள்ளன",body:"ஒரே அமர்வில் அங்கீகரிக்கப்பட்ட மூன்று பாடங்களில் சித்தி, மூன்று முயற்சிகளுக்குள், பொதுப் பரீட்சையில் குறைந்தது 30% எனத் தெரிவித்துள்ளீர்கள். இது அதிகாரப்பூர்வ தகுதி, பாடநெறித் தகுதி அல்லது பல்கலைக்கழகத் தெரிவை உறுதிசெய்வதல்ல."},
  "paper-first":{title:"இந்த அனுமதி ஆண்டிற்கான பொதுப் பரீட்சை நிபந்தனை நிறைவேறவில்லை",body:"30% இல்லாமல் நடப்பு ஆண்டில் தெரிவான பாடநெறிக்குப் பதிவு செய்ய முடியாது. முதல் முயற்சிக்கு முந்தைய முயற்சி விதி பொருந்தாது. அனுமதிக்கப்பட்ட முயற்சிகளுக்குள் தகுதியான பெறுபேற்றைப் பெற்றால் தெரிவுக்குப் பின் எதிர்கால ஆண்டில் பதிவு சாத்தியமாகலாம்."},
  "paper-previous":{title:"முந்தைய முயற்சியின் தகுதியான பொதுப் பரீட்சைப் பெறுபேறு பரிசீலிக்கப்படலாம்",body:"மூன்று அனுமதிக்கப்பட்ட முயற்சிகளுக்குள் முந்தைய 30% பெறுபேறு பரிசீலிக்கப்படலாம். பெறுபேற்றையும் முயற்சிகளையும் UGC இடம் உறுதிப்படுத்துங்கள். இது பாடநெறித் தகுதி அல்லது தெரிவை உறுதிசெய்வதல்ல."},
  "paper-not-met":{title:"பொதுப் பரீட்சை நிபந்தனை தற்போது நிறைவேறவில்லை",body:"தகுதியான 30% பெறுபேறு இல்லாவிட்டால் நடப்பு ஆண்டில் தெரிவான பாடநெறிக்குப் பதிவு செய்ய முடியாது. தெரிவுக்குப் பின் எதிர்கால ஆண்டில் பதிவு செய்ய அனுமதிக்கப்பட்ட முயற்சிகளுக்குள் தகுதியான பெறுபேறு தேவை."}
 }
};
export function normalizeCheckerLanguage(value:unknown):CheckerLanguage{return value==="si"||value==="ta"?value:"en";}
