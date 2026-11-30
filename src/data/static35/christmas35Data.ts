// Pre-translated Christmas SEO Metadata + Translated FAQs across 36 languages
import { ValentineLangCode } from '../valentineWeekMeta';

export interface ChristmasFaqItem {
  question: string;
  answer: string;
}

export interface ChristmasLangSeo {
  title: string;
  h1: string;
  description: string;
  introText: string;
  offerTitle: string;
  offerBtn: string;
  offerSubtitle: string;
}

const rawChristmasFaqs: Record<string, readonly ChristmasFaqItem[]> = {
  "hi": [
    {
      "question": "क्रिसमस शायरी 2027 (Christmas Shayari 2027) क्या है?",
      "answer": "क्रिसमस शायरी 2027 प्रभु यीशु के जन्म और क्रिसमस के पावन पर्व पर अपनों को शुभकामनाएं भेजने के लिए सबसे सुंदर और भावुक दो-लाइन और चार-लाइन कविताएं हैं।"
    },
    {
      "question": "क्या 100 नई क्रिसमस शायरियाँ जोड़ी गई हैं?",
      "answer": "जी हाँ, पुरानी 25 शायरियों के ऊपर 100 बिल्कुल नई क्रिसमस शायरियाँ (परिवार, प्रेमियों, मित्रों, गाँव और शहर शैली में) 2027 के लिए जोड़ दी गई हैं।"
    },
    {
      "question": "क्या क्रिसमस विशेज को 77 भाषाओं में कॉपी कर सकते हैं?",
      "answer": "हाँ, ZQ Feelings पर उपलब्ध सभी 125 क्रिसमस शायरियाँ 77 वैश्विक भाषाओं में 1-क्लिक कॉपी और व्हाट्सएप शेयर के साथ उपलब्ध हैं।"
    },
    {
      "question": "गाँव और शहर शैली की क्रिसमस शायरी में क्या अंतर है?",
      "answer": "गाँव शैली की शायरी में देसी, सरल और पारिवारिक मिठास होती है, जबकि शहर शैली में आधुनिक और स्टाइलिश अंदाज़ होता है।"
    },
    {
      "question": "क्या यह सभी शायरियाँ 100% फ्री हैं?",
      "answer": "जी हाँ, ZQ Feelings पर सभी शायरियाँ 100% निःशुल्क हैं और आप इन्हें किसी भी समय आसानी से शेयर कर सकते हैं।"
    }
  ],
  "hi-Latn": [
    {
      "question": "What is Christmas Shayari 2027?",
      "answer": "Christmas Shayari 2027 consists of heartwarming poems and wishes to celebrate the birth of Jesus Christ and share joy with family and friends."
    },
    {
      "question": "Are 100 new Christmas shayaris added?",
      "answer": "Yes! 100 brand-new Christmas shayaris spanning Family, Love, Friends/Funny, Gaon style, and Sheher style have been added."
    },
    {
      "question": "Can I copy Christmas wishes in 77 languages?",
      "answer": "Yes, all 125 Christmas shayaris on ZQ Feelings are pre-translated across 77 global languages with 1-click copy & share."
    },
    {
      "question": "What are Gaon and Sheher style Christmas shayaris?",
      "answer": "Gaon style features warm desi rural love, while Sheher style brings modern urban festive vibes."
    },
    {
      "question": "Is this collection 100% free?",
      "answer": "Yes, all content on ZQ Feelings is 100% free to copy and share on WhatsApp and social media."
    }
  ],
  "ta": [
    {
      "question": "கிறிஸ்துமஸ் ஷயாரி 2027 என்றால் என்ன?",
      "answer": "கிறிஸ்துமஸ் ஷயாரி 2027 இதயத்தைத் தூண்டும் கவிதைகள் மற்றும் இயேசு கிறிஸ்துவின் பிறப்பைக் கொண்டாடவும், குடும்பம் மற்றும் நண்பர்களுடன் மகிழ்ச்சியைப் பகிர்ந்து கொள்ளவும் விரும்புகிறது."
    },
    {
      "question": "100 புதிய கிறிஸ்துமஸ் ஷயாரிகள் சேர்க்கப்பட்டுள்ளனவா?",
      "answer": "ஆம்! குடும்பம், காதல், நண்பர்கள்/வேடிக்கை, காவ்ன் ஸ்டைல் ​​மற்றும் ஷெஹர் ஸ்டைலில் 100 புத்தம் புதிய கிறிஸ்துமஸ் ஷயாரிகள் சேர்க்கப்பட்டுள்ளன."
    },
    {
      "question": "கிறிஸ்துமஸ் வாழ்த்துக்களை 77 மொழிகளில் நகலெடுக்க முடியுமா?",
      "answer": "ஆம், ZQ உணர்வுகளில் உள்ள அனைத்து 125 கிறிஸ்துமஸ் ஷயாரிகளும் 1-கிளிக் நகல் & ஷேர் மூலம் 77 உலகளாவிய மொழிகளில் முன்பே மொழிபெயர்க்கப்பட்டுள்ளன."
    },
    {
      "question": "காவ்ன் மற்றும் ஷெஹர் பாணி கிறிஸ்துமஸ் ஷயாரிகள் என்றால் என்ன?",
      "answer": "காவ்ன் பாணியில் சூடான தேசி கிராமப்புற காதல் உள்ளது, அதே சமயம் ஷெஹர் பாணி நவீன நகர்ப்புற பண்டிகை அதிர்வுகளை கொண்டு வருகிறது."
    },
    {
      "question": "இந்த சேகரிப்பு 100% இலவசமா?",
      "answer": "ஆம், ZQ உணர்வுகளில் உள்ள அனைத்து உள்ளடக்கமும் 100% இலவசம், நகலெடுத்து WhatsApp மற்றும் சமூக ஊடகங்களில் பகிரலாம்."
    }
  ],
  "te": [
    {
      "question": "క్రిస్మస్ షాయారీ 2027 అంటే ఏమిటి?",
      "answer": "క్రిస్మస్ షాయారీ 2027 హృదయపూర్వక పద్యాలను కలిగి ఉంటుంది మరియు యేసుక్రీస్తు జన్మదినాన్ని జరుపుకోవాలని మరియు కుటుంబం మరియు స్నేహితులతో ఆనందాన్ని పంచుకోవాలని శుభాకాంక్షలు."
    },
    {
      "question": "100 కొత్త క్రిస్మస్ షాయారీలు జోడించబడ్డాయా?",
      "answer": "అవును! కుటుంబం, ప్రేమ, స్నేహితులు/ఫన్నీ, గావ్ స్టైల్ మరియు షెహెర్ స్టైల్‌తో కూడిన 100 సరికొత్త క్రిస్మస్ షాయారీలు జోడించబడ్డాయి."
    },
    {
      "question": "నేను క్రిస్మస్ శుభాకాంక్షలను 77 భాషల్లో కాపీ చేయవచ్చా?",
      "answer": "అవును, ZQ ఫీలింగ్స్‌లోని మొత్తం 125 క్రిస్మస్ షాయారీలు 1-క్లిక్ కాపీ & షేర్‌తో 77 ప్రపంచ భాషల్లో ముందే అనువదించబడ్డాయి."
    },
    {
      "question": "గావ్ మరియు షెహెర్ స్టైల్ క్రిస్మస్ షాయారీలు అంటే ఏమిటి?",
      "answer": "గావ్ శైలిలో వెచ్చని దేశీ గ్రామీణ ప్రేమ ఉంటుంది, అయితే షెహెర్ శైలి ఆధునిక పట్టణ పండుగ వైబ్‌లను తెస్తుంది."
    },
    {
      "question": "ఈ సేకరణ 100% ఉచితం?",
      "answer": "అవును, ZQ ఫీలింగ్స్‌లోని మొత్తం కంటెంట్ 100% ఉచితంగా కాపీ చేసి WhatsApp మరియు సోషల్ మీడియాలో షేర్ చేయవచ్చు."
    }
  ],
  "kn": [
    {
      "question": "ಕ್ರಿಸ್ಮಸ್ ಶಾಯರಿ 2027 ಎಂದರೇನು?",
      "answer": "ಕ್ರಿಸ್ಮಸ್ ಶಾಯರಿ 2027 ಹೃದಯಸ್ಪರ್ಶಿ ಕವನಗಳನ್ನು ಒಳಗೊಂಡಿದೆ ಮತ್ತು ಯೇಸುಕ್ರಿಸ್ತನ ಜನ್ಮವನ್ನು ಆಚರಿಸಲು ಮತ್ತು ಕುಟುಂಬ ಮತ್ತು ಸ್ನೇಹಿತರೊಂದಿಗೆ ಸಂತೋಷವನ್ನು ಹಂಚಿಕೊಳ್ಳಲು ಶುಭಾಶಯಗಳನ್ನು ನೀಡುತ್ತದೆ."
    },
    {
      "question": "100 ಹೊಸ ಕ್ರಿಸ್ಮಸ್ ಶಾಯರಿಗಳನ್ನು ಸೇರಿಸಲಾಗಿದೆಯೇ?",
      "answer": "ಹೌದು! ಕುಟುಂಬ, ಪ್ರೀತಿ, ಸ್ನೇಹಿತರು/ತಮಾಷೆ, ಗಾಂವ್ ಶೈಲಿ ಮತ್ತು ಶೆಹರ್ ಶೈಲಿಯನ್ನು ವ್ಯಾಪಿಸಿರುವ 100 ಹೊಚ್ಚಹೊಸ ಕ್ರಿಸ್ಮಸ್ ಶಾಯರಿಗಳನ್ನು ಸೇರಿಸಲಾಗಿದೆ."
    },
    {
      "question": "ನಾನು ಕ್ರಿಸ್ಮಸ್ ಶುಭಾಶಯಗಳನ್ನು 77 ಭಾಷೆಗಳಲ್ಲಿ ನಕಲಿಸಬಹುದೇ?",
      "answer": "ಹೌದು, ZQ ಫೀಲಿಂಗ್ಸ್‌ನಲ್ಲಿರುವ ಎಲ್ಲಾ 125 ಕ್ರಿಸ್ಮಸ್ ಶಾಯರಿಗಳನ್ನು 1-ಕ್ಲಿಕ್ ನಕಲು ಮತ್ತು ಹಂಚಿಕೆಯೊಂದಿಗೆ 77 ಜಾಗತಿಕ ಭಾಷೆಗಳಲ್ಲಿ ಪೂರ್ವ-ಅನುವಾದಿಸಲಾಗಿದೆ."
    },
    {
      "question": "ಗಾಂವ್ ಮತ್ತು ಶೆಹರ್ ಶೈಲಿಯ ಕ್ರಿಸ್ಮಸ್ ಶಾಯರಿಗಳು ಯಾವುವು?",
      "answer": "ಗಾಂವ್ ಶೈಲಿಯು ಬೆಚ್ಚಗಿನ ದೇಸಿ ಗ್ರಾಮೀಣ ಪ್ರೀತಿಯನ್ನು ಹೊಂದಿದೆ, ಆದರೆ ಶೆಹರ್ ಶೈಲಿಯು ಆಧುನಿಕ ನಗರ ಹಬ್ಬದ ವೈಬ್‌ಗಳನ್ನು ತರುತ್ತದೆ."
    },
    {
      "question": "ಈ ಸಂಗ್ರಹಣೆಯು 100% ಉಚಿತವೇ?",
      "answer": "ಹೌದು, ZQ ಫೀಲಿಂಗ್ಸ್‌ನಲ್ಲಿರುವ ಎಲ್ಲಾ ವಿಷಯಗಳು WhatsApp ಮತ್ತು ಸಾಮಾಜಿಕ ಮಾಧ್ಯಮದಲ್ಲಿ ನಕಲಿಸಲು ಮತ್ತು ಹಂಚಿಕೊಳ್ಳಲು 100% ಉಚಿತವಾಗಿದೆ."
    }
  ],
  "ml": [
    {
      "question": "എന്താണ് ക്രിസ്മസ് ഷായാരി 2027?",
      "answer": "ക്രിസ്തുമസ് ഷായാരി 2027 ഹൃദയസ്പർശിയായ കവിതകളും യേശുക്രിസ്തുവിൻ്റെ ജനനം ആഘോഷിക്കാനും കുടുംബാംഗങ്ങളോടും സുഹൃത്തുക്കളോടും സന്തോഷം പങ്കിടാനുമുള്ള ആശംസകൾ ഉൾക്കൊള്ളുന്നു."
    },
    {
      "question": "100 പുതിയ ക്രിസ്മസ് ഷയാരികൾ ചേർത്തിട്ടുണ്ടോ?",
      "answer": "അതെ! കുടുംബം, സ്നേഹം, സുഹൃത്തുക്കൾ/തമാശ, ഗാവ് ശൈലി, ഷെഹർ ശൈലി എന്നിവയിൽ വ്യാപിച്ചുകിടക്കുന്ന 100 പുതിയ ക്രിസ്മസ് ഷായാരികൾ ചേർത്തു."
    },
    {
      "question": "എനിക്ക് ക്രിസ്മസ് ആശംസകൾ 77 ഭാഷകളിൽ പകർത്താനാകുമോ?",
      "answer": "അതെ, ZQ ഫീലിങ്ങിലെ എല്ലാ 125 ക്രിസ്മസ് ഷയാരികളും 1-ക്ലിക്ക് കോപ്പി & ഷെയർ ഉപയോഗിച്ച് 77 ആഗോള ഭാഷകളിലേക്ക് മുൻകൂട്ടി വിവർത്തനം ചെയ്തിട്ടുണ്ട്."
    },
    {
      "question": "ഗാവ്, ഷെഹർ ശൈലിയിലുള്ള ക്രിസ്മസ് ഷയാരികൾ എന്തൊക്കെയാണ്?",
      "answer": "ഗാവ് ശൈലിയിൽ ഊഷ്മളമായ ദേശി ഗ്രാമീണ പ്രണയം ഉണ്ട്, അതേസമയം ഷെഹർ ശൈലി ആധുനിക നഗര ഉത്സവ പ്രകമ്പനങ്ങൾ നൽകുന്നു."
    },
    {
      "question": "ഈ ശേഖരം 100% സൗജന്യമാണോ?",
      "answer": "അതെ, ZQ ഫീലിംഗ്സിലെ എല്ലാ ഉള്ളടക്കവും WhatsApp-ലും സോഷ്യൽ മീഡിയയിലും പകർത്താനും പങ്കിടാനും 100% സൗജന്യമാണ്."
    }
  ],
  "mr": [
    {
      "question": "ख्रिसमस शायरी 2027 काय आहे?",
      "answer": "ख्रिसमस शायरी 2027 मध्ये हृदयस्पर्शी कवितांचा समावेश आहे आणि येशू ख्रिस्ताचा जन्म साजरा करण्यासाठी आणि कुटुंब आणि मित्रांसह आनंद सामायिक करण्याच्या शुभेच्छा आहेत."
    },
    {
      "question": "100 नवीन ख्रिसमस शायरी जोडल्या आहेत?",
      "answer": "होय! फॅमिली, लव्ह, फ्रेंड्स/फनी, गाव स्टाइल आणि शेहेर स्टाईल अशा 100 नवीन ख्रिसमस शायरी जोडल्या गेल्या आहेत."
    },
    {
      "question": "मी 77 भाषांमध्ये ख्रिसमसच्या शुभेच्छा कॉपी करू शकतो?",
      "answer": "होय, ZQ फीलिंग्सवरील सर्व 125 ख्रिसमस शायरी 1-क्लिक कॉपी आणि शेअरसह 77 जागतिक भाषांमध्ये पूर्व-अनुवादित आहेत."
    },
    {
      "question": "गाव आणि शेहेर शैलीतील ख्रिसमस शायरी काय आहेत?",
      "answer": "गाव शैलीत उबदार देसी ग्रामीण प्रेम आहे, तर शेहेर शैली आधुनिक शहरी सणासुदीला आणते."
    },
    {
      "question": "हा संग्रह 100% विनामूल्य आहे का?",
      "answer": "होय, ZQ Feelings वरील सर्व सामग्री WhatsApp आणि सोशल मीडियावर कॉपी आणि शेअर करण्यासाठी 100% विनामूल्य आहे."
    }
  ],
  "gu": [
    {
      "question": "ક્રિસમસ શાયરી 2027 શું છે?",
      "answer": "ક્રિસમસ શાયરી 2027માં હૃદયસ્પર્શી કવિતાઓ છે અને ઈસુ ખ્રિસ્તના જન્મની ઉજવણી કરવા અને પરિવાર અને મિત્રો સાથે આનંદ વહેંચવાની શુભેચ્છાઓ છે."
    },
    {
      "question": "શું 100 નવી ક્રિસમસ શાયરી ઉમેરવામાં આવી છે?",
      "answer": "હા! ફેમિલી, લવ, ફ્રેન્ડ્સ/ફની, ગાંવ સ્ટાઈલ અને શેહર સ્ટાઈલમાં ફેલાયેલી 100 તદ્દન નવી ક્રિસમસ શાયરી ઉમેરવામાં આવી છે."
    },
    {
      "question": "શું હું 77 ભાષાઓમાં નાતાલની શુભેચ્છાઓ નકલ કરી શકું?",
      "answer": "હા, ZQ ફીલીંગ્સ પરની તમામ 125 ક્રિસમસ શાયરીઓ 1-ક્લિક કોપી અને શેર સાથે 77 વૈશ્વિક ભાષાઓમાં પૂર્વ-અનુવાદિત છે."
    },
    {
      "question": "ગાંવ અને શેહર શૈલીની ક્રિસમસ શાયરીઓ શું છે?",
      "answer": "ગાંવ શૈલીમાં ઉષ્માભર્યો દેશી ગ્રામીણ પ્રેમ જોવા મળે છે, જ્યારે શેહર શૈલી આધુનિક શહેરી ઉત્સવના વાઇબ્સ લાવે છે."
    },
    {
      "question": "શું આ સંગ્રહ 100% મફત છે?",
      "answer": "હા, ZQ ફીલિંગ્સ પરની તમામ સામગ્રી WhatsApp અને સોશિયલ મીડિયા પર કૉપિ અને શેર કરવા માટે 100% મફત છે."
    }
  ],
  "bn": [
    {
      "question": "ক্রিসমাস শায়রি 2027 কি?",
      "answer": "ক্রিসমাস শায়রি 2027 হৃদয়গ্রাহী কবিতা নিয়ে গঠিত এবং যিশু খ্রিস্টের জন্ম উদযাপন এবং পরিবার এবং বন্ধুদের সাথে আনন্দ ভাগ করে নেওয়ার শুভেচ্ছা।"
    },
    {
      "question": "100টি নতুন ক্রিসমাস শায়রি যোগ করা হয়েছে?",
      "answer": "হ্যাঁ! ফ্যামিলি, লাভ, ফ্রেন্ডস/ফানি, গাঁও স্টাইল এবং শেহের স্টাইলে 100টি নতুন ক্রিসমাস শায়রি যোগ করা হয়েছে।"
    },
    {
      "question": "আমি কি 77টি ভাষায় ক্রিসমাস শুভেচ্ছা অনুলিপি করতে পারি?",
      "answer": "হ্যাঁ, জেডকিউ ফিলিংস-এর সমস্ত 125টি ক্রিসমাস শায়রি 1-ক্লিক কপি এবং শেয়ার সহ 77টি বিশ্বব্যাপী ভাষায় পূর্ব-অনুবাদিত।"
    },
    {
      "question": "গাঁও এবং শেহের শৈলী ক্রিসমাস শায়রি কি?",
      "answer": "গাঁও শৈলীতে উষ্ণ দেশি গ্রামীণ প্রেম দেখা যায়, অন্যদিকে শেহের শৈলী আধুনিক শহুরে উৎসবের স্পন্দন নিয়ে আসে।"
    },
    {
      "question": "এই সংগ্রহ কি 100% বিনামূল্যে?",
      "answer": "হ্যাঁ, ZQ ফিলিংস-এর সমস্ত বিষয়বস্তু হোয়াটসঅ্যাপ এবং সোশ্যাল মিডিয়াতে কপি এবং শেয়ার করার জন্য 100% বিনামূল্যে।"
    }
  ],
  "pa": [
    {
      "question": "ਕ੍ਰਿਸਮਸ ਸ਼ਾਇਰੀ 2027 ਕੀ ਹੈ?",
      "answer": "ਕ੍ਰਿਸਮਸ ਸ਼ਾਇਰੀ 2027 ਵਿੱਚ ਦਿਲ ਨੂੰ ਛੂਹਣ ਵਾਲੀਆਂ ਕਵਿਤਾਵਾਂ ਸ਼ਾਮਲ ਹਨ ਅਤੇ ਯਿਸੂ ਮਸੀਹ ਦੇ ਜਨਮ ਦਾ ਜਸ਼ਨ ਮਨਾਉਣ ਅਤੇ ਪਰਿਵਾਰ ਅਤੇ ਦੋਸਤਾਂ ਨਾਲ ਖੁਸ਼ੀ ਸਾਂਝੀ ਕਰਨ ਦੀਆਂ ਇੱਛਾਵਾਂ ਹਨ।"
    },
    {
      "question": "ਕੀ 100 ਨਵੀਆਂ ਕ੍ਰਿਸਮਸ ਸ਼ਾਇਰੀਆਂ ਸ਼ਾਮਲ ਕੀਤੀਆਂ ਗਈਆਂ ਹਨ?",
      "answer": "ਹਾਂ! ਫੈਮਿਲੀ, ਲਵ, ਫ੍ਰੈਂਡਸ/ਫਨੀ, ਗਾਓਨ ਸਟਾਈਲ, ਅਤੇ ਸ਼ੇਰ ਸਟਾਈਲ ਵਿੱਚ ਫੈਲੀਆਂ 100 ਬਿਲਕੁਲ ਨਵੀਆਂ ਕ੍ਰਿਸਮਸ ਸ਼ਾਇਰੀਆਂ ਸ਼ਾਮਲ ਕੀਤੀਆਂ ਗਈਆਂ ਹਨ।"
    },
    {
      "question": "ਕੀ ਮੈਂ ਕ੍ਰਿਸਮਸ ਦੀਆਂ ਸ਼ੁਭਕਾਮਨਾਵਾਂ ਨੂੰ 77 ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਕਾਪੀ ਕਰ ਸਕਦਾ ਹਾਂ?",
      "answer": "ਹਾਂ, ZQ ਫੀਲਿੰਗਸ 'ਤੇ ਸਾਰੀਆਂ 125 ਕ੍ਰਿਸਮਸ ਸ਼ਾਇਰੀਆਂ 1-ਕਲਿੱਕ ਕਾਪੀ ਅਤੇ ਸ਼ੇਅਰ ਨਾਲ 77 ਗਲੋਬਲ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਪਹਿਲਾਂ ਤੋਂ ਅਨੁਵਾਦ ਕੀਤੀਆਂ ਗਈਆਂ ਹਨ।"
    },
    {
      "question": "ਗਾਓਨ ਅਤੇ ਸ਼ੇਰ ਸ਼ੈਲੀ ਦੀਆਂ ਕ੍ਰਿਸਮਸ ਸ਼ਾਇਰੀਆਂ ਕੀ ਹਨ?",
      "answer": "ਗਾਓਨ ਸ਼ੈਲੀ ਵਿੱਚ ਗਰਮ ਦੇਸੀ ਪੇਂਡੂ ਪਿਆਰ ਨੂੰ ਦਰਸਾਇਆ ਗਿਆ ਹੈ, ਜਦੋਂ ਕਿ ਸ਼ੈਹਰ ਸ਼ੈਲੀ ਆਧੁਨਿਕ ਸ਼ਹਿਰੀ ਤਿਉਹਾਰਾਂ ਦਾ ਮਾਹੌਲ ਲਿਆਉਂਦੀ ਹੈ।"
    },
    {
      "question": "ਕੀ ਇਹ ਸੰਗ੍ਰਹਿ 100% ਮੁਫ਼ਤ ਹੈ?",
      "answer": "ਹਾਂ, ZQ Feelings 'ਤੇ ਸਾਰੀ ਸਮੱਗਰੀ WhatsApp ਅਤੇ ਸੋਸ਼ਲ ਮੀਡੀਆ 'ਤੇ ਕਾਪੀ ਅਤੇ ਸ਼ੇਅਰ ਕਰਨ ਲਈ 100% ਮੁਫ਼ਤ ਹੈ।"
    }
  ],
  "or": [
    {
      "question": "ଖ୍ରୀଷ୍ଟମାସ ଶାୟାରି 2027 କ’ଣ?",
      "answer": "ଖ୍ରୀଷ୍ଟମାସ ଶାୟାରି 2027 ହୃଦୟସ୍ପର୍ଶୀ କବିତାଗୁଡ଼ିକୁ ନେଇ ଗଠିତ ଏବଂ ଯୀଶୁ ଖ୍ରୀଷ୍ଟଙ୍କ ଜନ୍ମଦିନ ପାଳନ କରିବାକୁ ଏବଂ ପରିବାର ଏବଂ ସାଙ୍ଗମାନଙ୍କ ସହିତ ଆନନ୍ଦ ବାଣ୍ଟିବାକୁ ଇଚ୍ଛା କରେ |"
    },
    {
      "question": "100 ନୂତନ ଖ୍ରୀଷ୍ଟମାସ ଶାୟାରିସ୍ ଯୋଗ କରାଯାଇଛି କି?",
      "answer": "ହଁ! ପରିବାର, ପ୍ରେମ, ବନ୍ଧୁ / ମଜାଳିଆ, ଗାଓନ୍ ଶ style ଳୀ, ଏବଂ ଶେର୍ ଶ style ଳୀରେ 100 ଟି ବ୍ରାଣ୍ଡ୍ ନୂତନ ଖ୍ରୀଷ୍ଟମାସ ଶାୟାରିସ୍ ବିସ୍ତାର କରାଯାଇଛି |"
    },
    {
      "question": "ମୁଁ 77 ଭାଷାରେ ଖ୍ରୀଷ୍ଟମାସ ଇଚ୍ଛା କପି କରିପାରିବି କି?",
      "answer": "ହଁ, ZQ ଅନୁଭବ ଉପରେ ଥିବା ସମସ୍ତ 125 ଖ୍ରୀଷ୍ଟମାସ ଶାୟାରିସ୍ 1 କ୍ଲିକ୍ କପି ଏବଂ ଅଂଶୀଦାର ସହିତ 77 ଟି ବିଶ୍ୱବ୍ୟାପୀ ଭାଷାରେ ପୂର୍ବ-ଅନୁବାଦିତ |"
    },
    {
      "question": "ଗାଓନ୍ ଏବଂ ଶେର୍ ଶ style ଳୀ ଖ୍ରୀଷ୍ଟମାସ ଶାୟାରିସ୍ କ’ଣ?",
      "answer": "ଗାଓନ୍ ଶ style ଳୀରେ ଉଷ୍ମ ଦେଶୀ ଗ୍ରାମୀଣ ପ୍ରେମ ବ features ଶିଷ୍ଟ୍ୟ ଥିବାବେଳେ ଶେହେର୍ ଶ style ଳୀ ଆଧୁନିକ ସହରୀ ଉତ୍ସବର ଉତ୍ସାହ ଆଣିଥାଏ |"
    },
    {
      "question": "ଏହି ସଂଗ୍ରହ 100% ମାଗଣା କି?",
      "answer": "ହଁ, ହ୍ ats ାଟସ୍ ଆପ୍ ଏବଂ ସୋସିଆଲ୍ ମିଡିଆରେ କପି ଏବଂ ସେୟାର କରିବାକୁ ZQ ଅନୁଭବ ଉପରେ ସମସ୍ତ ବିଷୟବସ୍ତୁ 100% ମାଗଣା |"
    }
  ],
  "as": [
    {
      "question": "খ্ৰীষ্টমাছ শ্বয়াৰী ২০২৭ কি?",
      "answer": "খ্ৰীষ্টমাছ শ্বয়াৰী ২০২৭ হৃদয়স্পৰ্শী কবিতাৰে গঠিত আৰু যীচু খ্ৰীষ্টৰ জন্ম উদযাপন আৰু পৰিয়াল আৰু বন্ধু-বান্ধৱীৰ সৈতে আনন্দৰ ভাগ-বতৰা কৰাৰ ইচ্ছা।"
    },
    {
      "question": "১০০ টা নতুন খ্ৰীষ্টমাছ শ্বয়াৰী সংযোজন কৰা হৈছে নেকি?",
      "answer": "হয়! পৰিয়াল, প্ৰেম, বন্ধু/মজাৰ, গাওঁ শৈলী, আৰু শ্বেহেৰ শৈলীৰ ১০০টা একেবাৰে নতুন খ্ৰীষ্টমাছ শ্বয়াৰী যোগ কৰা হৈছে।"
    },
    {
      "question": "বৰদিনৰ শুভেচ্ছা ৭৭টা ভাষাত কপি কৰিব পাৰিমনে?",
      "answer": "হয়, ZQ Feelings ৰ সকলো 125 খ্ৰীষ্টমাছ shayari 1-ক্লিক কপি & শ্বেয়াৰৰ সৈতে 77 বিশ্বব্যাপী ভাষাত পূৰ্ব অনুবাদ কৰা হৈছে।"
    },
    {
      "question": "গাওঁ আৰু শ্বেহেৰ ষ্টাইলৰ খ্ৰীষ্টমাছ শ্বয়াৰী কি?",
      "answer": "গাওঁ শৈলীত উষ্ণ দেশী গ্ৰাম্য প্ৰেমৰ বৈশিষ্ট্য আছে, আনহাতে শ্বেহেৰ শৈলীত আধুনিক নগৰীয়া উৎসৱমুখৰ ভাব আনে।"
    },
    {
      "question": "এই সংগ্ৰহ ১০০% বিনামূলীয়া নেকি?",
      "answer": "হয়, ZQ Feelings ৰ সকলো কন্টেন্ট হোৱাটছএপ আৰু ছচিয়েল মিডিয়াত কপি আৰু শ্বেয়াৰ কৰিবলৈ ১০০% বিনামূলীয়া।"
    }
  ],
  "ur": [
    {
      "question": "کرسمس شایری 2027 کیا ہے؟",
      "answer": "کرسمس شایری 2027 دل دہلا دینے والی نظموں پر مشتمل ہے اور یسوع مسیح کی پیدائش کا جشن منانے اور کنبہ اور دوستوں کے ساتھ خوشی بانٹنے کی خواہشات پر مشتمل ہے۔"
    },
    {
      "question": "کیا 100 نئی کرسمس شائریاں شامل کی گئی ہیں؟",
      "answer": "جی ہاں! فیملی، پیار، دوست/مضحکہ خیز، گاون اسٹائل، اور شہر اسٹائل پر پھیلی 100 بالکل نئی کرسمس شائریاں شامل کی گئی ہیں۔"
    },
    {
      "question": "کیا میں کرسمس کی خواہشات کو 77 زبانوں میں کاپی کر سکتا ہوں؟",
      "answer": "ہاں، ZQ Feelings پر تمام 125 کرسمس شائریاں 77 عالمی زبانوں میں 1-کلک کاپی اور شیئر کے ساتھ پہلے سے ترجمہ شدہ ہیں۔"
    },
    {
      "question": "گاون اور شہر کی طرز کی کرسمس شائریاں کیا ہیں؟",
      "answer": "گاون کے انداز میں گرم دیسی دیہی محبت شامل ہے، جب کہ شہر کا انداز جدید شہری تہواروں کو پیش کرتا ہے۔"
    },
    {
      "question": "کیا یہ مجموعہ 100% مفت ہے؟",
      "answer": "ہاں، ZQ Feelings پر موجود تمام مواد کو واٹس ایپ اور سوشل میڈیا پر کاپی اور شیئر کرنے کے لیے 100% مفت ہے۔"
    }
  ],
  "bho": [
    {
      "question": "क्रिसमस शायरी 2027 का ह?",
      "answer": "क्रिसमस शायरी 2027 सबसे सुंदर आ भावुक दू लाइन आ चार लाइन के कविता ह जवना से प्रभु यीशु के जन्म आ क्रिसमस के पवित्र त्योहार पर अपना प्रियजनन के शुभकामना भेजल जा सकेला।"
    },
    {
      "question": "का क्रिसमस के 100 गो नया कविता जोड़ल गइल बा?",
      "answer": "हँ, पुरान 25 गो कविता के ऊपर से 2027 खातिर 100 गो बिल्कुल नया क्रिसमस कविता (परिवार, प्रेमी, दोस्त, गाँव आ शहर के विधा में) जोड़ल गइल बा।"
    },
    {
      "question": "का रउवा 77 भाषा में क्रिसमस के शुभकामना के नकल कर सकेनी?",
      "answer": "जी हाँ, जेडक्यू फीलिंग पर उपलब्ध सगरी 125 क्रिसमस शायरी 77 गो ग्लोबल भाषा में 1 क्लिक कॉपी आ व्हाट्सएप शेयर के साथ उपलब्ध बा।"
    },
    {
      "question": "गाँव आ शहर के शैली के क्रिसमस कविता में का अंतर बा?",
      "answer": "गाँव शैली के कविता में देसी, सरल आ पारिवारिक मिठास बा, जबकि शहरी शैली में आधुनिक आ स्टाइलिश शैली बा।"
    },
    {
      "question": "का ई सब कविता शत-प्रतिशत मुफ्त बा?",
      "answer": "हँ, जेडक्यू फीलिंग पर सगरी शायरी 100% फ्री बा आ रउरा कबो भी आसानी से शेयर कर सकेनी।"
    }
  ],
  "bgc": [
    {
      "question": "क्रिसमस शायरी 2027 (Christmas Shayari 2027) क्या सै?",
      "answer": "क्रिसमस शायरी 2027 प्रभु यीशु के जन्म और क्रिसमस के पावन पर्व पर अपनों नै शुभकामनाएं भेजने के लिए सबसे सुंदर और भावुक दो-लाइन और चार-लाइन कविताएं सैं।"
    },
    {
      "question": "क्या 100 नई क्रिसमस शायरियाँ जोड़ी गई सैं?",
      "answer": "जी हाँ, पुरानी 25 शायरियों के ऊपर 100 बिल्कुल नई क्रिसमस शायरियाँ (परिवार, प्रेमियों, मित्रों, गाँव और शहर शैली में) 2027 के लिए जोड़ दी गई सैं।"
    },
    {
      "question": "क्या क्रिसमस विशेज नै 77 भाषाओं म्ह कॉपी कर सकते सैं?",
      "answer": "हाँ, ZQ Feelings पर उपलब्ध सभी 125 क्रिसमस शायरियाँ 77 वैश्विक भाषाओं म्ह 1-क्लिक कॉपी और व्हाट्सएप शेयर के साथ उपलब्ध सैं।"
    },
    {
      "question": "गाँव और शहर शैली की क्रिसमस शायरी म्ह क्या अंतर सै?",
      "answer": "गाँव शैली की शायरी म्ह देसी, सरल और पारिवारिक मिठास होती सै, जबकि शहर शैली म्ह आधुनिक और स्टाइलिश अंदाज़ होता सै।"
    },
    {
      "question": "क्या यह सभी शायरियाँ 100% फ्री सैं?",
      "answer": "जी हाँ, ZQ Feelings पर सभी शायरियाँ 100% निःशुल्क सैं और आप इन्हें किसी बी समय आसानी तै शेयर कर सकते सैं।"
    }
  ],
  "ne": [
    {
      "question": "क्रिसमस शायरी 2027 के हो?",
      "answer": "क्रिसमस शायरी 2027 मा हृदयस्पर्शी कविताहरू समावेश छन् र येशू ख्रीष्टको जन्म मनाउन र परिवार र साथीहरूसँग आनन्द साझा गर्न चाहानुहुन्छ।"
    },
    {
      "question": "के 100 नयाँ क्रिसमस शायरीहरू थपिएका छन्?",
      "answer": "हो! परिवार, प्रेम, साथीहरू/फनी, गाओन शैली, र शेर शैलीमा फैलिएको 100 ब्रान्ड-नयाँ क्रिसमस शायरीहरू थपिएका छन्।"
    },
    {
      "question": "के म 77 भाषाहरूमा क्रिसमस इच्छाहरू प्रतिलिपि गर्न सक्छु?",
      "answer": "हो, ZQ Feelings मा सबै 125 क्रिसमस शायरीहरू 1-क्लिक प्रतिलिपि र साझेदारीको साथ 77 विश्वव्यापी भाषाहरूमा पूर्व-अनुवाद गरिएका छन्।"
    },
    {
      "question": "गाओन र शेर शैली क्रिसमस शायरीहरू के हुन्?",
      "answer": "गाँउ शैलीले न्यानो देसी ग्रामीण प्रेमलाई देखाउँछ, जबकि शेहेर शैलीले आधुनिक शहरी चाडपर्वहरू ल्याउँछ।"
    },
    {
      "question": "के यो संग्रह 100% नि:शुल्क छ?",
      "answer": "हो, ZQ Feelings मा सबै सामग्री प्रतिलिपि गर्न र व्हाट्सएप र सोशल मिडियामा साझेदारी गर्न 100% नि:शुल्क छ।"
    }
  ],
  "en-US": [
    {
      "question": "What is Christmas Shayari 2027?",
      "answer": "Christmas Shayari 2027 consists of heartwarming poems and wishes to celebrate the birth of Jesus Christ and share joy with family and friends."
    },
    {
      "question": "Are 100 new Christmas shayaris added?",
      "answer": "Yes! 100 brand-new Christmas shayaris spanning Family, Love, Friends/Funny, Gaon style, and Sheher style have been added."
    },
    {
      "question": "Can I copy Christmas wishes in 77 languages?",
      "answer": "Yes, all 125 Christmas shayaris on ZQ Feelings are pre-translated across 77 global languages with 1-click copy & share."
    },
    {
      "question": "What are Gaon and Sheher style Christmas shayaris?",
      "answer": "Gaon style features warm desi rural love, while Sheher style brings modern urban festive vibes."
    },
    {
      "question": "Is this collection 100% free?",
      "answer": "Yes, all content on ZQ Feelings is 100% free to copy and share on WhatsApp and social media."
    }
  ],
  "en-GB": [
    {
      "question": "What is Christmas Shayari 2027?",
      "answer": "Christmas Shayari 2027 consists of heartwarming poems and wishes to celebrate the birth of Jesus Christ and share joy with family and friends."
    },
    {
      "question": "Are 100 new Christmas shayaris added?",
      "answer": "Yes! 100 brand-new Christmas shayaris spanning Family, Love, Friends/Funny, Gaon style, and Sheher style have been added."
    },
    {
      "question": "Can I copy Christmas wishes in 77 languages?",
      "answer": "Yes, all 125 Christmas shayaris on ZQ Feelings are pre-translated across 77 global languages with 1-click copy & share."
    },
    {
      "question": "What are Gaon and Sheher style Christmas shayaris?",
      "answer": "Gaon style features warm desi rural love, while Sheher style brings modern urban festive vibes."
    },
    {
      "question": "Is this collection 100% free?",
      "answer": "Yes, all content on ZQ Feelings is 100% free to copy and share on WhatsApp and social media."
    }
  ],
  "es": [
    {
      "question": "¿Qué es la Navidad Shayari 2027?",
      "answer": "Christmas Shayari 2027 consta de poemas conmovedores y deseos para celebrar el nacimiento de Jesucristo y compartir la alegría con familiares y amigos."
    },
    {
      "question": "¿Se agregan 100 nuevos shayaris navideños?",
      "answer": "¡Sí! Se han agregado 100 shayaris navideños nuevos que abarcan Familia, Amor, Amigos/Divertido, estilo Gaon y estilo Sheher."
    },
    {
      "question": "¿Puedo copiar deseos navideños en 77 idiomas?",
      "answer": "Sí, los 125 shayaris navideños de ZQ Feelings están pretraducidos a 77 idiomas globales con un solo clic para copiar y compartir."
    },
    {
      "question": "¿Qué son los shayaris navideños estilo Gaon y Sheher?",
      "answer": "El estilo Gaon presenta un cálido amor rural desi, mientras que el estilo Sheher aporta vibraciones festivas urbanas modernas."
    },
    {
      "question": "¿Esta colección es 100% gratuita?",
      "answer": "Sí, todo el contenido de ZQ Feelings es 100% gratuito y se puede copiar y compartir en WhatsApp y las redes sociales."
    }
  ],
  "pt": [
    {
      "question": "O que é o Natal Shayari 2027?",
      "answer": "O Natal Shayari 2027 consiste em poemas emocionantes e deseja celebrar o nascimento de Jesus Cristo e compartilhar alegria com a família e amigos."
    },
    {
      "question": "Foram adicionados 100 novos shayaris de Natal?",
      "answer": "Sim! Foram adicionados 100 shayaris de Natal totalmente novos, abrangendo Família, Amor, Amigos/Engraçado, estilo Gaon e estilo Sheher."
    },
    {
      "question": "Posso copiar desejos de Natal em 77 idiomas?",
      "answer": "Sim, todos os 125 shayaris de Natal no ZQ Feelings são pré-traduzidos em 77 idiomas globais com cópia e compartilhamento com 1 clique."
    },
    {
      "question": "O que são shayaris de Natal no estilo Gaon e Sheher?",
      "answer": "O estilo Gaon apresenta um amor rural desi caloroso, enquanto o estilo Sheher traz vibrações festivas urbanas modernas."
    },
    {
      "question": "Esta coleção é 100% gratuita?",
      "answer": "Sim, todo o conteúdo do ZQ Feelings é 100% gratuito para copiar e compartilhar no WhatsApp e nas redes sociais."
    }
  ],
  "fr": [
    {
      "question": "Qu’est-ce que le Shayari de Noël 2027 ?",
      "answer": "Christmas Shayari 2027 se compose de poèmes et de vœux réconfortants pour célébrer la naissance de Jésus-Christ et partager la joie avec la famille et les amis."
    },
    {
      "question": "100 nouveaux shayaris de Noël sont-ils ajoutés ?",
      "answer": "Oui! 100 nouveaux shayaris de Noël couvrant les styles Famille, Amour, Amis/Drôle, Gaon et Sheher ont été ajoutés."
    },
    {
      "question": "Puis-je copier des vœux de Noël en 77 langues ?",
      "answer": "Oui, les 125 shayaris de Noël sur ZQ Feelings sont pré-traduits dans 77 langues mondiales avec copie et partage en 1 clic."
    },
    {
      "question": "Que sont les shayaris de Noël de style Gaon et Sheher ?",
      "answer": "Le style Gaon présente un amour rural chaleureux desi, tandis que le style Sheher apporte une ambiance festive urbaine moderne."
    },
    {
      "question": "Cette collection est-elle 100% gratuite ?",
      "answer": "Oui, tout le contenu de ZQ Feelings peut être copié et partagé à 100 % gratuitement sur WhatsApp et les réseaux sociaux."
    }
  ],
  "de": [
    {
      "question": "Was ist Weihnachts-Shayari 2027?",
      "answer": "Christmas Shayari 2027 besteht aus herzerwärmenden Gedichten und Wünschen, um die Geburt Jesu Christi zu feiern und Freude mit Familie und Freunden zu teilen."
    },
    {
      "question": "Werden 100 neue Weihnachts-Shayaris hinzugefügt?",
      "answer": "Ja! 100 brandneue Weihnachts-Shayaris aus den Bereichen Familie, Liebe, Freunde/Lustig, Gaon-Stil und Sheher-Stil wurden hinzugefügt."
    },
    {
      "question": "Kann ich Weihnachtswünsche in 77 Sprachen kopieren?",
      "answer": "Ja, alle 125 Weihnachts-Shayaris auf ZQ Feelings sind in 77 globale Sprachen vorübersetzt und können mit nur einem Klick kopiert und geteilt werden."
    },
    {
      "question": "Was sind Weihnachts-Shayaris im Gaon- und Sheher-Stil?",
      "answer": "Der Gaon-Stil zeichnet sich durch warme Desi-Landliebe aus, während der Sheher-Stil moderne, urbane, festliche Atmosphäre vermittelt."
    },
    {
      "question": "Ist diese Sammlung 100 % kostenlos?",
      "answer": "Ja, alle Inhalte auf ZQ Feelings können zu 100 % kostenlos kopiert und auf WhatsApp und sozialen Medien geteilt werden."
    }
  ],
  "it": [
    {
      "question": "Cos'è il Natale Shayari 2027?",
      "answer": "Christmas Shayari 2027 è composto da poesie commoventi e desidera celebrare la nascita di Gesù Cristo e condividere la gioia con la famiglia e gli amici."
    },
    {
      "question": "Sono stati aggiunti 100 nuovi shayaris di Natale?",
      "answer": "SÌ! Sono stati aggiunti 100 nuovissimi shayaris natalizi che spaziano da Famiglia, Amore, Amici/Divertimento, stile Gaon e stile Sheher."
    },
    {
      "question": "Posso copiare gli auguri di Natale in 77 lingue?",
      "answer": "Sì, tutti i 125 shayaris di Natale su ZQ Feelings sono pretradotti in 77 lingue globali con copia e condivisione con 1 clic."
    },
    {
      "question": "Cosa sono gli shayaris natalizi in stile Gaon e Sheher?",
      "answer": "Lo stile Gaon è caratterizzato dal caldo amore rurale desi, mentre lo stile Sheher porta moderne vibrazioni festive urbane."
    },
    {
      "question": "Questa raccolta è gratuita al 100%?",
      "answer": "Sì, tutti i contenuti di ZQ Feelings possono essere copiati e condivisi al 100% gratuitamente su WhatsApp e sui social media."
    }
  ],
  "ja": [
    {
      "question": "クリスマスシャヤリ2027とは何ですか?",
      "answer": "クリスマス シャヤリ 2027 は、心温まる詩で構成されており、イエス キリストの誕生を祝い、家族や友人と喜びを分かち合いたいという願いが込められています。"
    },
    {
      "question": "新しいクリスマスシャヤリが100人追加される？",
      "answer": "はい！家族、愛、友達/面白い、ガオン スタイル、シェハー スタイルにわたる 100 の新しいクリスマス シャヤリが追加されました。"
    },
    {
      "question": "クリスマスの願い事を 77 か国語でコピーできますか?",
      "answer": "はい、ZQ Feelings の 125 のクリスマス シャヤリはすべて、1 クリックでコピーして共有するだけで 77 の世界言語に事前翻訳されています。"
    },
    {
      "question": "ガオンとシェハー流のクリスマスシャヤリとは？",
      "answer": "Gaon スタイルは温かみのあるデジの田舎への愛を特徴とし、Sheher スタイルはモダンで都会的なお祭りの雰囲気をもたらします。"
    },
    {
      "question": "このコレクションは完全に無料ですか?",
      "answer": "はい、ZQ Feelings のすべてのコンテンツは完全に無料でコピーし、WhatsApp やソーシャル メディアで共有できます。"
    }
  ],
  "ko": [
    {
      "question": "크리스마스 Shayari 2027은 무엇입니까?",
      "answer": "2027년 크리스마스 샤야리(Christmas Shayari)는 예수 그리스도의 탄생을 축하하고 가족, 친구들과 기쁨을 나누기를 바라는 마음이 따뜻해지는 시와 소망으로 구성되어 있습니다."
    },
    {
      "question": "새로운 크리스마스 샤야리스 100개가 추가되나요?",
      "answer": "예! Family, Love, Friends/Funny, Gaon 스타일, Sheher 스타일을 아우르는 새로운 크리스마스 샤야리 100개가 추가되었습니다."
    },
    {
      "question": "77개 언어로 크리스마스 소원을 복사할 수 있나요?",
      "answer": "예, ZQ Feelings의 크리스마스 샤야리스 125개는 모두 원클릭 복사 및 공유를 통해 전 세계 77개 언어로 사전 번역되어 있습니다."
    },
    {
      "question": "가온앤셰허 스타일의 크리스마스 샤야리스란?",
      "answer": "가온 스타일은 따뜻한 농촌 사랑을 담고 있으며, 셰허 스타일은 현대적인 도시 축제 분위기를 선사합니다."
    },
    {
      "question": "이 컬렉션은 100% 무료인가요?",
      "answer": "예, ZQ Feelings의 모든 콘텐츠는 100% 무료로 복사하고 WhatsApp 및 소셜 미디어에 공유할 수 있습니다."
    }
  ],
  "ar": [
    {
      "question": "ما هو عيد الميلاد Shayari 2027؟",
      "answer": "يتكون عيد الميلاد Shayari 2027 من قصائد دافئة ورغبات للاحتفال بميلاد يسوع المسيح ومشاركة الفرح مع العائلة والأصدقاء."
    },
    {
      "question": "هل تمت إضافة 100 شعرية جديدة لعيد الميلاد؟",
      "answer": "نعم! تمت إضافة 100 شعرية عيد الميلاد جديدة تمامًا تشمل العائلة والحب والأصدقاء/المضحك وأسلوب Gaon وأسلوب Sheher."
    },
    {
      "question": "هل يمكنني نسخ رغبات عيد الميلاد بـ 77 لغة؟",
      "answer": "نعم، تمت ترجمة جميع أشعار عيد الميلاد البالغ عددها 125 على ZQ Feelings مسبقًا عبر 77 لغة عالمية بنقرة واحدة للنسخ والمشاركة."
    },
    {
      "question": "ما هي قصائد عيد الميلاد على طراز Gaon وSheher؟",
      "answer": "يتميز أسلوب غاون بالحب الريفي الدافئ، بينما يجلب أسلوب شيهير أجواء احتفالية حضرية حديثة."
    },
    {
      "question": "هل هذه المجموعة مجانية 100%؟",
      "answer": "نعم، كل المحتوى الموجود على ZQ Feelings قابل للنسخ والمشاركة مجانًا بنسبة 100% على WhatsApp ووسائل التواصل الاجتماعي."
    }
  ],
  "th": [
    {
      "question": "คริสต์มาส Shayari 2027 คืออะไร?",
      "answer": "Christmas Shayari 2027 ประกอบด้วยบทกวีที่ทำให้อบอุ่นใจและความปรารถนาที่จะเฉลิมฉลองการประสูติของพระเยซูคริสต์ และแบ่งปันความสุขกับครอบครัวและเพื่อนฝูง"
    },
    {
      "question": "มีการเพิ่ม Shayari คริสต์มาสใหม่ 100 รายการหรือไม่",
      "answer": "ใช่! เพิ่ม Shayari คริสต์มาสใหม่ล่าสุด 100 แบบ ได้แก่ สไตล์ครอบครัว ความรัก เพื่อน/ตลก สไตล์ Gaon และสไตล์ Sheher"
    },
    {
      "question": "ฉันสามารถคัดลอกคำอวยพรคริสต์มาสใน 77 ภาษาได้หรือไม่?",
      "answer": "ใช่ Shayari คริสต์มาสทั้ง 125 รายการบน ZQ Feelings ได้รับการแปลล่วงหน้าใน 77 ภาษาทั่วโลกด้วยการคัดลอกและแชร์ในคลิกเดียว"
    },
    {
      "question": "Shayari คริสต์มาสสไตล์ Gaon และ Sheher คืออะไร?",
      "answer": "สไตล์ Gaon สื่อถึงความรักอันอบอุ่นในชนบท ในขณะที่สไตล์ Sheher ให้ความรู้สึกรื่นเริงในเมืองสมัยใหม่"
    },
    {
      "question": "คอลเลกชันนี้ฟรี 100% หรือไม่",
      "answer": "ใช่ เนื้อหาทั้งหมดใน ZQ Feelings สามารถคัดลอกและแชร์บน WhatsApp และโซเชียลมีเดียได้ฟรี 100%"
    }
  ],
  "tl": [
    {
      "question": "Ano ang Christmas Shayari 2027?",
      "answer": "Ang Christmas Shayari 2027 ay binubuo ng mga nakakapanabik na tula at mga hangarin na ipagdiwang ang kapanganakan ni Hesukristo at ibahagi ang kagalakan sa pamilya at mga kaibigan."
    },
    {
      "question": "Nadagdag ba ang 100 bagong Christmas shayaris?",
      "answer": "Oo! Naidagdag ang 100 bagong Christmas shayaris na sumasaklaw sa Pamilya, Pag-ibig, Kaibigan/Nakakatawa, istilong Gaon, at istilong Sheher."
    },
    {
      "question": "Maaari ko bang kopyahin ang mga pagbati sa Pasko sa 77 mga wika?",
      "answer": "Oo, lahat ng 125 Christmas shayari sa ZQ Feelings ay paunang isinalin sa 77 pandaigdigang wika na may 1-click na kopya at ibahagi."
    },
    {
      "question": "Ano ang Gaon at Sheher style Christmas shayaris?",
      "answer": "Nagtatampok ang Gaon style ng mainit na desi rural love, habang ang Sheher style ay nagdudulot ng modernong urban festive vibes."
    },
    {
      "question": "100% libre ba ang koleksyong ito?",
      "answer": "Oo, lahat ng content sa ZQ Feelings ay 100% libre para kopyahin at ibahagi sa WhatsApp at social media."
    }
  ],
  "ru": [
    {
      "question": "Что такое Рождественский Шаяри 2027 года?",
      "answer": "Рождественский Шаяри 2027 состоит из душевных стихов и пожеланий отпраздновать рождение Иисуса Христа и поделиться радостью с семьей и друзьями."
    },
    {
      "question": "Добавлено ли 100 новых рождественских шаяри?",
      "answer": "Да! Добавлено 100 совершенно новых рождественских шаяри, охватывающих «Семью», «Любовь», «Друзья/Веселые», «Гаон» и «Шехер»."
    },
    {
      "question": "Могу ли я скопировать рождественские пожелания на 77 языках?",
      "answer": "Да, все 125 рождественских шаяри на ZQ Feelings предварительно переведены на 77 языков мира, и их можно скопировать и поделиться одним щелчком мыши."
    },
    {
      "question": "Что такое рождественские шаяри в стиле Гаона и Шехера?",
      "answer": "Стиль Gaon воплощает теплую деревенскую любовь, а стиль Sheher привносит современную городскую праздничную атмосферу."
    },
    {
      "question": "Эта коллекция на 100% бесплатна?",
      "answer": "Да, весь контент ZQ Feelings на 100% бесплатен для копирования и распространения в WhatsApp и социальных сетях."
    }
  ],
  "zh-CN": [
    {
      "question": "2027 年圣诞节 Shayari 是什么？",
      "answer": "2027 年圣诞节 Shayari 包含温馨的诗歌和祝福，庆祝耶稣基督的诞生并与家人和朋友分享欢乐。"
    },
    {
      "question": "是否添加了 100 个新的圣诞 Shayaris？",
      "answer": "是的！添加了 100 个全新的圣诞 Shayaris，涵盖家庭、爱情、朋友/搞笑、Gaon 风格和 Sheher 风格。"
    },
    {
      "question": "我可以用 77 种语言复制圣诞祝福吗？",
      "answer": "是的，ZQ Feelings 上的所有 125 条圣诞祝福语都已预先翻译成 77 种全球语言，只需一键复制和分享即可。"
    },
    {
      "question": "Gaon 和 Sheher 风格的圣诞 Shayaris 是什么？",
      "answer": "Gaon风格带有热情的德斯乡村爱情，而Sheher风格则带来现代都市的喜庆氛围。"
    },
    {
      "question": "这个合集是100%免费的吗？",
      "answer": "是的，ZQ Feelings 上的所有内容均可 100% 免费复制并在 WhatsApp 和社交媒体上分享。"
    }
  ],
  "id": [
    {
      "question": "Apa itu Shayari Natal 2027?",
      "answer": "Shayari Natal 2027 terdiri dari puisi-puisi yang mengharukan dan harapan untuk merayakan kelahiran Yesus Kristus serta berbagi kegembiraan dengan keluarga dan teman."
    },
    {
      "question": "Apakah 100 shayaris Natal baru ditambahkan?",
      "answer": "Ya! 100 shayaris Natal baru yang mencakup Keluarga, Cinta, Teman/Lucu, gaya Gaon, dan gaya Sheher telah ditambahkan."
    },
    {
      "question": "Bisakah saya menyalin ucapan selamat Natal dalam 77 bahasa?",
      "answer": "Ya, ke-125 shayaris Natal di ZQ Feelings telah diterjemahkan sebelumnya ke dalam 77 bahasa global dengan salin & bagikan 1-klik."
    },
    {
      "question": "Apa shayaris Natal gaya Gaon dan Sheher?",
      "answer": "Gaya Gaon menampilkan cinta pedesaan yang hangat, sedangkan gaya Sheher menghadirkan suasana meriah perkotaan modern."
    },
    {
      "question": "Apakah koleksi ini 100% gratis?",
      "answer": "Ya, semua konten di ZQ Feelings 100% gratis untuk disalin dan dibagikan di WhatsApp dan media sosial."
    }
  ],
  "tr": [
    {
      "question": "Noel Shayari 2027 nedir?",
      "answer": "Noel Shayari 2027, yürek ısıtan şiirlerden ve İsa Mesih'in doğumunu kutlamak ve sevinci aileniz ve arkadaşlarınızla paylaşmak için dileklerden oluşur."
    },
    {
      "question": "100 yeni Noel shayari eklendi mi?",
      "answer": "Evet! Aile, Aşk, Arkadaşlar/Komik, Gaon stili ve Sheher stilini kapsayan 100 yeni Noel shayari eklendi."
    },
    {
      "question": "Noel dileklerini 77 dilde kopyalayabilir miyim?",
      "answer": "Evet, ZQ Feelings'teki 125 Noel shayarisinin tümü, tek tıklamayla kopyala ve paylaş özelliğiyle 77 küresel dile önceden çevrilmiştir."
    },
    {
      "question": "Gaon ve Sheher tarzı Noel shayarileri nelerdir?",
      "answer": "Gaon stili sıcak desi kırsal sevgisini yansıtırken, Sheher stili modern kentsel şenlik havasını getiriyor."
    },
    {
      "question": "Bu koleksiyon %100 ücretsiz mi?",
      "answer": "Evet, ZQ Feelings'teki tüm içeriğin kopyalanması ve WhatsApp ve sosyal medyada paylaşılması %100 ücretsizdir."
    }
  ],
  "vi": [
    {
      "question": "Giáng sinh Shayari 2027 là gì?",
      "answer": "Giáng sinh Shayari 2027 bao gồm những bài thơ cảm động và những lời chúc mừng sự ra đời của Chúa Giêsu Kitô và chia sẻ niềm vui với gia đình và bạn bè."
    },
    {
      "question": "Có phải 100 shayaris Giáng sinh mới được thêm vào không?",
      "answer": "Đúng! 100 shayaris Giáng sinh hoàn toàn mới bao gồm phong cách Gia đình, Tình yêu, Bạn bè/Hài hước, Gaon và phong cách Sheher đã được thêm vào."
    },
    {
      "question": "Tôi có thể sao chép lời chúc Giáng sinh bằng 77 ngôn ngữ không?",
      "answer": "Có, tất cả 125 shayaris Giáng sinh trên ZQ Feelings đều được dịch trước sang 77 ngôn ngữ toàn cầu với tính năng sao chép và chia sẻ chỉ bằng 1 cú nhấp chuột."
    },
    {
      "question": "Shayaris Giáng sinh theo phong cách Gaon và Sheher là gì?",
      "answer": "Phong cách Gaon thể hiện tình yêu nông thôn desi ấm áp, trong khi phong cách Sheher mang đến cảm giác lễ hội thành thị hiện đại."
    },
    {
      "question": "Bộ sưu tập này có miễn phí 100% không?",
      "answer": "Có, tất cả nội dung trên ZQ Feelings đều được sao chép và chia sẻ miễn phí 100% trên WhatsApp và mạng xã hội."
    }
  ],
  "nl": [
    {
      "question": "Wat is Kerstmis Shayari 2027?",
      "answer": "Christmas Shayari 2027 bestaat uit hartverwarmende gedichten en wensen om de geboorte van Jezus Christus te vieren en vreugde te delen met familie en vrienden."
    },
    {
      "question": "Zijn er 100 nieuwe kerst-shayaris toegevoegd?",
      "answer": "Ja! Er zijn 100 gloednieuwe kerst-shayaris toegevoegd, waaronder Familie, Liefde, Vrienden/Grappig, Gaon-stijl en Sheher-stijl."
    },
    {
      "question": "Kan ik kerstwensen in 77 talen kopiëren?",
      "answer": "Ja, alle 125 kerst-shayaris op ZQ Feelings zijn vooraf vertaald in 77 wereldwijde talen met kopiëren en delen met 1 klik."
    },
    {
      "question": "Wat zijn kerstshayaris in Gaon- en Sheher-stijl?",
      "answer": "De Gaon-stijl kenmerkt zich door warme desi-landelijke liefde, terwijl de Sheher-stijl moderne, stedelijke, feestelijke sfeer met zich meebrengt."
    },
    {
      "question": "Is deze collectie 100% gratis?",
      "answer": "Ja, alle inhoud op ZQ Feelings is 100% gratis te kopiëren en te delen op WhatsApp en sociale media."
    }
  ],
  "pl": [
    {
      "question": "Co to jest Boże Narodzenie Shayari 2027?",
      "answer": "Christmas Shayari 2027 składa się z podnoszących na duchu wierszy i życzeń uczczenia narodzin Jezusa Chrystusa oraz dzielenia się radością z rodziną i przyjaciółmi."
    },
    {
      "question": "Czy dodano 100 nowych świątecznych shayari?",
      "answer": "Tak! Dodano 100 zupełnie nowych świątecznych shayari obejmujących rodzinę, miłość, przyjaciół/zabawę, styl Gaona i styl Shehera."
    },
    {
      "question": "Czy mogę skopiować życzenia świąteczne w 77 językach?",
      "answer": "Tak, wszystkie 125 świątecznych shayari w ZQ Feelings jest wstępnie przetłumaczonych na 77 języków z całego świata, co umożliwia kopiowanie i udostępnianie jednym kliknięciem."
    },
    {
      "question": "Czym są świąteczne shayari w stylu Gaona i Shehera?",
      "answer": "Styl Gaon charakteryzuje się ciepłą, desi wiejską miłością, a styl Sheher wnosi nowoczesny, miejski, świąteczny klimat."
    },
    {
      "question": "Czy ta kolekcja jest w 100% darmowa?",
      "answer": "Tak, całą zawartość ZQ Feelings można w 100% bezpłatnie kopiować i udostępniać w WhatsApp i mediach społecznościowych."
    }
  ],
  "fa": [
    {
      "question": "کریسمس شایاری 2027 چیست؟",
      "answer": "کریسمس شایاری 2027 شامل اشعار و آرزوهای دلگرم کننده برای جشن تولد عیسی مسیح و به اشتراک گذاشتن شادی با خانواده و دوستان است."
    },
    {
      "question": "آیا 100 شایاری کریسمس جدید اضافه شده است؟",
      "answer": "بله! 100 شایاری با نام تجاری جدید کریسمس شامل خانواده، عشق، دوستان/خنده دار، سبک Gaon و سبک Sheher اضافه شده است."
    },
    {
      "question": "آیا می توانم آرزوهای کریسمس را به 77 زبان کپی کنم؟",
      "answer": "بله، همه 125 شایاری کریسمس در ZQ Feelings در 77 زبان جهانی با یک کلیک کپی و اشتراک گذاری از قبل ترجمه شده اند."
    },
    {
      "question": "شایاری های کریسمس به سبک Gaon و Sheher چیست؟",
      "answer": "سبک گائون دارای عشق روستایی گرم دسی است، در حالی که سبک Sheher حال و هوای جشن شهری مدرن را به ارمغان می آورد."
    },
    {
      "question": "آیا این مجموعه 100% رایگان است؟",
      "answer": "بله، تمام محتوای ZQ Feelings برای کپی و اشتراک گذاری در واتس اپ و رسانه های اجتماعی 100٪ رایگان است."
    }
  ]
};

export const CHRISTMAS_35_FAQS = new Proxy(rawChristmasFaqs, {
  get(target, prop) {
    if (typeof prop === 'string' && !target[prop]) {
      return target['en-US'] || target['hi'];
    }
    return target[prop as string];
  }
});

export const CHRISTMAS_35_PACKS: Record<string, Record<string, readonly [string, string, string]>> = {};

const rawChristmasSeo: Record<string, ChristmasLangSeo> = {
  "hi": {
    "title": "125 क्रिसमस शायरी 2027 - हैप्पी क्रिसमस डे विशेज शायरी | ZQ Feelings",
    "h1": "क्रिसमस शायरी 2027 - हैप्पी क्रिसमस डे विशेज और संदेश",
    "description": "125+ सर्वश्रेष्ठ क्रिसमस शायरी 2027। मेरी क्रिसमस विशेज, सांता क्लॉस कोट्स और यीशु मसीह संदेश 1-क्लिक में कॉपी और व्हाट्सएप पर शेयर करें。",
    "introText": "क्रिसमस 2027 के पावन अवसर पर परिवार, प्रेमियों और दोस्तों के लिए दिल से लिखी गई 125 बेहतरीन क्रिसमस शायरियाँ। एक क्लिक में कॉपी और शेयर करें।",
    "offerTitle": "क्रिसमस गिफ्ट ऑफर देखें",
    "offerBtn": "ऑफर देखें",
    "offerSubtitle": "मेरी क्रिसमस और न्यू ईयर के लिए विशेष उपहार और फेस्टिव डील्स"
  },
  "hi-Latn": {
    "title": "125 Christmas Shayari 2027 in Hinglish - Happy Christmas Day Wishes | ZQ Feelings",
    "h1": "Christmas Shayari 2027 - Merry Christmas Wishes aur Messages",
    "description": "100+ Best Merry Christmas Wishes 2027 in Hinglish, Santa Claus quotes & greetings for family & friends. Copy & share on WhatsApp. Christmas 25 Dec 2027.",
    "introText": "Merry Christmas 2027! Explore 125 original Christmas wishes and Shayari pre-translated with easy copy & share for WhatsApp & Instagram.",
    "offerTitle": "Christmas Gift Offers",
    "offerBtn": "View Offers",
    "offerSubtitle": "Special gift deals and festive offers for Merry Christmas"
  },
  "ta": {
    "title": "தமிழில் 200 சிறந்த கிறிஸ்துமஸ் வாழ்த்துக்கள் & கவிதை 2027 | ZQ Feelings",
    "h1": "125 இனிய கிறிஸ்துமஸ் வாழ்த்துக்கள், ஷயாரி மற்றும் செய்திகள் 2027",
    "description": "100+ சிறந்த மெர்ரி கிறிஸ்துமஸ் வாழ்த்துக்கள் 2027 ஆங்கிலத்தில், சாண்டா கிளாஸ் மேற்கோள்கள் & குடும்பத்தினருக்கும் நண்பர்களுக்கும் வாழ்த்துக்கள். நகலெடுத்து வாட்ஸ்அப்பில் பகிரவும். கிறிஸ்துமஸ் 25 டிசம்ப",
    "introText": "2027 ஆம் ஆண்டிற்கான 125 அசல் மெர்ரி கிறிஸ்மஸ் வாழ்த்துகள் மற்றும் ஷயாரியை எளிதாக நகலெடுத்து, குடும்பத்தினருக்கும் நண்பர்களுக்கும் பகிரவும்.",
    "offerTitle": "கிறிஸ்துமஸ் பரிசு சலுகைகளைப் பார்க்கவும்",
    "offerBtn": "சலுகைகளைக் காண்க",
    "offerSubtitle": "மெர்ரி கிறிஸ்துமஸிற்கான சிறந்த பண்டிகை ஒப்பந்தங்கள், பரிசு தடைகள் மற்றும் இனிப்புகள்"
  },
  "te": {
    "title": "తెలుగులో 200 బెస్ట్ క్రిస్మస్ శుభాకాంక్షలు & కవితలు 2027 | ZQ Feelings",
    "h1": "125 హ్యాపీ క్రిస్మస్ శుభాకాంక్షలు, షాయారీ మరియు సందేశాలు 2027",
    "description": "100+ బెస్ట్ మెర్రీ క్రిస్మస్ శుభాకాంక్షలు 2027 ఆంగ్లంలో, కుటుంబం & స్నేహితులకు శాంతా క్లాజ్ కోట్స్ & గ్రీటింగ్‌లు. WhatsAppలో కాపీ చేసి షేర్ చేయండి. క్రిస్మస్ 25 డిసెంబర్ 2027.",
    "introText": "2027 కోసం 125 అసలైన మెర్రీ క్రిస్మస్ శుభాకాంక్షలు మరియు షాయారీని సులువు కాపీతో ముందే అనువదించండి & కుటుంబం మరియు స్నేహితుల కోసం భాగస్వామ్యం చేయండి.",
    "offerTitle": "క్రిస్మస్ గిఫ్ట్ ఆఫర్‌లను వీక్షించండి",
    "offerBtn": "ఆఫర్‌లను వీక్షించండి",
    "offerSubtitle": "మెర్రీ క్రిస్మస్ కోసం ఉత్తమ పండుగ డీల్‌లు, గిఫ్ట్ హ్యాంపర్‌లు & స్వీట్లు"
  },
  "kn": {
    "title": "ಕನ್ನಡದಲ್ಲಿ 200 ಅತ್ಯುತ್ತಮ ಕ್ರಿಸ್ಮಸ್ ಶುಭಾಶಯಗಳು ಮತ್ತು ಕವನ 2027 | ZQ Feelings",
    "h1": "125 ಹ್ಯಾಪಿ ಕ್ರಿಸ್ಮಸ್ ಶುಭಾಶಯಗಳು, ಶಾಯರಿ ಮತ್ತು ಸಂದೇಶಗಳು 2027",
    "description": "100+ ಅತ್ಯುತ್ತಮ ಮೆರ್ರಿ ಕ್ರಿಸ್ಮಸ್ ಶುಭಾಶಯಗಳು 2027, ಸಾಂಟಾ ಕ್ಲಾಸ್ ಉಲ್ಲೇಖಗಳು ಮತ್ತು ಕುಟುಂಬ ಮತ್ತು ಸ್ನೇಹಿತರಿಗೆ ಶುಭಾಶಯಗಳು. WhatsApp ನಲ್ಲಿ ನಕಲಿಸಿ ಮತ್ತು ಹಂಚಿಕೊಳ್ಳಿ. ಕ್ರಿಸ್ಮಸ್ 25 ಡಿಸೆಂಬರ್ 2027.",
    "introText": "125 ಮೂಲ ಮೆರ್ರಿ ಕ್ರಿಸ್ಮಸ್ ಶುಭಾಶಯಗಳನ್ನು ಅನ್ವೇಷಿಸಿ ಮತ್ತು 2027 ರ ಶಾಯರಿಯನ್ನು ಪೂರ್ವ-ಅನುವಾದವನ್ನು ಸುಲಭವಾದ ನಕಲು ಮತ್ತು ಕುಟುಂಬ ಮತ್ತು ಸ್ನೇಹಿತರಿಗಾಗಿ ಹಂಚಿಕೊಳ್ಳಿ.",
    "offerTitle": "ಕ್ರಿಸ್ಮಸ್ ಉಡುಗೊರೆ ಕೊಡುಗೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
    "offerBtn": "ಕೊಡುಗೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
    "offerSubtitle": "ಮೆರ್ರಿ ಕ್ರಿಸ್‌ಮಸ್‌ಗಾಗಿ ಅತ್ಯುತ್ತಮ ಹಬ್ಬದ ಡೀಲ್‌ಗಳು, ಗಿಫ್ಟ್ ಹ್ಯಾಂಪರ್‌ಗಳು ಮತ್ತು ಸಿಹಿತಿಂಡಿಗಳು"
  },
  "ml": {
    "title": "മലയാളത്തിൽ 200 മികച്ച ക്രിസ്മസ് ആശംസകളും കവിതകളും 2027 | ZQ Feelings",
    "h1": "125 ക്രിസ്മസ് ആശംസകൾ, ഷായാരി, സന്ദേശങ്ങൾ 2027",
    "description": "ഇംഗ്ലീഷിൽ 100+ ക്രിസ്മസ് ആശംസകൾ 2027, കുടുംബത്തിനും സുഹൃത്തുക്കൾക്കും സാന്താക്ലോസ് ഉദ്ധരണികളും ആശംസകളും. WhatsApp-ൽ പകർത്തി പങ്കിടുക. ക്രിസ്മസ് 25 ഡിസംബർ 2027.",
    "introText": "2027-ലെ 125 യഥാർത്ഥ മെറി ക്രിസ്മസ് ആശംസകളും ഷായാരിയും എളുപ്പത്തിൽ പകർത്തി, കുടുംബാംഗങ്ങൾക്കും സുഹൃത്തുക്കൾക്കുമായി പങ്കിടുക.",
    "offerTitle": "ക്രിസ്മസ് സമ്മാന ഓഫറുകൾ കാണുക",
    "offerBtn": "ഓഫറുകൾ കാണുക",
    "offerSubtitle": "മെറി ക്രിസ്തുമസിന് മികച്ച ഉത്സവ ഡീലുകൾ, ഗിഫ്റ്റ് ഹാമ്പറുകൾ, മധുരപലഹാരങ്ങൾ"
  },
  "mr": {
    "title": "मराठीतील 200 ख्रिसमसच्या शुभेच्छा आणि कविता 2027 | ZQ Feelings",
    "h1": "125 ख्रिसमसच्या शुभेच्छा, शायरी आणि संदेश 2027",
    "description": "100+ बेस्ट मेरी ख्रिसमसच्या शुभेच्छा 2027 इंग्रजीमध्ये, सांताक्लॉजचे कोट्स आणि कुटुंब आणि मित्रांसाठी शुभेच्छा. कॉपी करा आणि व्हाट्सएप वर शेअर करा. ख्रिसमस 25 डिसेंबर 2027.",
    "introText": "2027 साठी 125 मूळ मेरी ख्रिसमसच्या शुभेच्छा आणि शायरी सोप्या कॉपीसह आणि कुटुंब आणि मित्रांसाठी शेअर करा.",
    "offerTitle": "ख्रिसमस गिफ्ट ऑफर पहा",
    "offerBtn": "ऑफर पहा",
    "offerSubtitle": "मेरी ख्रिसमससाठी सर्वोत्तम सणाचे सौदे, भेटवस्तू आणि मिठाई"
  },
  "gu": {
    "title": "ગુજરાતીમાં 200 શ્રેષ્ઠ નાતાલની શુભેચ્છાઓ અને કવિતા 2027 | ZQ Feelings",
    "h1": "125 ક્રિસમસની શુભેચ્છાઓ, શાયરી અને સંદેશાઓ 2027",
    "description": "અંગ્રેજીમાં 100+ શ્રેષ્ઠ મેરી નાતાલની શુભેચ્છાઓ 2027, પરિવાર અને મિત્રો માટે સાન્તાક્લોઝના અવતરણો અને શુભેચ્છાઓ. કોપી કરો અને વોટ્સએપ પર શેર કરો. ક્રિસમસ 25 ડિસેમ્બર 2027.",
    "introText": "2027 માટે 125 અસલ મેરી ક્રિસમસ શુભેચ્છાઓ અને શાયરીનું અન્વેષણ કરો જેનું પૂર્વ-અનુવાદિત નકલ અને કુટુંબ અને મિત્રો માટે શેર કરો.",
    "offerTitle": "ક્રિસમસ ગિફ્ટ ઑફર્સ જુઓ",
    "offerBtn": "ઑફર્સ જુઓ",
    "offerSubtitle": "મેરી ક્રિસમસ માટે શ્રેષ્ઠ ઉત્સવની ડીલ્સ, ગિફ્ટ હેમ્પર્સ અને મીઠાઈઓ"
  },
  "bn": {
    "title": "বাংলা ভাষায় 200টি সেরা বড়দিনের শুভেচ্ছা ও কবিতা 2027৷ | ZQ Feelings",
    "h1": "125 শুভ বড়দিনের শুভেচ্ছা, শায়রি এবং বার্তা 2027",
    "description": "ইংরেজিতে 100+ সেরা মেরি ক্রিসমাস শুভেচ্ছা 2027, পরিবার এবং বন্ধুদের জন্য সান্তা ক্লজের উদ্ধৃতি এবং শুভেচ্ছা। কপি করে হোয়াটসঅ্যাপে শেয়ার করুন। ক্রিসমাস 25 ডিসেম্বর 2027।",
    "introText": "2027 সালের জন্য 125টি আসল মেরি ক্রিসমাস শুভেচ্ছা এবং শায়রি অন্বেষণ করুন যা পরিবার এবং বন্ধুদের জন্য সহজ কপি এবং শেয়ার সহ পূর্ব-অনুবাদ করা হয়েছে।",
    "offerTitle": "ক্রিসমাস উপহার অফার দেখুন",
    "offerBtn": "অফার দেখুন",
    "offerSubtitle": "মেরি ক্রিসমাসের জন্য সেরা উত্সব ডিল, উপহারের বাধা এবং মিষ্টি"
  },
  "pa": {
    "title": "ਪੰਜਾਬੀ ਵਿੱਚ ਕ੍ਰਿਸਮਸ ਦੀਆਂ 200 ਸ਼ੁੱਭਕਾਮਨਾਵਾਂ ਅਤੇ ਕਵਿਤਾ 2027 | ZQ Feelings",
    "h1": "125 ਕ੍ਰਿਸਮਸ ਦੀਆਂ ਸ਼ੁਭਕਾਮਨਾਵਾਂ, ਸ਼ਾਇਰੀ ਅਤੇ ਸੁਨੇਹੇ 2027",
    "description": "ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ 100+ ਵਧੀਆ ਮੇਰੀ ਕ੍ਰਿਸਮਿਸ ਸ਼ੁਭਕਾਮਨਾਵਾਂ 2027, ਪਰਿਵਾਰ ਅਤੇ ਦੋਸਤਾਂ ਲਈ ਸੈਂਟਾ ਕਲਾਜ਼ ਦੇ ਹਵਾਲੇ ਅਤੇ ਸ਼ੁਭਕਾਮਨਾਵਾਂ। ਕਾਪੀ ਕਰੋ ਅਤੇ WhatsApp 'ਤੇ ਸਾਂਝਾ ਕਰੋ। ਕ੍ਰਿਸਮਸ 25 ਦਸੰਬਰ 2027।",
    "introText": "2027 ਲਈ 125 ਮੂਲ ਕ੍ਰਿਸਮਸ ਦੀਆਂ ਸ਼ੁਭਕਾਮਨਾਵਾਂ ਅਤੇ ਸ਼ਾਇਰੀ ਦੀ ਪੜਚੋਲ ਕਰੋ ਜੋ ਪਰਿਵਾਰ ਅਤੇ ਦੋਸਤਾਂ ਲਈ ਆਸਾਨ ਕਾਪੀ ਅਤੇ ਸ਼ੇਅਰ ਨਾਲ ਪਹਿਲਾਂ ਤੋਂ ਅਨੁਵਾਦ ਕੀਤੀ ਗਈ ਹੈ।",
    "offerTitle": "ਕ੍ਰਿਸਮਸ ਤੋਹਫ਼ੇ ਦੀਆਂ ਪੇਸ਼ਕਸ਼ਾਂ ਦੇਖੋ",
    "offerBtn": "ਪੇਸ਼ਕਸ਼ਾਂ ਦੇਖੋ",
    "offerSubtitle": "ਮੇਰੀ ਕ੍ਰਿਸਮਿਸ ਲਈ ਸਭ ਤੋਂ ਵਧੀਆ ਤਿਉਹਾਰਾਂ ਦੇ ਸੌਦੇ, ਤੋਹਫ਼ੇ ਦੀ ਰੁਕਾਵਟ ਅਤੇ ਮਿਠਾਈਆਂ"
  },
  "or": {
    "title": "ଓଡିଆରେ 200 ଶ୍ରେଷ୍ଠ ଖ୍ରୀଷ୍ଟମାସ ଶୁଭେଚ୍ଛା ଏବଂ କବିତା 2027 | | ZQ Feelings",
    "h1": "125 ଶୁଭ ଖ୍ରୀଷ୍ଟମାସ ଶୁଭେଚ୍ଛା, ଶାୟାରି ଏବଂ ବାର୍ତ୍ତା 2027 |",
    "description": "100+ ଶ୍ରେଷ୍ଠ ମେରୀ ଖ୍ରୀଷ୍ଟମାସ ଶୁଭେଚ୍ଛା 2027 ଇଂରାଜୀରେ, ସାଣ୍ଟା କ୍ଲଜ୍ ପରିବାର ଏବଂ ସାଙ୍ଗମାନଙ୍କ ପାଇଁ ଅଭିବାଦନ | ହ୍ ats ାଟସ୍ ଆପ୍ରେ କପି ଏବଂ ସେୟାର କରନ୍ତୁ | ଖ୍ରୀଷ୍ଟମାସ 25 ଡିସେମ୍ବର 2027 |",
    "introText": "ପରିବାର ଏବଂ ସାଙ୍ଗମାନଙ୍କ ପାଇଁ ସହଜ କପି ଏବଂ ଅଂଶୀଦାର ସହିତ 2027 ପାଇଁ 125 ମୂଳ ମେରୀ ଖ୍ରୀଷ୍ଟମାସ ଶୁଭେଚ୍ଛା ଏବଂ 2027 ପାଇଁ ଶାୟାରି ଏକ୍ସପ୍ଲୋର୍ କରନ୍ତୁ |",
    "offerTitle": "ଖ୍ରୀଷ୍ଟମାସ ଉପହାର ଅଫର୍ ଦେଖନ୍ତୁ |",
    "offerBtn": "ଅଫର୍ ଦର୍ଶନ କରନ୍ତୁ |",
    "offerSubtitle": "ମେରୀ ଖ୍ରୀଷ୍ଟମାସ ପାଇଁ ସର୍ବୋତ୍ତମ ଉତ୍ସବର କାରବାର, ଉପହାର ବାଧା ଏବଂ ମିଠା |"
  },
  "as": {
    "title": "200 Best Christmas Wishes & Poetry 2027 in Assamese | ZQ Feelings",
    "h1": "১২৫ টা বৰদিনৰ শুভেচ্ছা, শ্বয়াৰী আৰু বাৰ্তা ২০২৭",
    "description": "100+ Best Merry Christmas Wishes 2027 in English, পৰিয়াল আৰু বন্ধুৰ বাবে চান্টাক্লজৰ উদ্ধৃতি আৰু শুভেচ্ছা। WhatsApp ত Copy & share কৰক। খ্ৰীষ্টমাছ ২৫ ডিচেম্বৰ ২০২৭।",
    "introText": "125 টা মূল মেৰী খ্ৰীষ্টমাছ শুভেচ্ছা আৰু 2027 চনৰ বাবে Shayari অন্বেষণ কৰক পৰিয়াল আৰু বন্ধু-বান্ধৱীৰ বাবে সহজ কপি আৰু শ্বেয়াৰৰ সৈতে পূৰ্ব অনুবাদ।",
    "offerTitle": "খ্ৰীষ্টমাছ উপহাৰৰ অফাৰ চাওক",
    "offerBtn": "অফাৰসমূহ চাওক",
    "offerSubtitle": "মেৰী খ্ৰীষ্টমাছৰ বাবে শ্ৰেষ্ঠ উৎসৱমুখৰ চুক্তি, উপহাৰৰ হেম্পাৰ আৰু মিঠাই"
  },
  "ur": {
    "title": "کرسمس کی 200 بہترین خواہشات اور شاعری 2027 اردو میں | ZQ Feelings",
    "h1": "125 کرسمس کی مبارکباد، شایری اور پیغامات 2027",
    "description": "انگریزی میں 100+ بہترین میری کرسمس وشز 2027، خاندان اور دوستوں کے لیے سانتا کلاز کے حوالے اور مبارکباد۔ کاپی کریں اور واٹس ایپ پر شیئر کریں۔ کرسمس 25 دسمبر 2027۔",
    "introText": "2027 کے لیے 125 اصل میری کرسمس کی خواہشات اور شایری کو دریافت کریں جو پہلے سے ترجمہ شدہ آسان کاپی اور خاندان اور دوستوں کے لیے شیئر کریں۔",
    "offerTitle": "کرسمس گفٹ آفرز دیکھیں",
    "offerBtn": "آفرز دیکھیں",
    "offerSubtitle": "میری کرسمس کے لیے تہوار کے بہترین سودے، گفٹ ہیمپرز اور مٹھائیاں"
  },
  "bho": {
    "title": "200 बेस्ट क्रिसमस विश आ शायरी 2027 के बा | ZQ Feelings",
    "h1": "क्रिसमस शायरी 2027 - क्रिसमस दिवस के शुभकामना आ संदेश",
    "description": "125+ बेस्ट क्रिसमस शायरी 2027. व्हाट्सएप पर मेरी क्रिसमस के शुभकामना, सांता क्लॉज के उद्धरण आ जीसस क्राइस्ट के मैसेज के कॉपी करीं आ 1-क्लिक में शेयर करीं।",
    "introText": "क्रिसमस 2027 के शुभ अवसर पर परिवार, प्रेमी आ दोस्तन खातिर दिल से लिखल 125 गो बेहतरीन क्रिसमस कविता।एक क्लिक में कॉपी आ शेयर करीं।",
    "offerTitle": "क्रिसमस के उपहार के ऑफर देखल जाव",
    "offerBtn": "ऑफर देखल जाव",
    "offerSubtitle": "क्रिसमस आ नया साल के शुभकामना खातिर विशेष उपहार आ उत्सव के सौदा"
  },
  "bgc": {
    "title": "200 सर्वश्रेष्ठ क्रिसमस शुभकामनाएं और शायरी 2027 | ZQ Feelings",
    "h1": "क्रिसमस शायरी 2027 - हैप्पी क्रिसमस डे विशेज और संदेश",
    "description": "125+ सर्वश्रेष्ठ क्रिसमस शायरी 2027। म्हारी क्रिसमस विशेज, सांता क्लॉस कोट्स और यीशु मसीह संदेश 1-क्लिक म्ह कॉपी और व्हाट्सएप पर शेयर करें。",
    "introText": "क्रिसमस 2027 के पावन अवसर पर परिवार, प्रेमियों और यारों के लिए दिल तै लिखी गई 125 बेहतरीन क्रिसमस शायरियाँ। एक क्लिक म्ह कॉपी और शेयर करें।",
    "offerTitle": "क्रिसमस गिफ्ट ऑफर देखें",
    "offerBtn": "ऑफर देखें",
    "offerSubtitle": "म्हारी क्रिसमस और न्यू ईयर के लिए विशेष उपहार और फेस्टिव डील्स"
  },
  "ne": {
    "title": "नेपालीमा 200 उत्कृष्ट क्रिसमसको शुभकामना र कविता 2027 | ZQ Feelings",
    "h1": "125 क्रिसमसको शुभकामना, शायरी र सन्देशहरू 2027",
    "description": "अंग्रेजीमा 100+ सर्वश्रेष्ठ मेरी क्रिसमसको शुभकामना 2027, परिवार र साथीहरूका लागि सान्ता क्लॉज उद्धरण र अभिवादन। प्रतिलिपि गर्नुहोस् र व्हाट्सएपमा साझेदारी गर्नुहोस्। क्रिसमस २५ डिसेम्बर २०२७।",
    "introText": "परिवार र साथीहरूका लागि सजिलो प्रतिलिपि र साझेदारीको साथ 2027 को लागि पूर्व-अनुवादित 125 मौलिक मेरी क्रिसमसको शुभकामना र शायरी अन्वेषण गर्नुहोस्।",
    "offerTitle": "क्रिसमस उपहार प्रस्तावहरू हेर्नुहोस्",
    "offerBtn": "अफरहरू हेर्नुहोस्",
    "offerSubtitle": "मेरी क्रिसमसको लागि उत्तम उत्सव सम्झौताहरू, उपहार बाधाहरू र मिठाईहरू"
  },
  "en-US": {
    "title": "125 Best Christmas Wishes & Shayari 2027 in English - Merry Christmas Quotes | ZQ Feelings",
    "h1": "125 Happy Christmas Wishes, Shayari and Messages 2027",
    "description": "100+ Best Merry Christmas Wishes 2027 in English, Santa Claus quotes & greetings for family & friends. Copy & share on WhatsApp. Christmas 25 Dec 2027.",
    "introText": "Explore 125 original Merry Christmas wishes and Shayari for 2027 pre-translated with easy copy & share for family and friends.",
    "offerTitle": "View Christmas Gift Offers",
    "offerBtn": "View Offers",
    "offerSubtitle": "Best festive deals, gift hampers & sweets for Merry Christmas"
  },
  "en-GB": {
    "title": "200 Best Christmas Wishes & Poetry 2027 (UK) | ZQ Feelings",
    "h1": "125 Happy Christmas Wishes, Shayari and Messages 2027",
    "description": "100+ Best Merry Christmas Wishes 2027 in British English, Santa Claus quotes & greetings for family & friends. Copy & share on WhatsApp. Christmas 25 Dec 2027.",
    "introText": "Explore 125 original Merry Christmas wishes and Shayari for 2027 pre-translated with easy copy & share for family and friends.",
    "offerTitle": "View Christmas Gift Offers",
    "offerBtn": "View Offers",
    "offerSubtitle": "Best festive deals, gift hampers & sweets for Merry Christmas"
  },
  "es": {
    "title": "200 mejores deseos y poesía navideña 2027 en español | ZQ Feelings",
    "h1": "125 deseos de feliz Navidad, Shayari y mensajes 2027",
    "description": "Más de 100 mejores deseos de Feliz Navidad 2027 en inglés, citas y saludos de Papá Noel para familiares y amigos. Copia y comparte en WhatsApp. Navidad 25 de diciembre de 2027.",
    "introText": "Explore 125 deseos originales de Feliz Navidad y Shayari para 2027 pretraducidos con facilidad para copiar y compartir con familiares y amigos.",
    "offerTitle": "Ver ofertas de regalos de Navidad",
    "offerBtn": "Ver ofertas",
    "offerSubtitle": "Las mejores ofertas festivas, cestas de regalo y dulces para Feliz Navidad"
  },
  "pt": {
    "title": "200 melhores votos de Natal e poesia de 2027 em português | ZQ Feelings",
    "h1": "125 votos de feliz Natal, Shayari e mensagens de 2027",
    "description": "Mais de 100 melhores desejos de Feliz Natal para 2027 em inglês, citações de Papai Noel e saudações para família e amigos. Copie e compartilhe no WhatsApp. Natal, 25 de dezembro de 2027.",
    "introText": "Explore 125 desejos originais de Feliz Natal e Shayari para 2027 pré-traduzidos com fácil cópia e compartilhamento para familiares e amigos.",
    "offerTitle": "Ver ofertas de presentes de Natal",
    "offerBtn": "Ver ofertas",
    "offerSubtitle": "Melhores ofertas festivas, cestas de presentes e doces para o Feliz Natal"
  },
  "fr": {
    "title": "200 meilleurs vœux de Noël et poésie 2027 en français | ZQ Feelings",
    "h1": "125 voeux de joyeux Noël, Shayari et messages 2027",
    "description": "Plus de 100 meilleurs vœux de joyeux Noël 2027 en anglais, citations et salutations du Père Noël pour la famille et les amis. Copiez et partagez sur WhatsApp. Noël 25 décembre 2027.",
    "introText": "Explorez 125 vœux originaux de Joyeux Noël et Shayari pour 2027 pré-traduits avec une copie et un partage faciles pour la famille et les amis.",
    "offerTitle": "Voir les offres de cadeaux de Noël",
    "offerBtn": "Voir les offres",
    "offerSubtitle": "Meilleures offres festives, paniers cadeaux et friandises pour Joyeux Noël"
  },
  "de": {
    "title": "Die 200 besten Weihnachtswünsche und Gedichte 2027 auf Deutsch | ZQ Feelings",
    "h1": "125 frohe Weihnachtswünsche, Shayari und Nachrichten 2027",
    "description": "Über 100 beste frohe Weihnachtswünsche 2027 auf Englisch, Weihnachtsmann-Zitate und Grüße für Familie und Freunde. Kopieren und auf WhatsApp teilen. Weihnachten, 25. Dezember 2027.",
    "introText": "Entdecken Sie 125 originale Weihnachtswünsche und Shayari für 2027, vorübersetzt und einfach zu kopieren und für Familie und Freunde zu teilen.",
    "offerTitle": "Weihnachtsgeschenkangebote ansehen",
    "offerBtn": "Angebote anzeigen",
    "offerSubtitle": "Die besten festlichen Angebote, Geschenkkörbe und Süßigkeiten für frohe Weihnachten"
  },
  "it": {
    "title": "200 migliori auguri e poesie di Natale 2027 in italiano | ZQ Feelings",
    "h1": "125 auguri, Shayari e messaggi di buon Natale 2027",
    "description": "Oltre 100 migliori auguri di Buon Natale 2027 in inglese, citazioni di Babbo Natale e auguri per familiari e amici. Copia e condividi su WhatsApp. Natale 25 dicembre 2027.",
    "introText": "Esplora 125 auguri originali di Buon Natale e Shayari per il 2027 pretradotti con facile copia e condivisione per familiari e amici.",
    "offerTitle": "Visualizza le offerte regalo di Natale",
    "offerBtn": "Visualizza le offerte",
    "offerSubtitle": "Le migliori offerte festive, cesti regalo e dolci per Buon Natale"
  },
  "ja": {
    "title": "2027 年のクリスマスの願いと詩ベスト 200 (日本語) | ZQ Feelings",
    "h1": "125 ハッピー クリスマスの願い、シャヤリ、メッセージ 2027",
    "description": "2027 年の英語での 100 以上のメリー クリスマスの願い、家族や友人へのサンタ クロースの引用と挨拶。 WhatsApp でコピーして共有します。 2027 年 12 月 25 日のクリスマス。",
    "introText": "125 のオリジナルのメリー クリスマスの願いと 2027 年のシャヤリを探索してください。翻訳済みで、簡単にコピーして家族や友人に共有できます。",
    "offerTitle": "クリスマス ギフト オファーを見る",
    "offerBtn": "オファーを見る",
    "offerSubtitle": "最高のお祝いセール、メリー クリスマスのためのギフトかご、お菓子"
  },
  "ko": {
    "title": "2027년 최고의 크리스마스 소원과 시 200개(한국어) | ZQ Feelings",
    "h1": "125 행복한 크리스마스 소원, Shayari 및 메시지 2027",
    "description": "100개 이상의 최고의 메리 크리스마스 소원 2027 영어, 산타클로스 인용문 및 가족 및 친구들을 위한 인사말. WhatsApp에서 복사하고 공유하세요. 2027년 12월 25일 크리스마스.",
    "introText": "가족과 친구들이 쉽게 복사하고 공유할 수 있도록 사전 번역된 2027년 125가지 원본 메리 크리스마스 소원과 샤야리를 살펴보세요.",
    "offerTitle": "크리스마스 선물 제안 보기",
    "offerBtn": "제안 보기",
    "offerSubtitle": "메리 크리스마스를 위한 최고의 축제 상품, 선물 바구니 및 과자"
  },
  "ar": {
    "title": "200 أجمل أمنيات وشعر عيد الميلاد 2027 باللغة العربية | ZQ Feelings",
    "h1": "125 أمنيات عيد الميلاد السعيد، Shayari والرسائل 2027",
    "description": "100+ أفضل أمنيات عيد الميلاد المجيد 2027 باللغة الإنجليزية، اقتباسات وتحيات سانتا كلوز للعائلة والأصدقاء. انسخ وشارك على الواتساب. عيد الميلاد 25 ديسمبر 2027.",
    "introText": "استكشف 125 أمنية أصلية لعيد الميلاد المجيد وShayari لعام 2027 مترجمة مسبقًا مع نسخة سهلة ومشاركتها للعائلة والأصدقاء.",
    "offerTitle": "عرض عروض هدايا عيد الميلاد",
    "offerBtn": "عرض العروض",
    "offerSubtitle": "أفضل العروض الاحتفالية، سلال الهدايا والحلويات لعيد الميلاد المجيد"
  },
  "th": {
    "title": "200 ความปรารถนาและบทกวีคริสต์มาสที่ดีที่สุด 2027 ในภาษาไทย | ZQ Feelings",
    "h1": "125 ความปรารถนาสุขสันต์วันคริสต์มาส Shayari และข้อความ 2027",
    "description": "คำอวยพรสุขสันต์วันคริสต์มาสที่ดีที่สุด 100+ คำในปี 2027 เป็นภาษาอังกฤษ คำพูดและคำทักทายซานตาคลอสสำหรับครอบครัวและเพื่อนฝูง คัดลอกและแชร์บน WhatsApp คริสต์มาส 25 ธันวาคม 2570",
    "introText": "สำรวจความปรารถนาสุขสันต์วันคริสต์มาสดั้งเดิม 125 รายการและ Shayari สำหรับปี 2027 แปลล่วงหน้าพร้อมคัดลอกและแบ่งปันง่าย ๆ สำหรับครอบครัวและเพื่อน ๆ",
    "offerTitle": "ดูข้อเสนอของขวัญคริสต์มาส",
    "offerBtn": "ดูข้อเสนอ",
    "offerSubtitle": "ข้อเสนอที่ดีที่สุดสำหรับเทศกาล กระเช้าของขวัญ และขนมหวานสำหรับสุขสันต์วันคริสต์มาส"
  },
  "tl": {
    "title": "200 Best Christmas Wishes & Poetry 2027 sa Tagalog | ZQ Feelings",
    "h1": "125 Maligayang Bati sa Pasko, Shayari at Mensahe 2027",
    "description": "100+ Best Merry Christmas Wishes 2027 sa English, mga quote at pagbati ni Santa Claus para sa pamilya at mga kaibigan. Kopyahin at ibahagi sa WhatsApp. Pasko 25 Dis 2027.",
    "introText": "Galugarin ang 125 orihinal na pagbati ng Maligayang Pasko at Shayari para sa 2027 na paunang naisalin na may madaling kopyahin at ibahagi para sa pamilya at mga kaibigan.",
    "offerTitle": "Tingnan ang Mga Alok na Regalo sa Pasko",
    "offerBtn": "Tingnan ang Mga Alok",
    "offerSubtitle": "Pinakamahusay na festive deal, gift hampers at sweets para sa Maligayang Pasko"
  },
  "ru": {
    "title": "200 лучших рождественских пожеланий и стихов 2027 на русском языке | ZQ Feelings",
    "h1": "125 поздравлений с Рождеством, шаяри и сообщений на 2027 год",
    "description": "100+ лучших поздравлений с Рождеством 2027 года на английском языке, цитаты и поздравления Санта-Клауса для семьи и друзей. Скопируйте и поделитесь в WhatsApp. Рождество 25 декабря 2027 года.",
    "introText": "Изучите 125 оригинальных пожеланий с Рождеством и Шаяри на 2027 год, предварительно переведенных, которые можно легко скопировать и поделиться ими с семьей и друзьями.",
    "offerTitle": "Посмотреть предложения рождественских подарков",
    "offerBtn": "Посмотреть предложения",
    "offerSubtitle": "Лучшие праздничные предложения, подарочные корзины и сладости к счастливому Рождеству"
  },
  "zh-CN": {
    "title": "2027 年 200 首最佳圣诞祝福和诗歌中文（简体） | ZQ Feelings",
    "h1": "125 圣诞快乐祝福、Shayari 和消息 2027",
    "description": "100 多个 2027 年最美好的圣诞祝福英文、圣诞老人引言以及对家人和朋友的问候。在 WhatsApp 上复制并分享。 2027 年 12 月 25 日圣诞节。",
    "introText": "探索预翻译的 125 个原创圣诞快乐祝福和 2027 年 Shayari，可轻松复制并与家人和朋友分享。",
    "offerTitle": "查看圣诞礼物优惠",
    "offerBtn": "查看优惠",
    "offerSubtitle": "圣诞快乐的最佳节日优惠、礼篮和糖果"
  },
  "id": {
    "title": "200 Ucapan & Puisi Natal Terbaik 2027 Bahasa Indonesia | ZQ Feelings",
    "h1": "125 Ucapan Selamat Natal, Shayari dan Pesan 2027",
    "description": "100+ Ucapan Selamat Natal Terbaik 2027 dalam bahasa Inggris, kutipan & ucapan Sinterklas untuk keluarga & teman. Salin & bagikan di WhatsApp. Natal 25 Des 2027.",
    "introText": "Jelajahi 125 ucapan Selamat Natal dan Shayari asli untuk tahun 2027 yang telah diterjemahkan sebelumnya dengan salinan & berbagi yang mudah untuk keluarga dan teman.",
    "offerTitle": "Lihat Penawaran Hadiah Natal",
    "offerBtn": "Lihat Penawaran",
    "offerSubtitle": "Penawaran meriah terbaik, keranjang hadiah & permen untuk Selamat Natal"
  },
  "tr": {
    "title": "2027 Yılının En İyi 200 Noel Dileği ve Şiiri | ZQ Feelings",
    "h1": "125 Mutlu Noel Dilekleri, Shayari ve Mesajlar 2027",
    "description": "İngilizce 100+ En İyi Mutlu Noeller Dilekleri 2027, Noel Baba alıntıları ve aileniz ve arkadaşlarınız için selamlar. WhatsApp'ta kopyalayın ve paylaşın. Noel 25 Aralık 2027.",
    "introText": "Aileniz ve arkadaşlarınız için kolay kopyalayıp paylaşma özelliğiyle önceden çevrilmiş 2027 için 125 orijinal Mutlu Noel dileklerini ve Shayari'yi keşfedin.",
    "offerTitle": "Noel Hediyesi Tekliflerini Görüntüle",
    "offerBtn": "Teklifleri Görüntüle",
    "offerSubtitle": "Mutlu Noeller için en iyi bayram fırsatları, hediye sepetleri ve tatlılar"
  },
  "vi": {
    "title": "200 Lời Chúc Giáng Sinh & Thơ Hay Nhất 2027 Bằng Tiếng Việt | ZQ Feelings",
    "h1": "125 Lời Chúc Giáng Sinh Vui Vẻ, Shayari Và Tin Nhắn 2027",
    "description": "Hơn 100 lời chúc Giáng sinh vui vẻ hay nhất 2027 bằng tiếng Anh, những câu trích dẫn & lời chúc ông già Noel dành cho gia đình và bạn bè. Sao chép và chia sẻ trên WhatsApp. Lễ Giáng Sinh 25 tháng 12 n",
    "introText": "Khám phá 125 lời chúc Giáng sinh vui vẻ nguyên bản và Shayari cho năm 2027 được dịch sẵn với khả năng sao chép và chia sẻ dễ dàng cho gia đình và bạn bè.",
    "offerTitle": "Xem ưu đãi quà tặng Giáng sinh",
    "offerBtn": "Xem ưu đãi",
    "offerSubtitle": "Ưu đãi lễ hội tốt nhất, quà tặng và đồ ngọt cho Giáng sinh vui vẻ"
  },
  "nl": {
    "title": "200 Beste Kerstwensen & Poëzie 2027 in het Nederlands | ZQ Feelings",
    "h1": "125 Fijne kerstwensen, Shayari en berichten 2027",
    "description": "100+ beste vrolijke kerstwensen 2027 in het Engels, citaten en groeten van de Kerstman voor familie en vrienden. Kopieer en deel op WhatsApp. Kerstmis 25 december 2027.",
    "introText": "Ontdek 125 originele Vrolijke Kerstwensen en Shayari voor 2027, vooraf vertaald en eenvoudig te kopiëren en te delen voor familie en vrienden.",
    "offerTitle": "Bekijk kerstcadeauaanbiedingen",
    "offerBtn": "Bekijk aanbiedingen",
    "offerSubtitle": "De beste feestelijke aanbiedingen, cadeaupakketten en snoepjes voor een vrolijk kerstfeest"
  },
  "pl": {
    "title": "200 najlepszych życzeń świątecznych i poezji 2027 w języku polskim | ZQ Feelings",
    "h1": "125 życzeń świątecznych, Shayari i wiadomości 2027",
    "description": "Ponad 100 najlepszych życzeń świątecznych 2027 w języku angielskim, cytaty i pozdrowienia Świętego Mikołaja dla rodziny i przyjaciół. Kopiuj i udostępniaj na WhatsApp. Boże Narodzenie 25 grudnia 2027 ",
    "introText": "Przeglądaj 125 oryginalnych życzeń Wesołych Świąt i Shayari na rok 2027, wstępnie przetłumaczonych z możliwością łatwego kopiowania i udostępniania rodzinie i przyjaciołom.",
    "offerTitle": "Zobacz oferty prezentów świątecznych",
    "offerBtn": "Zobacz oferty",
    "offerSubtitle": "Najlepsze oferty świąteczne, kosze na prezenty i słodycze na Wesołych Świąt"
  },
  "fa": {
    "title": "200 بهترین آرزوها و شعر کریسمس 2027 به زبان فارسی | ZQ Feelings",
    "h1": "125 تبریک کریسمس، شیاری و پیام 2027",
    "description": "100+ بهترین آرزوهای کریسمس مبارک 2027 به زبان انگلیسی، نقل قول ها و تبریک بابا نوئل برای خانواده و دوستان. کپی و اشتراک گذاری در واتس اپ. کریسمس 25 دسامبر 2027.",
    "introText": "125 آرزوی اصلی کریسمس مبارک و Shayari برای سال 2027 را با کپی آسان و به اشتراک گذاری برای خانواده و دوستان از پیش ترجمه شده کاوش کنید.",
    "offerTitle": "مشاهده پیشنهادات هدیه کریسمس",
    "offerBtn": "مشاهده پیشنهادات",
    "offerSubtitle": "بهترین معاملات جشن، مانع از هدیه و شیرینی برای کریسمس مبارک"
  }
};

export const CHRISTMAS_35_SEO = new Proxy(rawChristmasSeo, {
  get(target, prop) {
    if (typeof prop === 'string' && !target[prop]) {
      return target['en-US'] || target['hi'];
    }
    return target[prop as string];
  }
});
