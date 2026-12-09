/* Sri Muniswarar Temple — site content and page rendering */
const TEMPLE_DATA = {
  temple: {
    nameTa: "ஸ்ரீ முனீஸ்வரர் திருக்கோயில்",
    nameEn: "Sri Muniswarar Temple",
    address: "Indhupettai, Palarru Karaiyoram, Vaniyambadi, Tirupattur District",
    hours: "24x7",
    hoursEn: "24x7",
    mapQuery: "MJP8+VMR, Konamedu, Vaniyambadi, Tamil Nadu 635751",
    directionsUrl: "https://www.google.com/maps/place/SRI+MUNEESWARAR+TEMPLE/@12.6872255,78.6166541,17z/data=!3m1!4b1!4m6!3m5!1s0x3bada9a8b7b1688f:0x46537a9b5170c754!8m2!3d12.6872255!4d78.6166541!16s%2Fg%2F11cs11rpjw?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D",
    social: {
      facebook: "https://www.facebook.com/share/187XKBtYWz/",
      instagram: "https://www.instagram.com/muniswaran_100?knvt=MTgzdzk2bDl2bmUyaA==",
      youtube: "https://youtube.com/@lokeshsaravanan4776?si=1HbOxRW63k_zj1Eh",
    }
  },

  history: {
    headingTa: "திருக்கோயிலின் வரலாறு",
    paragraphs: [
      "இத்திருக்கோயில் தலைமுறை தலைமுறையாக ஊர் மக்களின் பக்தியால் போற்றப்பட்டு வரும் காவல் தெய்வ ஆலயம். பழமையான வழிபாட்டு மரபுகள் இன்றும் தொடர்கின்றன.",
      "ஊர் மக்கள் ஒன்றிணைந்து திருப்பணிகள் செய்து, ஆண்டுதோறும் திருவிழாக்களை சிறப்பாக நடத்தி வருகின்றனர்."
    ],
    facts: [
      { value: "1800s", label: "ஆண்டு" },
      { value: "7", label: "தெய்வங்கள்" },
      { value: "365", label: "நாட்கள் வழிபாடு" }
    ]
  },

  specialities: [
    { ta: "காவல் தெய்வத்தின் அருள்", body: "ஸ்ரீ முனீஸ்வரர் பக்தர்களையும் குடும்பங்களையும் காக்கும் காவல் தெய்வமாக அருள்பாலிக்கிறார்.", more: "அச்சம் நீக்கி, மனத்துணிவு வழங்கி, வழிபடுவோரின் வாழ்வைப் பாதுகாக்கும் காவல் அருளே அவருடைய சிறப்பு.", img: "", imageAlt: "" },
    { ta: "அன்னையின் அருளும் குடும்ப நலனும்", body: "ஸ்ரீ ரேணுகா பரமேஸ்வரி அம்மன் குடும்ப நலம், ஆரோக்கியம் மற்றும் மகிழ்ச்சிக்காக வழிபடப்படுகிறார்.", more: "அம்மனின் கருணை குடும்ப ஒற்றுமை, நல்வாழ்வு மற்றும் மன அமைதியைப் பெருக்குகிறது.", img: "", imageAlt: "" },
    { ta: "தடைகள் நீங்கி வெற்றி பெற", body: "ஸ்ரீ விநாயகர் மற்றும் ஸ்ரீ முருகப்பெருமான் அருள் ஞானம், தைரியம் மற்றும் வெற்றிக்காகப் போற்றப்படுகிறது.", more: "", img: "", imageAlt: "" },
    { ta: "தர்மத்தையும் நீதியையும் காக்கும் அருள்", body: "ஸ்ரீ கருப்பண்ணசாமி மற்றும் ஸ்ரீ வீரபத்திரர் தீமைகளை அழித்து தர்மத்தைக் காக்கும் தெய்வங்களாகப் போற்றப்படுகின்றனர்.", more: "நீதியை நிலைநாட்டி, சத்தியத்தைப் பாதுகாக்கும் இத்தெய்வ அருள் பக்தர்களுக்கு துணிவும் வெற்றியும் தருகிறது.", img: "", imageAlt: "" },
    { ta: "பக்தியும் பாரம்பரியமும்", body: "திருவிழாக்கள், சிறப்பு பூஜைகள் மற்றும் ஆன்மீகப் பணிகள் மூலம் பக்தர்களின் ஒற்றுமையும் ஆலயப் பாரம்பரியமும் வளர்க்கப்படுகிறது.", more: "பாரம்பரிய வழிபாட்டு மரபுகளைத் தொடர்வதன் மூலம் நம்பிக்கையும் சமூக ஒற்றுமையும் நிலைக்கின்றன.", img: "", imageAlt: "" }
  ],

  deities: [
    { ta: "ஸ்ரீ ரேணுகா பரமேஸ்வரி அம்மன்", img: "temple/re.jpeg", imageClass: "gallery-photo", imageAlt: "ஸ்ரீ ரேணுகா பரமேஸ்வரி அம்மன் திருவுருவம்", symbol: "moon",
      text: "தாய்மையின் கருணையும் அளவற்ற சக்தியும் ஒருங்கே கொண்ட அன்னை ஸ்ரீ ரேணுகா பரமேஸ்வரி, பக்தர்களின் குடும்ப ஒற்றுமை, ஆரோக்கியம் மற்றும் நல்வாழ்விற்காக வழிபடப்படுகிறார். அன்னையின் அருளால் வாழ்வில் உள்ள தடைகள் நீங்கி மன அமைதி கிட்டும் என்பது பக்தர்களின் நம்பிக்கை." },
    { ta: "ஸ்ரீ ஜகத்ஜனனி அம்மன்", img: "temple/r.jpeg", imageClass: "gallery-photo", imageAlt: "ஸ்ரீ ஜகத்ஜனனி அம்மன் திருவுருவம்", symbol: "lotus",
      facts: [
        "ஸ்ரீ ஜகத் ஜனனி கோவில் – கொல்கத்தா, மேற்கு வங்காளம்",
        "மா ஜகத் ஜனனி கோவில் – ஜெய்ப்பூர், ஒடிசா",
        "ஜகத் ஜனனி மாரி மாதா கோவில் – மகாராஷ்டிரா",
        "ஜெகத்ஜனனி கோவில் – வாணியம்பாடி, தமிழ்நாடு"
      ],
      text: "‘ஜகத்ஜனனி’ என்பது பிரபஞ்சம் மற்றும் அனைத்து உயிர்களின் அன்னை என்னும் பொருளைக் குறிக்கும். ஆதிசக்தி மற்றும் மகாசக்தி என்று போற்றப்படும் அன்னை படைத்தல், காத்தல், அழித்தல் ஆகிய முத்தொழில்களுக்கும் அடிப்படையான தெய்வீக சக்தியாக அருள்பாலிக்கிறாள். உலக உயிர்களுக்கு ஒளியும் அருளும் வழங்கி, பல வடிவங்களில் பக்தர்களைக் காத்து நல்வழி காட்டுகிறாள்." },
    { ta: "ஸ்ரீ தில்லைக்காளி அம்மன், ஸ்ரீ நாக தேவதைகள்", img: "temple/ma.png", imageClass: "gallery-cutout", imageAlt: "ஸ்ரீ தில்லைக்காளி அம்மன் மற்றும் நாக தேவதைகளின் திருவுருவங்கள்", symbol: "flame", titleClass: "deity-title-small",
      text: "தீமைகளை அழித்து அறத்தை நிலைநாட்டும் வீரமும் கருணையும் கொண்ட ஸ்ரீ தில்லைக்காளி அம்மன் அருள்பாலிக்கிறார். அச்சம் மற்றும் எதிர்மறை எண்ணங்கள் நீங்கவும், மன தைரியமும் பாதுகாப்பும் பெற பக்தர்கள் அன்னையை வழிபடுகின்றனர். இவரருகே ஸ்ரீ நாக தேவதைகள் வழிபடப்படுகின்றனர்; பலம், சந்ததி நலம், தோஷ நிவர்த்தி மற்றும் குடும்பச் செழிப்பு வேண்டி நாக வழிபாடு செய்யப்படுகிறது." },
    { ta: "ஸ்ரீ திருப்பதி கெங்கையம்மன்", img: "temple/9.png", imageClass: "gallery-photo", imageAlt: "ஸ்ரீ திருப்பதி கெங்கையம்மன் திருவுருவம்", symbol: "naga", titleClass: "deity-title-small",
      text: "காவல் தெய்வமாகவும் கருணை மிக்க தாய் வடிவமாகவும் அருள்பாலிக்கும் ஸ்ரீ திருப்பதி கெங்கையம்மன் பக்தர்களின் குடும்ப நலம், செல்வ நலம் மற்றும் குழந்தை வரம் வேண்டி வணங்கப்படுகிறார். மனப்பாடுகள் நீங்கி தடைகள் விலகவும், நம்பிக்கையுடன் வேண்டுவோர் அன்னையின் அருளைப் பெறவும் இச்சன்னதியில் வழிபடுகின்றனர். தீமைகளிலிருந்து பாதுகாத்து நேர்மையான வாழ்வுக்கு வழிகாட்டும் அன்னையின் வடிவமாகப் போற்றப்படுகிறது." },
    { ta: "ஸ்ரீ வீரபத்திரர் மற்றும் ஸ்ரீ வீரபத்திரகாளியம்மன்", img: "temple/k.png", imageClass: "gallery-cutout", imageAlt: "ஸ்ரீ வீரபத்திரர் மற்றும் ஸ்ரீ வீரபத்திரகாளியம்மன் திருவுருவம்", symbol: "sword", titleClass: "deity-title-small",
      text: "சிவபெருமானின் வீரச் சக்தி அம்சமாகத் தோன்றிய ஸ்ரீ வீரபத்திரர், தெய்வீக நீதி நிலைநாட்டி பக்தர்களைப் பாதுகாப்பவர். வீரபத்திரகாளியம்மன் வீரத்தையும் காவலையும் வழங்கி தீமைகளை அழித்து அருள்பாலிக்கிறார். இவ்விருவரையும் வழிபடுவதால் மனத் தைரியம், காரியசித்தி மற்றும் குடும்ப பாதுகாப்பு கிடைக்கும் என்பது பக்தர்களின் நம்பிக்கை." },
    { ta: "ஸ்ரீ கருப்பண்ணசாமி", img: "temple/k1.jpeg", imageClass: "gallery-photo", imageAlt: "ஸ்ரீ கருப்பண்ணசாமி திருவுருவம்", symbol: "sword",
      text: "தமிழ் நாட்டுப்புற மரபில் சத்தியம், நீதி மற்றும் காவலுக்கான தெய்வமாக ஸ்ரீ கருப்பண்ணசாமி போற்றப்படுகிறார். அஞ்சாமே தைரியமாகச் செயல்படும் வீரத்தையும்; ஏழை எளியோருக்கு அறமும் கருணையும் வழங்கும் தன்மையும் உடையவர் என்று பக்தர்கள் நம்புகின்றனர். மனஉறுதியுடன் கருப்பண்ணசாமியை வழிபடுவோருக்கு தீய விளைவுகள் நீங்கி வாழ்வில் பாதுகாப்பும் நலமும் கிடைக்கும்." },
    { ta: "ஸ்ரீ சுப்ரமணியர், ஸ்ரீ வள்ளி தேவசேனா சமேத", img: "temple/m.jpeg", imageClass: "gallery-cutout", imageAlt: "வள்ளி, தெய்வானையுடன் முருகப்பெருமான் திருவுருவம்", symbol: "trident",
      text: "தமிழ்க் கடவுளாகிய ஸ்ரீ முருகப்பெருமான், இச்சா சக்தி வள்ளி மற்றும் கிரியா சக்தி தெய்வானையுடன் இணைந்து ஞானமும் அருளும் வழங்கும் மங்கல வடிவமாகக் காட்சியளிக்கிறார். இச்சன்னதியை வழிபடுவதால் அறிவு வளம், குடும்ப மகிழ்ச்சி மற்றும் வாழ்வில் மேன்மை கிட்டும்." },
    { ta: "ஸ்ரீ விநாயகர்", img: "temple/v.png", imageClass: "gallery-cutout", imageAlt: "மலர் மாலையுடன் ஸ்ரீ விநாயகர் திருவுருவம்",
      text: "யானை முகத்துடன் அருள்பாலிக்கும் விநாயகர் ஞானத்திற்கும் நல்வாழ்விற்கும் உரிய தெய்வமாகப் போற்றப்படுகிறார். புதிய முயற்சிகளைத் தொடங்கும்போது தடைகள் நீங்கவும், நல்லறிவும் தெளிவும் கிடைக்கவும் பக்தர்கள் அவரை முதலில் வழிபடுகின்றனர்." },
    { ta: "ஸ்ரீ வீரபிரம்மங்கார்", img: "temple/lead.png", imageClass: "gallery-cutout", imageAlt: "அமர்ந்த கோலத்தில் ஸ்ரீ வீரபிரம்மங்கார் திருவுருவம்",
      text: "ஸ்ரீ வீரபிரம்மங்கார் தமிழ் நாட்டுப்புற மரபில் வீரத்தையும் நீதியையும் காக்கும் காவல் தெய்வமாகப் போற்றப்படுகிறார். பக்தர்களின் குடும்பப் பாதுகாப்பு, மனவலிமை மற்றும் தீமைகளிலிருந்து விடுபட அருள்பாலிக்கும் அவரை மலர் மாலையும் ஆடையும் அணிவித்து வணங்குகின்றனர்." },
    { ta: "ஸ்ரீ நவகிரக நாயகர்கள்", img: "temple/st.png", imageClass: "gallery-cutout", imageAlt: "ஒரே பீடத்தில் ஸ்ரீ நவகிரக நாயகர்களின் திருவுருவங்கள்",
      text: "சூரியன், சந்திரன், செவ்வாய், புதன், குரு, சுக்கிரன், சனி, ராகு, கேது ஆகிய ஒன்பது கிரகத் தெய்வங்களே நவகிரக நாயகர்கள். வாழ்வில் நலமும் சமநிலையும் நிலைக்க வேண்டி பக்தர்கள் இவர்களை வணங்குகின்றனர்." }
  ],

  poojas: [
    { ta: "மயிலார் திருவிழா - ஸ்ரீ ரேணுகா பரமேஸ்வரி ஊர்வலம் (பூக்கரகம், தீமிதி, ஊஞ்சல் சேவை) மற்றும் ஸ்ரீ வீரபாத்திரர், ஸ்ரீ வீரபாத்திரகாளியம்மன் திருக்கல்யாணம்", en: "Mayilaar Thiruvizha - Sri Renugaparameswari Oorvalam (Pookkaragam, Thee midi, Unjal sevai) & Sri Veera Baathirar, Sri Veera Baathira Kaliamman Thirukalyanam", img: "",
      body: "பொங்கலுக்கு அடுத்த 8-ஆம் நாளில் ஸ்ரீ ரேணுகா பரமேஸ்வரி அம்மன் பூக்கரகம், தீமிதி மற்றும் ஊஞ்சல் சேவையுடன் மயிலார் திருவிழா ஊர்வலமாக எழுந்தருளும் சிறப்பு விழா. அதேவிழாவின் போது ஸ்ரீ வீரபாத்திரர் மற்றும் ஸ்ரீ வீரபாத்திரகாளியம்மன் திருக்கல்யாணம் தெய்விகச் சிறப்புடன் நடைபெறும்.",
      highlight: "பூக்கரகம் • தீமிதி • ஊஞ்சல் சேவை • வீரபாத்திரர்-வீரபாத்திரகாளியம்மன் திருக்கல்யாணம்",
      spirit: "அம்மன் மற்றும் தெய்வீக தம்பதியரின் அருளால் குடும்பத்தில் நலம், ஒற்றுமை, மன அமைதி மற்றும் பாதுகாப்பு பெருகும் என்பது பக்தர்களின் நம்பிக்கை.",
      day: "பொங்கலுக்கு அடுத்த 8-ஆம் நாள்", timing: "" },
    { ta: "பௌர்ணமி சிறப்பு பூஜை", en: "Pournami Special Pooja", img: "",
      body: "முழு நிலவு நாளில் குத்துவிளக்கு மற்றும் நறுமலர்களுடன் நடைபெறும் அமைதி நிறைந்த சிறப்பு வழிபாடு.",
      spirit: "மனத் தெளிவு, குடும்ப அமைதி மற்றும் நேர்மறை ஆற்றலைப் பெருக்கும் புனித வழிபாடு.",
      day: "ஒவ்வொரு பௌர்ணமி", timing: "" },
    { ta: "அமாவாசை காவல் பூஜை", en: "Amavasai Guardian Pooja", img: "",
      body: "மண் அகல் விளக்குகள் ஏற்றி, பாரம்பரிய நைவேத்தியங்களுடன் காவல் தெய்வத்திற்கு நடத்தப்படும் சிறப்பு பூஜை.",
      spirit: "முன்னோர் ஆசியும், தீய சக்திகளிலிருந்து பாதுகாப்பும் கிட்டும் சிறப்பு வழிபாட்டு நாள்.",
      day: "ஒவ்வொரு அமாவாசை", timing: "" },
    { ta: "சங்கடஹர சதுர்த்தி", en: "Sankatahara Chaturthi", img: "",
      body: "விநாயகரை மனமுருகி வழிபட்டுத் தடைகள் விலகவும், வாழ்வில் நலமும் தெளிவும் பெருகவும் நடைபெறும் சிறப்பு பூஜை.",
      spirit: "எண்ணத் தெளிவும் மன அமைதியும் கிடைக்கவும், தொடரும் சிரமங்கள் விலகவும் பக்தர்கள் வழிபடுகிறார்கள்.",
      day: "சங்கடஹர சதுர்த்தி நாள்", timing: "" },
    { ta: "சஷ்டி மற்றும் கிருத்திகை", en: "Sashti & Krithikai", img: "",
      body: "சஷ்டி மற்றும் கிருத்திகை தினங்களில் முருகப்பெருமான் வைணவீகமாகக் கொண்டாடப்படும் சிறப்பு நிகழ்வுகள்.",
      spirit: "முருகப் பெருமானின் அருளால் மனத் துணிவு, நல்லறிவு மற்றும் காரிய சித்தி கிடைக்கும் என்பது பக்தர்களின் நம்பிக்கை.",
      day: "சஷ்டி மற்றும் கிருத்திகை", timing: "" },
    { ta: "ஸ்ரீ சுப்பிரமணியசுவாமி திருக்கல்யாணம்", en: "Subramaniya Swami Thirukalyanam", img: "",
      body: "வள்ளி மற்றும் தெய்வானையுடன் முருகப்பெருமான் திருக்கல்யாணம் தெய்விக உற்சவமாகக் கொண்டாடப்படும் சிறப்பு நிகழ்வு.",
      spirit: "குடும்ப ஒற்றுமையும் திருமண நலனும் செழிக்கவும் அன்பும் அமைதியும் அருளவும் நடைபெறும் புனித திருக்கல்யாணம்.",
      day: "திருக்கல்யாண விழா நாள்", timing: "" }
  ]
};

/* ---------------------- Helpers ---------------------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouchOrSmall = () => window.matchMedia("(max-width: 860px)").matches;

// Icons (inline SVG, no external requests)
const ICON = {
  pin:   '<svg viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>',
  phone: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  mail:  '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 6l9 7 9-7"/></svg>',
  fb:    '<svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8z"/></svg>',
  ig:    '<svg viewBox="0 0 24 24"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.5-3.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z"/></svg>',
  yt:    '<svg viewBox="0 0 24 24"><path d="M22 8.5a3 3 0 0 0-2-2C18 6 12 6 12 6s-6 0-8 .5a3 3 0 0 0-2 2A31 31 0 0 0 1.5 12 31 31 0 0 0 2 15.5a3 3 0 0 0 2 2C6 18 12 18 12 18s6 0 8-.5a3 3 0 0 0 2-2 31 31 0 0 0 .5-3.5 31 31 0 0 0-.5-3.5zM10 15V9l5 3-5 3z"/></svg>',
  wa:    '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.2 14.8l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 0 1 12 4zm-3 4c-.2 0-.5 0-.7.3-.2.3-.9.9-.9 2.2s.9 2.6 1 2.8c.1.2 1.8 2.8 4.4 3.8 2.2.9 2.6.7 3.1.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3l-2-1c-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.6-1.5-1.9-.1-.3 0-.4.1-.6l.5-.5.3-.5v-.5l-.9-2.2c-.2-.5-.4-.5-.6-.5z"/></svg>'
};

/* ---------------------- Nav / header ---------------------- */
function initNav() {
  const navigation = $$(".site-header, .nav");
  if (!navigation.length) return;

  const path = location.pathname.split("/").pop() || "index.html";
  $$(".nav-links a").forEach(link => {
    if (link.getAttribute("href") === path) {
      link.setAttribute("aria-current", "page");
    }
  });

  const toggle = $(".nav-toggle");
  if (toggle) {
    const menu = toggle.closest(".nav");
    menu.classList.add("has-menu-toggle");
    const setOpen = open => toggle.setAttribute("aria-expanded", String(open));
    const isOpen = () => toggle.getAttribute("aria-expanded") === "true";

    toggle.addEventListener("click", () => setOpen(!isOpen()));
    document.addEventListener("click", event => {
      if (isOpen() && !menu.contains(event.target)) setOpen(false);
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });
    window.addEventListener("pageshow", () => setOpen(false));
    window.matchMedia("(max-width: 860px)").addEventListener("change", () => setOpen(false));
  }

  // Start from the browser's restored scroll position on each page visit.
  let startY = Math.max(0, window.scrollY);
  window.addEventListener("pageshow", () => {
    startY = Math.max(0, window.scrollY);
    navigation.forEach(element => element.classList.remove("is-hidden"));
  });
  window.addEventListener("scroll", () => {
    const scrollY = Math.max(0, window.scrollY);
    if (scrollY === 0) {
      startY = 0;
      navigation.forEach(element => element.classList.remove("is-hidden"));
    } else if (scrollY > startY + 8) {
      navigation.forEach(element => element.classList.add("is-hidden"));
    }
  }, { passive: true });
}

/* ---------------------- Temple details and links ---------------------- */
function fillTempleText() {
  $$("[data-temple-text]").forEach(el => {
    const key = el.dataset.templeText;
    const val = key.split(".").reduce((o, k) => (o ? o[k] : undefined), TEMPLE_DATA);
    if (val !== undefined) el.textContent = val;
  });
  $$("[data-href]").forEach(el => {
    const key = el.dataset.href;
    const val = key.split(".").reduce((o, k) => (o ? o[k] : undefined), TEMPLE_DATA);
    if (val) el.setAttribute("href", val);
    if (key.startsWith("temple.social.")) {
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
  });
}

/* ---------------------- Index: specialities ---------------------- */
function renderSpecialities() {
  const root = $("#spec-track");
  if (!root) return;
  root.innerHTML = TEMPLE_DATA.specialities.map((s, i) => `
    <article class="spec-item">
      <div class="spec-body">
        <h3>${s.ta}</h3>
        <p>${s.body}</p>
      </div>
    </article>`).join("");

  $$(".spec-item", root).forEach(item => {
    item.removeAttribute("aria-expanded");
  });
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const phoneLayout = window.matchMedia("(max-width: 767px)");
  const control = $(".spec-motion");
  const pixelsPerSecond = 38;
  let paused = false;
  let resumeAt = 0;
  let previousFrame;
  let fractionalDistance = 0;
  let loopActive = false;
  let loopWidth = 0;

  control.hidden = motion.matches;
  motion.addEventListener("change", setLoop);
  control.addEventListener("click", () => {
    paused = !paused;
    control.textContent = paused ? "தொடங்கு" : "நிறுத்து";
  });

  const deferMotion = () => { resumeAt = performance.now() + 2500; };
  root.addEventListener("pointerdown", deferMotion);
  root.addEventListener("pointerup", deferMotion);

  const originals = $$(".spec-item", root);

  function setLoop() {
    $$(".spec-item.is-loop-clone", root).forEach(clone => clone.remove());
    loopActive = !phoneLayout.matches && !motion.matches;
    root.scrollLeft = 0;

    if (!loopActive) {
      loopWidth = 0;
      return;
    }

    const gap = parseFloat(getComputedStyle(root).columnGap || getComputedStyle(root).gap) || 0;
    loopWidth = originals.reduce((width, item) => width + item.offsetWidth, 0) + gap * originals.length;

    originals.forEach(item => {
      const clone = item.cloneNode(true);
      clone.classList.add("is-loop-clone");
      clone.setAttribute("aria-hidden", "true");
      clone.removeAttribute("tabindex");
      root.appendChild(clone);
    });
  }

  setLoop();
  phoneLayout.addEventListener("change", setLoop);

  const slide = now => {
    window.requestAnimationFrame(slide);
    const elapsed = previousFrame === undefined ? 0 : Math.min(now - previousFrame, 32);
    previousFrame = now;

    if (paused || !loopActive || motion.matches || document.hidden || now < resumeAt || root.matches(":focus-within")) {
      fractionalDistance = 0;
      return;
    }

    if (loopWidth > 0 && root.scrollLeft >= loopWidth) {
      root.scrollLeft = 0;
      return;
    }

    fractionalDistance += elapsed * pixelsPerSecond / 1000;
    const distance = Math.floor(fractionalDistance);
    if (distance > 0) {
      root.scrollLeft += distance;
      fractionalDistance -= distance;
    }
  };

  root.scrollBehavior = "auto";
  window.requestAnimationFrame(slide);
}

/* ---------------------- Deivangal: folding gallery ---------------------- */
function renderDeities() {
  const root = $("#deity-root");
  if (!root) return;
  root.innerHTML = TEMPLE_DATA.deities.map((d, i) => {
    const flip = i % 2 === 1;
    const shape = d.imageClass || (i % 2 === 0 ? "arch" : "round");
    return `
    <section class="deity-scene" id="deity-${i + 1}" data-deity="${i + 1}" aria-labelledby="deity-title-${i + 1}">
      <div class="wrap">
        <div class="deity-row ${flip ? "flip" : ""}">
          <div class="deity-img">
            <div class="frame ${shape}" data-parallax>
              <img src="${d.img}" alt="${d.imageAlt}" loading="lazy">
            </div>
            <span class="ring" aria-hidden="true"></span>
          </div>
          <div class="deity-copy">
            <h2 id="deity-title-${i + 1}"${d.titleClass ? ` class="${d.titleClass}"` : ""}>${d.ta}</h2>
            <div class="manuscript" data-manuscript>
              <div class="manuscript-inner">
                <div class="leaf" data-leaf>
                  <div class="fold-shade" data-shade></div>
                  <div class="leaf-title">
                    <span${d.titleClass ? ` class="${d.titleClass}"` : ""}>${d.ta}</span><small></small>
                  </div>
                  <div class="leaf-body">
                    <div class="deco" data-deco><span></span><i></i><span></span></div>
                    ${d.facts ? `<ul class="deity-facts">${d.facts.map(fact => `<li>${fact}</li>`).join("")}</ul>` : ""}
                    <p>${d.text}</p>
                  </div>
                </div>
              </div>
            </div>
            <span class="fold-hint" data-hint><i></i>சுருளை விரிக்க கீழே உருட்டவும்</span>
          </div>
        </div>
      </div>
    </section>`;
  }).join("");

  // Side index rail
  const rail = $("#index-rail");
  if (rail) {
    rail.innerHTML = TEMPLE_DATA.deities.map((d, i) =>
      `<a href="#deity-${i + 1}" aria-label="${d.ta}"><span>${d.ta}</span></a>`).join("");
  }
}

/* ---------------------- Poojas: editorial chapters ---------------------- */
function renderPoojas() {
  const root = $("#pooja-root");
  if (!root) return;
  root.innerHTML = TEMPLE_DATA.poojas.map((p, i) => {
    const n = String(i + 1).padStart(2, "0");
    const rev = i % 2 === 1;
    const alt = i % 2 === 1 ? " alt" : "";
    const featured = i === 0 ? " pooja-featured" : "";
    const highlight = p.highlight ? `<p class="p-highlight">${p.highlight}</p>` : "";
    return `
    <section class="pooja-chapter${alt}${featured}" data-pooja>
      <div class="wrap">
        <div class="pooja-grid pooja-grid--text ${rev ? "rev" : ""}">
          <div class="p-copy" data-pooja-copy>
            <div class="pooja-num" aria-hidden="true">${n}</div>
            <div class="eyebrow">${p.en}</div>
            <h2 class="${i === 0 ? "pooja-featured-title" : ""}">${p.ta}</h2>
            <p>${p.body}</p>
            ${highlight}
            <div class="p-meta p-meta--day">
              <div><b>நாள் · Day</b><span>${p.day}</span></div>
            </div>
            <p class="p-spirit">${p.spirit}</p>
          </div>
        </div>
      </div>
    </section>`;
  }).join("");

  // Calendar table
  const tbody = $("#cal-body");
  if (tbody) {
    tbody.innerHTML = TEMPLE_DATA.poojas.map(p => `
      <tr><td class="name">${p.ta}</td><td>${p.day}</td></tr>`).join("");
  }
}

/* ---------------------- Contact: maps ---------------------- */
function renderMaps() {
  $$("[data-map]").forEach(box => {
    const q = encodeURIComponent("12.6872255,78.6166541");
    const iframe = document.createElement("iframe");
    iframe.loading = "lazy";
    iframe.referrerPolicy = "no-referrer-when-downgrade";
    iframe.title = "Google Maps — Indhupettai, Palarru Karaiyoram, Vaniyambadi, Tirupattur District";
    iframe.src = `https://www.google.com/maps?q=${q}&output=embed`;
    box.appendChild(iframe);
  });
}

/* ---------------------- Invitation gallery ---------------------- */
function initInvitationLightbox() {
  const cards = $$(".invitation-card");
  const modal = $("#invitation-modal");
  if (!cards.length || !modal) return;

  const image = $(".invitation-modal-image", modal);
  const closeButton = $(".invitation-modal-close", modal);
  const prevButton = $(".invitation-modal-prev", modal);
  const nextButton = $(".invitation-modal-next", modal);
  const images = cards.map(card => $("img", card).src);
  let current = 0;

  const show = index => {
    current = (index + images.length) % images.length;
    image.src = images[current];
  };
  const open = index => {
    show(index);
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeButton.focus();
  };
  const close = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  cards.forEach((card, index) => card.addEventListener("click", () => open(index)));
  closeButton.addEventListener("click", close);
  prevButton.addEventListener("click", () => show(current - 1));
  nextButton.addEventListener("click", () => show(current + 1));
  modal.addEventListener("click", event => { if (event.target === modal) close(); });
  document.addEventListener("keydown", event => {
    if (!modal.classList.contains("open")) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });
}

/* ---------------------- Init ---------------------- */
document.addEventListener("DOMContentLoaded", () => {
  fillTempleText();
  initNav();
  renderSpecialities();
  renderDeities();
  renderPoojas();
  renderMaps();
  initInvitationLightbox();
  document.dispatchEvent(new CustomEvent("content:ready"));
});
