import type { Language } from './storage';

/**
 * Single unified bilingual translation dictionary (English & natural, elder-like Hindi).
 * Designed so a native Hindi reviewer can audit and edit every string in one place.
 */
export const TRANSLATIONS = {
  en: {
    brand: 'Panchdeep',
    brandHindi: 'पंचदीप',
    tagline:
      "Your family's daily and yearly calendar, with panchang, numbers and timings explained honestly.",
    skipToMain: 'Skip to main content',
    langSwitchLabel: 'हिन्दी',
    navToday: 'Today',
    navPuja: 'Puja',
    navFamily: 'Family',
    navNumbers: 'Numbers',
    navMuhurat: 'Muhurat',
    navGuide: 'Guide',
    profileCta: 'Profile',
    traditionPurnimant: 'North Indian (Purnimant)',
    traditionAmant: 'West & South (Amant)',
    traditionLabel: 'Calendar tradition',
    ayanamsaShort: 'Lahiri Ayanamsa · Drik Ganita',
    todayEyebrow: "Today's Panchang",
    otherDayEyebrow: 'Panchang',
    prevDay: 'Prev',
    nextDay: 'Next',
    goToday: 'Today',
    tithi: 'Tithi',
    nakshatra: 'Nakshatra',
    yoga: 'Yoga',
    karana: 'Karana',
    sunrise: 'Sunrise',
    sunset: 'Sunset',
    rahuKaal: 'Rahu Kaal',
    abhijit: 'Abhijit window',
    abhijitWedNote: 'Often avoided on Wed',
    endsAt: 'Ends',
    fullDay: 'All day',
    vikramSamvat: 'Vikram Samvat',
    pakshaShukla: 'Shukla Paksha',
    pakshaKrishna: 'Krishna Paksha',
    adhikMaasLabel: 'Adhik Maas',
    howCalculated: 'How we calculated this',
    shareCard: 'Share card',
    reportError: 'Report an error',
    personalDayTitle: 'Your personal day',
    personalDayEmptyTitle: 'Make Panchdeep yours',
    personalDayEmptyDesc:
      'Add your name, birth date, and city once to see your personal day number and family reminders. Everything stays on your phone—nothing is sent to any server.',
    setupProfileBtn: 'Set up profile',
    editProfileBtn: 'Edit profile',
    oneThingTitle: 'One thing to know today',
    mythVsFact: 'Myth vs. Fact',
    festivalToday: 'Observed today',
    festivalOnDay: 'Observed on this day',
    alsoToday: 'Also',
    nextMajorTitle: 'Next big festival',
    pastDay: 'Past',
    upcomingTitle: 'Next upcoming fast or festival',
    inDays: 'In {n} days',
    tomorrow: 'Tomorrow',
    todayWord: 'Today',
    birthdayAlertTitle: 'Upcoming family birthday',
    birthdayToday: "Today is {name}'s birthday!",
    birthdayTomorrow: "{name}'s birthday is tomorrow",
    birthdayInDays: "{name}'s birthday in {n} days",
    turnsAge: 'Turning {age}',
    profileTitle: 'Your Profile & Settings',
    nameLabel: 'Your Name',
    namePlaceholder: 'e.g. Sunita Sharma',
    dobLabel: 'Date of Birth',
    cityLabel: 'City (for sunrise & panchang)',
    langLabel: 'Language',
    themeLabel: 'Appearance',
    themeLight: 'Warm Sandal (Light)',
    themeDark: 'Midnight Indigo (Dark)',
    saveProfile: 'Save on this phone',
    privacyShort:
      'Privacy promise: Your profile and family list stay only in this browser on your phone. Nothing is uploaded to any server.',
    deleteDataBtn: 'Delete all my data',
    deleteConfirmTitle: 'Delete all saved data on this phone?',
    deleteConfirmDesc:
      'This removes your profile, family members, and preferences from this device.',
    confirmDelete: 'Yes, delete everything',
    cancel: 'Cancel',
    profileSavedToast: 'Profile saved on your phone',
    dataDeletedToast: 'All saved data removed from this phone',
    storageFallbackWarn:
      'Browser storage is turned off or full. Panchdeep will work during this visit, but your profile may not stay saved after closing.',
    // Validation
    errNameRequired: 'Please enter a name with at least 2 letters.',
    errNameChars: 'Please use letters and spaces only (English or Hindi).',
    errDobRequired: 'Please choose a valid date of birth.',
    errDobFuture: 'Date of birth cannot be in the future.',
    errDobOld: 'Please enter a birth year from 1900 onwards.',
    // Family
    familyTitle: 'Family Profiles',
    familySubtitle:
      'Keep birthdays, numbers, and gentle pair insights for your loved ones in one place.',
    addMemberBtn: 'Add member',
    editMember: 'Edit',
    deleteMember: 'Remove',
    removeConfirmQ: 'Remove {name} from your family list?',
    relationLabel: 'Relation',
    relations: {
      parent: 'Parent',
      spouse: 'Spouse',
      child: 'Child',
      sibling: 'Sibling',
      other: 'Family / Friend',
    },
    familyEmptyTitle: 'No family members added yet',
    familyEmptyDesc:
      'Add parents, spouse, or children to see their Mulank, Bhagyank, Lo Shu grid, and upcoming birthday reminders.',
    mulank: 'Mulank',
    bhagyank: 'Bhagyank',
    lifePath: 'Life Path',
    nameNum: 'Name No.',
    personalYear: 'Personal Year',
    viewFullChart: 'Full chart',
    pairViewTitle: 'Family Pair View',
    pairFunNotice: 'For fun · Not a traditional Vedic method',
    pairSelectA: 'First person',
    pairSelectB: 'Second person',
    pairNeedTwo:
      'Add at least two people (your profile + a family member, or two family members) to explore the playful pair view.',
    pairSelfLabel: 'You',
    pairWorkingNote:
      'This playful score blends Mulank synergy, Bhagyank harmony, and shared Lo Shu digits. Real relationships grow through care, patience, and conversation—not numbers.',
    // Numerology
    numTitle: 'Numerology Chart',
    numSubtitle:
      'Transparent step-by-step workings for Mulank, Bhagyank, Chaldean name value, and Lo Shu grid.',
    tabMyChart: 'Full Chart',
    tabGuide: 'Numbers 1–9',
    selectPerson: 'Viewing chart for',
    quickTry: 'Try any custom date & name',
    loshuTitle: 'Interactive Lo Shu Grid',
    loshuHint:
      'Tap any digit (1–9) to see what it represents and a practical, non-superstitious habit if it is missing.',
    presentCount: 'Appears {n} time(s) in birth date',
    missingCell: 'Not present in birth date',
    gentleBalance: 'Practical everyday habit to nurture this quality',
    chaldeanNote: 'Chaldean system uses English letters (A–Z).',
    chaldeanTranslitNote:
      'Estimated from phonetic English spelling ({str}). Enter English letters for exact Chaldean calculation.',
    planet: 'Planet (Graha)',
    colour: 'Colour',
    dayWord: 'Favourable Day',
    traits: 'Key Traits',
    // Muhurat
    muhuratTitle: 'Muhurat Finder',
    muhuratSubtitle:
      'A guided starting point using sunrise Tithi, Nakshatra, and weekday for your city.',
    chooseEvent: '1. Choose occasion',
    chooseMonth: '2. Choose month',
    chooseCity: '3. City',
    events: {
      wedding: 'Wedding (Vivah)',
      griha: 'Griha Pravesh',
      vehicle: 'Vehicle Purchase',
      naming: 'Naming (Namkaran)',
      travel: 'Travel (Yatra)',
    },
    muhuratDisclaimerTitle: 'A pandit should confirm every date.',
    muhuratDisclaimerBody:
      'This calendar checks basic Panchang factors (sunrise Tithi, Nakshatra, weekday, and Bhadra). For weddings and griha pravesh it also leaves out Chaturmas, Kharmas, and Adhik Maas. It does NOT check:',
    muhuratNotChecked: [
      'Solar & Lunar Eclipses (Grahan & Sutak)',
      'Guru / Shukra Tara Asta (planetary combustion)',
      'Personal Kundli, Tara Bala, and Chandra Bala',
    ],
    legendGood: 'Favourable',
    legendModerate: 'Moderate',
    legendAvoid: 'Avoid',
    shortlistTitle: 'Shortlisted dates this month',
    noShortlist:
      'No strong preliminary dates found this month under these filters. Try the next month or speak with your family pandit.',
    selectedDayDetails: 'Selected day details',
    // Share card
    shareTitle: 'Create Share Card',
    shareFormat: 'Image size',
    formatStatus: 'WhatsApp Status / Story (9:16)',
    formatSquare: 'Square Post / Chat (1:1)',
    includeNameToggle: 'Show personal name on image',
    sharePrivacyHint: 'Only the details shown in the preview above appear on the image.',
    downloadPng: 'Download PNG',
    shareNative: 'Share to WhatsApp / Apps',
    shareReadyToast: 'Share card saved to your device',
    // Report Error
    reportTitle: 'Report an Error',
    reportIntro:
      'Noticed a Tithi timing difference, wording issue, or bug? Capture the details below—nothing is uploaded automatically.',
    reportType: 'What looked off?',
    reportTypes: {
      panchang: 'Tithi / Nakshatra / Sunrise timing',
      festival: 'Festival or fast date',
      numerology: 'Numerology calculation',
      hindi: 'Hindi wording / translation',
      other: 'Something else',
    },
    reportDetails: 'Short note (optional)',
    reportPlaceholder:
      'e.g. Our local printed panchang shows Ekadashi ending 15 minutes earlier...',
    reportSubmit: 'Save & copy report',
    reportSavedMsg:
      'Report saved on this phone. Email it to us so we can fix the problem.',
    reportCopyFallback: 'Copy the summary below manually:',
    reportEmail: 'Email this report',
    copy: 'Copy',
    copied: 'Copied',
    done: 'Done',
    close: 'Close',
    // Guide / Trust
    guideTitle: 'How Panchdeep Works',
    guideSubtitle: 'Our astronomical methods, traditions, honest limits, and privacy promise.',
    footerDisclaimer:
      'Panchdeep is for cultural, calendar, and educational reference only—not religious, medical, legal, or financial advice. Please confirm important dates with a pandit.',
    weekdaysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    weekdaysFull: [
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ],
    monthsGreg: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ],
  },
  hi: {
    brand: 'पंचदीप',
    brandHindi: 'Panchdeep',
    tagline:
      'आपके परिवार का रोज़ का और साल का पंचांग — तिथि, अंक और मुहूर्त, सीधी और सच्ची बात के साथ।',
    skipToMain: 'मुख्य सामग्री पर जाएं',
    langSwitchLabel: 'English',
    navToday: 'आज',
    navPuja: 'पूजा',
    navFamily: 'परिवार',
    navNumbers: 'अंक',
    navMuhurat: 'मुहूर्त',
    navGuide: 'जानकारी',
    profileCta: 'प्रोफ़ाइल',
    traditionPurnimant: 'उत्तर भारतीय (पूर्णिमांत)',
    traditionAmant: 'पश्चिम व दक्षिण (अमांत)',
    traditionLabel: 'पंचांग परंपरा',
    ayanamsaShort: 'लाहिड़ी अयनांश · दृक गणित',
    todayEyebrow: 'आज का पंचांग',
    otherDayEyebrow: 'पंचांग',
    prevDay: 'पिछला',
    nextDay: 'अगला',
    goToday: 'आज',
    tithi: 'तिथि',
    nakshatra: 'नक्षत्र',
    yoga: 'योग',
    karana: 'करण',
    sunrise: 'सूर्योदय',
    sunset: 'सूर्यास्त',
    rahuKaal: 'राहु काल',
    abhijit: 'अभिजित मुहूर्त',
    abhijitWedNote: 'बुधवार को प्रायः टाला जाता है',
    endsAt: 'समाप्ति',
    fullDay: 'पूरे दिन',
    vikramSamvat: 'विक्रम संवत',
    pakshaShukla: 'शुक्ल पक्ष',
    pakshaKrishna: 'कृष्ण पक्ष',
    adhikMaasLabel: 'अधिक मास',
    howCalculated: 'हमने यह कैसे निकाला',
    shareCard: 'शेयर कार्ड',
    reportError: 'गलती बताएं',
    personalDayTitle: 'आपका आज का अंक',
    personalDayEmptyTitle: 'पंचदीप को अपना बनाएं',
    personalDayEmptyDesc:
      'अपना नाम, जन्मतिथि और शहर एक बार भरें ताकि आज का व्यक्तिगत अंक और जन्मदिन की याद दिलाई जा सके। सारा डेटा केवल आपके फोन में रहता है।',
    setupProfileBtn: 'प्रोफ़ाइल बनाएं',
    editProfileBtn: 'प्रोफ़ाइल बदलें',
    oneThingTitle: 'आज जानने लायक एक बात',
    mythVsFact: 'भ्रम और सच',
    festivalToday: 'आज का विशेष दिन',
    festivalOnDay: 'इस दिन का व्रत या त्योहार',
    alsoToday: 'साथ ही',
    nextMajorTitle: 'अगला बड़ा त्योहार',
    pastDay: 'बीत चुका',
    upcomingTitle: 'आगामी व्रत या त्योहार',
    inDays: '{n} दिन बाद',
    tomorrow: 'कल',
    todayWord: 'आज',
    birthdayAlertTitle: 'परिवार में आने वाला जन्मदिन',
    birthdayToday: 'आज {name} का जन्मदिन है!',
    birthdayTomorrow: 'कल {name} का जन्मदिन है',
    birthdayInDays: '{name} का जन्मदिन {n} दिन बाद है',
    turnsAge: '{age} वर्ष के होंगे',
    profileTitle: 'आपकी प्रोफ़ाइल और सेटिंग्स',
    nameLabel: 'आपका नाम',
    namePlaceholder: 'जैसे: सुनीता शर्मा',
    dobLabel: 'जन्मतिथि',
    cityLabel: 'शहर (सूर्योदय और पंचांग के लिए)',
    langLabel: 'भाषा',
    themeLabel: 'रंग-रूप',
    themeLight: 'चंदन (हल्का)',
    themeDark: 'रात्रि नील (डार्क)',
    saveProfile: 'फोन में सहेजें',
    privacyShort:
      'गोपनीयता: आपकी और परिवार की जानकारी केवल इसी फोन के ब्राउज़र में रहती है। कहीं भेजी नहीं जाती।',
    deleteDataBtn: 'मेरा सारा डेटा हटाएं',
    deleteConfirmTitle: 'इस फोन से सारा सहेजा हुआ डेटा हटाएं?',
    deleteConfirmDesc:
      'इससे आपकी प्रोफ़ाइल, परिवार के सदस्य और सेटिंग्स इस फोन से हट जाएंगी।',
    confirmDelete: 'हां, सब हटाएं',
    cancel: 'रद्द करें',
    profileSavedToast: 'प्रोफ़ाइल आपके फोन में सहेज दी गई',
    dataDeletedToast: 'सारा डेटा इस फोन से हटा दिया गया',
    storageFallbackWarn:
      'ब्राउज़र स्टोरेज बंद है या भर गया है। अभी के लिए सब चलेगा, पर ऐप बंद करने पर जानकारी नहीं रुकेगी।',
    // Validation
    errNameRequired: 'कृपया कम से कम 2 अक्षरों का नाम लिखें।',
    errNameChars: 'कृपया केवल अक्षर और स्पेस का उपयोग करें (हिंदी या अंग्रेज़ी)।',
    errDobRequired: 'कृपया सही जन्मतिथि चुनें।',
    errDobFuture: 'जन्मतिथि आने वाले समय की नहीं हो सकती।',
    errDobOld: 'कृपया 1900 या उसके बाद का जन्म वर्ष चुनें।',
    // Family
    familyTitle: 'परिवार की प्रोफ़ाइल',
    familySubtitle:
      'अपनों के जन्मदिन, अंक और आपसी तालमेल की जानकारी एक ही जगह रखें।',
    addMemberBtn: 'सदस्य जोड़ें',
    editMember: 'बदलें',
    deleteMember: 'हटाएं',
    removeConfirmQ: 'क्या {name} को परिवार की सूची से हटाएं?',
    relationLabel: 'रिश्ता',
    relations: {
      parent: 'माता / पिता',
      spouse: 'जीवनसाथी',
      child: 'संतान',
      sibling: 'भाई / बहन',
      other: 'परिवार / मित्र',
    },
    familyEmptyTitle: 'अभी कोई सदस्य नहीं जोड़ा गया',
    familyEmptyDesc:
      'माता-पिता, जीवनसाथी या बच्चों को जोड़ें ताकि उनके मूलांक, भाग्यांक, लो शू ग्रिड और जन्मदिन की याद दिलाई जा सके।',
    mulank: 'मूलांक',
    bhagyank: 'भाग्यांक',
    lifePath: 'जीवन पथ',
    nameNum: 'नाम अंक',
    personalYear: 'व्यक्तिगत वर्ष',
    viewFullChart: 'पूरा विवरण',
    pairViewTitle: 'आपसी तालमेल (जोड़ी)',
    pairFunNotice: 'मनोरंजन के लिए · पारंपरिक वैदिक विधि नहीं',
    pairSelectA: 'पहले व्यक्ति',
    pairSelectB: 'दूसरे व्यक्ति',
    pairNeedTwo:
      'तालमेल देखने के लिए कम से कम दो लोगों की जानकारी जोड़ें (आपकी प्रोफ़ाइल + एक सदस्य, या दो सदस्य)।',
    pairSelfLabel: 'आप',
    pairWorkingNote:
      'यह केवल मनोरंजन के लिए है—मूलांक, भाग्यांक और साझा लो शू अंकों से निकाला गया है। असली रिश्ते समझदारी, धैर्य और अपनेपन से बनते हैं, अंकों से नहीं।',
    // Numerology
    numTitle: 'अंक ज्योतिष विवरण',
    numSubtitle:
      'मूलांक, भाग्यांक, कैल्डियन नाम अंक और लो शू ग्रिड — हर चरण की साफ़ गणना के साथ।',
    tabMyChart: 'पूरा चार्ट',
    tabGuide: 'अंक 1–9 परिचय',
    selectPerson: 'किसका चार्ट देख रहे हैं',
    quickTry: 'कोई और नाम व जन्मतिथि जांचें',
    loshuTitle: 'इंटरैक्टिव लो शू ग्रिड',
    loshuHint:
      'किसी भी अंक (1–9) पर टैप करें और जानें उसका अर्थ तथा न होने पर सरल रोज़मर्रा की आदत।',
    presentCount: 'जन्मतिथि में {n} बार आता है',
    missingCell: 'जन्मतिथि में यह अंक नहीं है',
    gentleBalance: 'इस गुण को बढ़ाने की सरल और व्यावहारिक आदत',
    chaldeanNote: 'कैल्डियन विधि अंग्रेज़ी अक्षरों (A–Z) पर आधारित है।',
    chaldeanTranslitNote:
      'हिंदी नाम के ध्वनि-आधारित अंग्रेज़ी रूप ({str}) से अनुमानित। सटीक मान के लिए अंग्रेज़ी वर्तनी लिखें।',
    planet: 'ग्रह',
    colour: 'रंग',
    dayWord: 'शुभ दिन',
    traits: 'मुख्य गुण',
    // Muhurat
    muhuratTitle: 'मुहूर्त खोजें',
    muhuratSubtitle:
      'आपके शहर के सूर्योदय की तिथि, नक्षत्र और वार के आधार पर शुरुआती मार्गदर्शन।',
    chooseEvent: '1. शुभ कार्य चुनें',
    chooseMonth: '2. महीना चुनें',
    chooseCity: '3. शहर',
    events: {
      wedding: 'विवाह',
      griha: 'गृह प्रवेश',
      vehicle: 'वाहन खरीद',
      naming: 'नामकरण संस्कार',
      travel: 'यात्रा',
    },
    muhuratDisclaimerTitle: 'हर तारीख की पुष्टि पंडित जी से ज़रूर करवा लें।',
    muhuratDisclaimerBody:
      'यह कैलेंडर केवल पंचांग के शुरुआती नियम (तिथि, नक्षत्र, वार, भद्रा) देखता है। विवाह और गृह प्रवेश में चातुर्मास, खरमास और अधिक मास भी टाले जाते हैं। इसमें ये जांच शामिल नहीं हैं:',
    muhuratNotChecked: [
      'सूर्य और चंद्र ग्रहण (सूतक काल)',
      'गुरु / शुक्र तारा अस्त',
      'व्यक्तिगत कुंडली, तारा बल और चंद्र बल',
    ],
    legendGood: 'शुभ संकेत',
    legendModerate: 'सामान्य',
    legendAvoid: 'बचें',
    shortlistTitle: 'इस महीने की संभावित तारीखें',
    noShortlist:
      'इस महीने कड़े नियमों में कोई विशेष तारीख नहीं मिली। अगला महीना देखें या अपने पंडित जी से सलाह लें।',
    selectedDayDetails: 'चुने हुए दिन का विवरण',
    // Share card
    shareTitle: 'शेयर कार्ड बनाएं',
    shareFormat: 'छवि का आकार',
    formatStatus: 'व्हाट्सऐप स्टेटस / स्टोरी (9:16)',
    formatSquare: 'चौकोर कार्ड / चैट (1:1)',
    includeNameToggle: 'कार्ड पर व्यक्तिगत नाम दिखाएं',
    sharePrivacyHint: 'ऊपर प्रीव्यू में जो दिख रहा है, केवल वही जानकारी इमेज पर आएगी।',
    downloadPng: 'इमेज डाउनलोड करें',
    shareNative: 'व्हाट्सऐप / अन्य ऐप पर भेजें',
    shareReadyToast: 'शेयर कार्ड आपके फोन में सहेज दिया गया',
    // Report Error
    reportTitle: 'गलती बताएं',
    reportIntro:
      'यदि तिथि का समय, त्योहार की तारीख या हिंदी शब्दों में कोई त्रुटि दिखे, तो नीचे विवरण लिखें। कुछ भी अपने आप अपलोड नहीं होता।',
    reportType: 'क्या गलत लगा?',
    reportTypes: {
      panchang: 'तिथि / नक्षत्र / सूर्योदय का समय',
      festival: 'व्रत या त्योहार की तारीख',
      numerology: 'अंक ज्योतिष की गणना',
      hindi: 'हिंदी शब्द या अनुवाद',
      other: 'कुछ और',
    },
    reportDetails: 'संक्षिप्त विवरण (वैकल्पिक)',
    reportPlaceholder:
      'जैसे: हमारे स्थानीय पंचांग में एकादशी 15 मिनट पहले समाप्त हो रही है...',
    reportSubmit: 'रिपोर्ट सहेजें व कॉपी करें',
    reportSavedMsg:
      'धन्यवाद! रिपोर्ट फोन में सहेज ली गई है। हमें ईमेल करें ताकि हम गलती ठीक कर सकें।',
    reportCopyFallback: 'नीचे दिया गया विवरण खुद कॉपी करें:',
    reportEmail: 'रिपोर्ट ईमेल करें',
    copy: 'कॉपी करें',
    copied: 'कॉपी हो गया',
    done: 'ठीक है',
    close: 'बंद करें',
    // Guide / Trust
    guideTitle: 'पंचदीप कैसे काम करता है',
    guideSubtitle: 'हमारी गणना विधि, परंपरा, सीमाएं और आपके परिवार से हमारा वादा।',
    footerDisclaimer:
      'पंचदीप केवल सांस्कृतिक, पंचांग और शैक्षिक जानकारी के लिए है — यह धार्मिक, चिकित्सा, कानूनी या वित्तीय सलाह नहीं है। शुभ कार्यों की तारीख पंडित जी से अवश्य पुष्टि करें।',
    weekdaysShort: ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'],
    weekdaysFull: [
      'रविवार',
      'सोमवार',
      'मंगलवार',
      'बुधवार',
      'गुरुवार',
      'शुक्रवार',
      'शनिवार',
    ],
    monthsGreg: [
      'जनवरी',
      'फ़रवरी',
      'मार्च',
      'अप्रैल',
      'मई',
      'जून',
      'जुलाई',
      'अगस्त',
      'सितंबर',
      'अक्टूबर',
      'नवंबर',
      'दिसंबर',
    ],
  },
} as const;

export type TranslationDict = (typeof TRANSLATIONS)['en'];

export function interpolate(
  template: string,
  vars: Record<string, string | number> = {}
): string {
  let out = template;
  for (const [k, v] of Object.entries(vars)) {
    out = out.split(`{${k}}`).join(String(v));
  }
  return out;
}

export function getDict(lang: Language) {
  return TRANSLATIONS[lang];
}

export const TITHI_NAMES: [string, string][] = [
  ['Pratipada', 'प्रतिपदा'],
  ['Dwitiya', 'द्वितीया'],
  ['Tritiya', 'तृतीया'],
  ['Chaturthi', 'चतुर्थी'],
  ['Panchami', 'पंचमी'],
  ['Shashthi', 'षष्ठी'],
  ['Saptami', 'सप्तमी'],
  ['Ashtami', 'अष्टमी'],
  ['Navami', 'नवमी'],
  ['Dashami', 'दशमी'],
  ['Ekadashi', 'एकादशी'],
  ['Dwadashi', 'द्वादशी'],
  ['Trayodashi', 'त्रयोदशी'],
  ['Chaturdashi', 'चतुर्दशी'],
  ['Purnima', 'पूर्णिमा'],
  ['Amavasya', 'अमावस्या'],
];

export const NAKSHATRA_NAMES: [string, string][] = [
  ['Ashwini', 'अश्विनी'],
  ['Bharani', 'भरणी'],
  ['Krittika', 'कृत्तिका'],
  ['Rohini', 'रोहिणी'],
  ['Mrigashira', 'मृगशिरा'],
  ['Ardra', 'आर्द्रा'],
  ['Punarvasu', 'पुनर्वसु'],
  ['Pushya', 'पुष्य'],
  ['Ashlesha', 'आश्लेषा'],
  ['Magha', 'मघा'],
  ['Purva Phalguni', 'पूर्वा फाल्गुनी'],
  ['Uttara Phalguni', 'उत्तरा फाल्गुनी'],
  ['Hasta', 'हस्त'],
  ['Chitra', 'चित्रा'],
  ['Swati', 'स्वाति'],
  ['Vishakha', 'विशाखा'],
  ['Anuradha', 'अनुराधा'],
  ['Jyeshtha', 'ज्येष्ठा'],
  ['Mula', 'मूल'],
  ['Purva Ashadha', 'पूर्वाषाढ़ा'],
  ['Uttara Ashadha', 'उत्तराषाढ़ा'],
  ['Shravana', 'श्रवण'],
  ['Dhanishta', 'धनिष्ठा'],
  ['Shatabhisha', 'शतभिषा'],
  ['Purva Bhadrapada', 'पूर्वा भाद्रपद'],
  ['Uttara Bhadrapada', 'उत्तरा भाद्रपद'],
  ['Revati', 'रेवती'],
];

export const YOGA_NAMES: [string, string][] = [
  ['Vishkambha', 'विष्कुम्भ'],
  ['Priti', 'प्रीति'],
  ['Ayushman', 'आयुष्मान'],
  ['Saubhagya', 'सौभाग्य'],
  ['Shobhana', 'शोभन'],
  ['Atiganda', 'अतिगण्ड'],
  ['Sukarma', 'सुकर्मा'],
  ['Dhriti', 'धृति'],
  ['Shula', 'शूल'],
  ['Ganda', 'गण्ड'],
  ['Vriddhi', 'वृद्धि'],
  ['Dhruva', 'ध्रुव'],
  ['Vyaghata', 'व्याघात'],
  ['Harshana', 'हर्षण'],
  ['Vajra', 'वज्र'],
  ['Siddhi', 'सिद्धि'],
  ['Vyatipata', 'व्यतीपात'],
  ['Variyana', 'वरीयान'],
  ['Parigha', 'परिघ'],
  ['Shiva', 'शिव'],
  ['Siddha', 'सिद्ध'],
  ['Sadhya', 'साध्य'],
  ['Shubha', 'शुभ'],
  ['Shukla', 'शुक्ल'],
  ['Brahma', 'ब्रह्म'],
  ['Indra', 'इन्द्र'],
  ['Vaidhriti', 'वैधृति'],
];

export const KARANA_NAMES: Record<number, [string, string]> = {
  0: ['Kimstughna', 'किंस्तुघ्न'],
  1: ['Bava', 'बव'],
  2: ['Balava', 'बालव'],
  3: ['Kaulava', 'कौलव'],
  4: ['Taitila', 'तैतिल'],
  5: ['Garaja', 'गरज'],
  6: ['Vanija', 'वणिज'],
  7: ['Vishti (Bhadra)', 'विष्टि (भद्रा)'],
  8: ['Shakuni', 'शकुनि'],
  9: ['Chatushpada', 'चतुष्पद'],
  10: ['Naga', 'नाग'],
};

export const HINDU_MONTHS: [string, string][] = [
  ['Chaitra', 'चैत्र'],
  ['Vaishakha', 'वैशाख'],
  ['Jyeshtha', 'ज्येष्ठ'],
  ['Ashadha', 'आषाढ़'],
  ['Shravana', 'श्रावण'],
  ['Bhadrapada', 'भाद्रपद'],
  ['Ashwin', 'आश्विन'],
  ['Kartika', 'कार्तिक'],
  ['Margashirsha', 'मार्गशीर्ष'],
  ['Pausha', 'पौष'],
  ['Magha', 'माघ'],
  ['Phalguna', 'फाल्गुन'],
];

export interface MythFactItem {
  enTitle: string;
  enBody: string;
  hiTitle: string;
  hiBody: string;
}

export const MYTH_VS_FACT: MythFactItem[] = [
  {
    enTitle: 'Rahu Kaal is for fresh starts, not everyday life',
    enBody:
      'Myth: Nothing should be done during Rahu Kaal. Fact: Traditionally, only new ventures, contracts, or fresh journeys are paused during this 90-minute window. Ongoing work, cooking, study, and regular commutes continue normally.',
    hiTitle: 'राहु काल केवल नए कामों के लिए है, रोज़मर्रा के लिए नहीं',
    hiBody:
      'भ्रम: राहु काल में कोई काम नहीं करना चाहिए। सच: परंपरा के अनुसार इस लगभग डेढ़ घंटे में केवल नया काम, नई यात्रा या बड़ा सौदा टाला जाता है। पहले से चल रहे काम, पढ़ाई और घर के काम सामान्य रूप से किए जाते हैं।',
  },
  {
    enTitle: 'Why a Tithi does not change at midnight',
    enBody:
      'A Gregorian date flips at 12:00 AM, whereas a Tithi changes each time the Moon moves 12° ahead of the Sun. Because lunar speed varies, a Tithi lasts 19 to 26 hours—and Hindu calendars name the day by the Tithi active at sunrise (Udaya Tithi).',
    hiTitle: 'तिथि रात 12 बजे क्यों नहीं बदलती?',
    hiBody:
      'अंग्रेज़ी तारीख रात 12 बजे बदलती है, जबकि तिथि तब बदलती है जब चंद्रमा सूर्य से 12° आगे बढ़ता है। चंद्रमा की गति बदलने से एक तिथि 19 से 26 घंटे की हो सकती है। सूर्योदय पर जो तिथि होती है (उदया तिथि), वही दिन की प्रमुख तिथि मानी जाती है।',
  },
  {
    enTitle: 'Missing digits in a Lo Shu grid are not bad luck',
    enBody:
      'Myth: Missing digits in your Lo Shu grid mean misfortune or require expensive remedies. Fact: Nearly everyone misses 2 to 4 digits. They simply highlight qualities you grow through conscious everyday habits.',
    hiTitle: 'लो शू ग्रिड में किसी अंक का न होना "दोष" नहीं है',
    hiBody:
      'भ्रम: ग्रिड में अंक न होने पर महंगे उपाय या रत्न ज़रूरी हैं। सच: लगभग हर व्यक्ति के चार्ट में 2 से 4 अंक नहीं होते। यह केवल वे गुण हैं जिन्हें आप सरल आदतों और अभ्यास से निखार सकते हैं।',
  },
  {
    enTitle: 'Purnimant vs. Amant: why month names differ by region',
    enBody:
      'During Krishna Paksha (waning moon), North India follows the Purnimant calendar (month ends on Purnima), while Gujarat, Maharashtra, and South India follow Amant (month ends on Amavasya). Both agree on Shukla Paksha and on the exact Tithi.',
    hiTitle: 'पूर्णिमांत और अमांत: अलग राज्यों में महीने का नाम अलग क्यों?',
    hiBody:
      'कृष्ण पक्ष में उत्तर भारत में पूर्णिमांत (पूर्णिमा पर महीना समाप्त) और गुजरात, महाराष्ट्र व दक्षिण भारत में अमांत (अमावस्या पर समाप्त) परंपरा चलती है। शुक्ल पक्ष और तिथि दोनों में एक ही रहती है।',
  },
  {
    enTitle: 'What Lahiri (Chitrapaksha) Ayanamsa means',
    enBody:
      'Earth’s axis slowly precesses over 25,772 years. Western astrology uses seasonal longitudes, while Indian Panchang uses star-fixed (Sidereal) longitudes. Lahiri Ayanamsa (~24.2° today) is the standard offset adopted by India’s Calendar Reform Committee in 1955.',
    hiTitle: 'लाहिड़ी अयनांश क्या होता है?',
    hiBody:
      'पृथ्वी की धुरी धीरे-धीरे घूमती है। पश्चिमी ज्योतिष ऋतुओं पर आधारित है, जबकि भारतीय पंचांग स्थिर नक्षत्रों पर। दोनों के अंतर (लगभग 24.2°) को अयनांश कहते हैं। भारत की पंचांग सुधार समिति (1955) ने लाहिड़ी अयनांश को मानक माना है।',
  },
  {
    enTitle: 'Tuesdays and Saturdays are not universally unlucky',
    enBody:
      'Myth: Nothing good should happen on Tuesdays or Saturdays. Fact: Every weekday carries its own traditional character—Tuesday is linked with courage and Hanuman devotion, Saturday with patience, service, and steady craftsmanship.',
    hiTitle: 'मंगलवार या शनिवार हर काम के लिए अशुभ नहीं होते',
    hiBody:
      'भ्रम: मंगल या शनि को कोई शुभ काम नहीं होता। सच: हर वार की अपनी विशेषता है—मंगलवार साहस और हनुमान भक्ति का, तथा शनिवार धैर्य, सेवा और मेहनतकश कामों का दिन माना जाता है।',
  },
];

export interface NumberGuideEntry {
  enTitle: string;
  hiTitle: string;
  enPlanet: string;
  hiPlanet: string;
  enColor: string;
  hiColor: string;
  enDay: string;
  hiDay: string;
  enTraits: string;
  hiTraits: string;
  enDayLine: string;
  hiDayLine: string;
  enLoShu: string;
  hiLoShu: string;
  enHabit: string;
  hiHabit: string;
}

export const NUMBER_GUIDE: Record<number, NumberGuideEntry> = {
  1: {
    enTitle: 'Initiative & Clarity',
    hiTitle: 'नेतृत्व और स्पष्टता',
    enPlanet: 'Sun (Surya)',
    hiPlanet: 'सूर्य',
    enColor: 'Warm gold, saffron, ivory',
    hiColor: 'सुनहरा, केसरिया, क्रीम',
    enDay: 'Sunday',
    hiDay: 'रविवार',
    enTraits:
      'Independent, self-motivated, straightforward, enjoys taking responsibility and starting fresh paths.',
    hiTraits:
      'स्वतंत्र सोच, पहल करने की क्षमता, सीधी बात और ज़िम्मेदारी लेने का स्वभाव।',
    enDayLine: 'A good day to take the first step on a pending task and decide clearly.',
    hiDayLine: 'अटके हुए काम की पहली शुरुआत करने और साफ़ निर्णय लेने का अच्छा दिन।',
    enLoShu:
      'Represents career direction, communication, and self-confidence (Water · North).',
    hiLoShu: 'करियर की दिशा, संवाद और आत्मविश्वास का प्रतीक (जल तत्व · उत्तर)।',
    enHabit:
      'Write down one clear priority each morning and voice your thought calmly in family discussions.',
    hiHabit:
      'हर सुबह दिन का एक मुख्य काम लिखें और परिवार की चर्चा में अपनी बात शांत मन से रखें।',
  },
  2: {
    enTitle: 'Harmony & Empathy',
    hiTitle: 'सामंजस्य और संवेदनशीलता',
    enPlanet: 'Moon (Chandra)',
    hiPlanet: 'चंद्रमा',
    enColor: 'Pearl white, soft silver, sky blue',
    hiColor: 'मोती सफ़ेद, हल्का नीला',
    enDay: 'Monday',
    hiDay: 'सोमवार',
    enTraits:
      'Caring, diplomatic, observant, brings people together and notices quiet emotional needs.',
    hiTraits:
      'मिलनसार, संवेदनशील, रिश्तों को जोड़ने वाला और दूसरों की भावनाएं समझने वाला।',
    enDayLine:
      'Lean into patience and teamwork today; gentle listening solves more than rushing.',
    hiDayLine:
      'आज धैर्य और मिलजुलकर चलने का दिन है; ध्यान से सुनने से बात आसानी से बनेगी।',
    enLoShu:
      'Represents marriage, warmth, intuition, and family harmony (Earth · South-West).',
    hiLoShu: 'दांपत्य, अपनापन, अंतर्ज्ञान और पारिवारिक सद्भाव का प्रतीक (पृथ्वी तत्व · दक्षिण-पश्चिम)।',
    enHabit:
      'Check in with a family member without multitasking, and pause before reacting emotionally.',
    hiHabit:
      'परिवार के किसी सदस्य से बिना फोन देखे आराम से बात करें और प्रतिक्रिया देने से पहले थोड़ा रुकें।',
  },
  3: {
    enTitle: 'Expression & Learning',
    hiTitle: 'अभिव्यक्ति और ज्ञान',
    enPlanet: 'Jupiter (Guru)',
    hiPlanet: 'बृहस्पति (गुरु)',
    enColor: 'Turmeric yellow, warm ochre',
    hiColor: 'हल्दी पीला, गेरुआ',
    enDay: 'Thursday',
    hiDay: 'गुरुवार',
    enTraits:
      'Optimistic, creative, enjoys teaching, storytelling, family traditions, and practical wisdom.',
    hiTraits:
      'आशावादी, रचनात्मक, सीखने-सिखाने में रुचि और पारिवारिक मूल्यों से जुड़ाव।',
    enDayLine:
      'Share an idea, call an elder or friend, and keep the mood light today.',
    hiDayLine:
      'आज किसी बड़े या मित्र से बातचीत करें, कुछ नया सीखें और मन प्रसन्न रखें।',
    enLoShu:
      'Represents family roots, health vitality, and steady growth (Wood · East).',
    hiLoShu: 'पारिवारिक जड़ें, स्वास्थ्य और निरंतर प्रगति का प्रतीक (काष्ठ तत्व · पूर्व)।',
    enHabit:
      'Read a few pages daily, tend a small indoor plant, or keep a brief gratitude notebook.',
    hiHabit:
      'रोज़ कुछ पन्ने अच्छा साहित्य पढ़ें, घर में एक पौधे की देखभाल करें या अच्छी बातें लिखें।',
  },
  4: {
    enTitle: 'Structure & Persistence',
    hiTitle: 'अनुशासन और स्थिरता',
    enPlanet: 'Rahu (North Node)',
    hiPlanet: 'राहु',
    enColor: 'Earthy green, slate blue, taupe',
    hiColor: 'मिट्टी हरा, स्लेटी नीला',
    enDay: 'Saturday / Wednesday',
    hiDay: 'शनिवार / बुधवार',
    enTraits:
      'Practical, methodical, loyal, builds reliable systems and thinks beyond convention.',
    hiTraits: 'व्यावहारिक, व्यवस्थित, भरोसेमंद और ठोस नींव रखने वाला स्वभाव।',
    enDayLine:
      'Focus on bills, household organisation, or finishing details you have been putting off.',
    hiDayLine:
      'घर-परिवार के ज़रूरी कागज़ात, हिसाब-किताब या अधूरे काम निपटाने का बढ़िया दिन।',
    enLoShu:
      'Represents discipline, steady savings, and orderly living (Wood · South-East).',
    hiLoShu: 'अनुशासन, बचत और व्यवस्थित जीवनशैली का प्रतीक (काष्ठ तत्व · दक्षिण-पूर्व)।',
    enHabit:
      'Keep a simple weekly checklist and tidy your desk or kitchen corner before bedtime.',
    hiHabit:
      'सप्ताह की छोटी कार्य-सूची बनाएं और रोज़ सोने से पहले अपनी मेज़ या कमरा व्यवस्थित रखें।',
  },
  5: {
    enTitle: 'Adaptability & Balance',
    hiTitle: 'लचीलापन और संतुलन',
    enPlanet: 'Mercury (Budh)',
    hiPlanet: 'बुध',
    enColor: 'Leaf green, light grey, white',
    hiColor: 'हरा, हल्का स्लेटी',
    enDay: 'Wednesday',
    hiDay: 'बुधवार',
    enTraits:
      'Quick-minded, versatile, friendly, handles change gracefully and enjoys variety.',
    hiTraits: 'तेज़ समझ, मिलनसार, बदलाव को सहजता से अपनाने वाला और बहुमुखी।',
    enDayLine:
      'Stay flexible today—an unexpected conversation or change of plan may bring fresh energy.',
    hiDayLine:
      'आज लचीला रुख रखें—अचानक हुई बातचीत या छोटा बदलाव नई ताज़गी दे सकता है।',
    enLoShu:
      'Centre of the grid: emotional balance, willpower, and adaptability (Earth · Centre).',
    hiLoShu: 'ग्रिड का केंद्र: मानसिक संतुलन, इच्छाशक्ति और स्थिरता का प्रतीक (पृथ्वी तत्व · केंद्र)।',
    enHabit:
      'Take a 15-minute screen-free walk to reset focus whenever your day feels scattered.',
    hiHabit:
      'जब दिन अस्त-व्यस्त लगे, तो बिना मोबाइल के 15 मिनट टहलें और गहरी सांस लें।',
  },
  6: {
    enTitle: 'Care & Responsibility',
    hiTitle: 'सेवा और पारिवारिक दायित्व',
    enPlanet: 'Venus (Shukra)',
    hiPlanet: 'शुक्र',
    enColor: 'Ivory, soft rose, sky blue',
    hiColor: 'हल्का गुलाबी, सफ़ेद, आसमानी',
    enDay: 'Friday',
    hiDay: 'शुक्रवार',
    enTraits:
      'Warm host, aesthetic sense, deeply devoted to home, elders, and community harmony.',
    hiTraits: 'अतिथि-सत्कार, सौंदर्य बोध और घर-परिवार की देखभाल में समर्पित।',
    enDayLine:
      'Prioritise home comfort, a shared meal, or helping someone close to you.',
    hiDayLine:
      'परिवार के साथ भोजन, घर की साज-सँवार या किसी अपने की मदद के लिए उत्तम दिन।',
    enLoShu:
      'Represents mentors, helpful people, home warmth, and travel (Metal · North-West).',
    hiLoShu: 'शुभचिंतकों का सहयोग, घर का सुख और यात्रा का प्रतीक (धातु तत्व · उत्तर-पश्चिम)।',
    enHabit:
      'Express appreciation openly to family members and stay in touch with elders or mentors.',
    hiHabit:
      'घर के लोगों के प्रयासों की खुलकर सराहना करें और पुराने शुभचिंतकों से जुड़े रहें।',
  },
  7: {
    enTitle: 'Reflection & Depth',
    hiTitle: 'चिंतन और गहराई',
    enPlanet: 'Ketu (South Node)',
    hiPlanet: 'केतु',
    enColor: 'Soft cream, pale yellow, muted violet',
    hiColor: 'क्रीम, हल्का पीला',
    enDay: 'Monday / Thursday',
    hiDay: 'सोमवार / गुरुवार',
    enTraits:
      'Thoughtful, spiritual, analytical, values sincerity and quiet time to understand things deeply.',
    hiTraits:
      'गंभीर चिंतक, जिज्ञासु, सच्चाई पसंद और शांत रहकर विषय की गहराई समझने वाला।',
    enDayLine:
      'Give yourself quiet time today to read, pray, review finances, or think before committing.',
    hiDayLine:
      'आज थोड़ा शांत समय खुद को दें—पढ़ने, ध्यान लगाने या सोच-समझकर निर्णय लेने का दिन।',
    enLoShu:
      'Represents children, creativity, and learning through experience (Metal · West).',
    hiLoShu: 'संतान, सृजनशीलता और अनुभव से सीखने का प्रतीक (धातु तत्व · पश्चिम)।',
    enHabit:
      'Keep 10 quiet minutes daily for prayer, breathing, or reflecting on what you learned today.',
    hiHabit:
      'रोज़ 10 मिनट शांति से बैठें—प्रार्थना, ध्यान या दिन के अनुभवों पर विचार करने के लिए।',
  },
  8: {
    enTitle: 'Endurance & Fairness',
    hiTitle: 'धैर्य और कर्मठता',
    enPlanet: 'Saturn (Shani)',
    hiPlanet: 'शनि',
    enColor: 'Deep indigo, charcoal, muted plum',
    hiColor: 'गहरा नीला, स्लेटी',
    enDay: 'Saturday',
    hiDay: 'शनिवार',
    enTraits:
      'Hardworking, fair-minded, resilient, builds lasting results slowly and steadily.',
    hiTraits:
      'मेहनती, न्यायप्रिय, धैर्यवान और लंबे समय तक टिकने वाले परिणाम बनाने वाला।',
    enDayLine:
      'Steady effort pays off today—keep promises realistic and handle money thoughtfully.',
    hiDayLine:
      'आज लगातार मेहनत का फल मिलेगा—व्यवहारिक वादे करें और खर्च सोच-समझकर करें।',
    enLoShu:
      'Represents practical wisdom, financial prudence, and patience (Earth · North-East).',
    hiLoShu: 'व्यावहारिक विवेक, आर्थिक समझ और धैर्य का प्रतीक (पृथ्वी तत्व · उत्तर-पूर्व)।',
    enHabit:
      'Review monthly savings calmly and finish one long-term responsibility step by step.',
    hiHabit:
      'महीने के बजट की शांति से समीक्षा करें और बड़े काम को छोटे चरणों में पूरा करें।',
  },
  9: {
    enTitle: 'Compassion & Purpose',
    hiTitle: 'करुणा और व्यापक दृष्टिकोण',
    enPlanet: 'Mars (Mangal)',
    hiPlanet: 'मंगल',
    enColor: 'Terracotta, sindoor red, coral',
    hiColor: 'गेरुआ, सिंदूरी लाल, कोरल',
    enDay: 'Tuesday',
    hiDay: 'मंगलवार',
    enTraits:
      'Generous, courageous, community-minded, motivated by helping others and finishing big chapters.',
    hiTraits:
      'उदार, साहसी, समाज और परिवार के हित में सोचने वाला और काम पूरा करने वाला।',
    enDayLine:
      'Wrap up loose ends, forgive small irritations, and do one kind act without expecting credit.',
    hiDayLine:
      'पुराने अधूरे काम समेटें, छोटी नाराज़गियां छोड़ें और निस्वार्थ किसी की मदद करें।',
    enLoShu:
      'Represents reputation, energy, clarity of purpose, and generosity (Fire · South).',
    hiLoShu: 'सम्मान, ऊर्जा, स्पष्ट उद्देश्य और उदारता का प्रतीक (अग्नि तत्व · दक्षिण)।',
    enHabit:
      'Channel energy into regular exercise or community service, and acknowledge completed goals.',
    hiHabit:
      'नियमित व्यायाम या सेवा कार्य से ऊर्जा को सही दिशा दें और पूरे हुए लक्ष्यों की सराहना करें।',
  },
};
