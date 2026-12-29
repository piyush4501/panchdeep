import type { Language } from './storage';

export interface TimeGreeting {
  sanskrit: string;
  en: string;
  hi: string;
  enSub: string;
  hiSub: string;
  period: 'morning' | 'afternoon' | 'evening' | 'night';
}

export function getTimeOfDayGreeting(now: Date = new Date()): TimeGreeting {
  const hr = now.getHours();
  if (hr >= 4 && hr < 12) {
    return {
      sanskrit: 'सुप्रभातम्',
      en: 'Suprabhat',
      hi: 'सुप्रभात',
      enSub: 'May your morning begin with calm clarity',
      hiSub: 'आपकी प्रातःकाल शुभ, शांत और मंगलमय हो',
      period: 'morning',
    };
  }
  if (hr >= 12 && hr < 17) {
    return {
      sanskrit: 'शुभ मध्याह्नम्',
      en: 'Shubh Madhyahna',
      hi: 'शुभ मध्याह्न',
      enSub: 'Steady grace through the middle of the day',
      hiSub: 'आपका दोपहर का समय सुखद और सार्थक रहे',
      period: 'afternoon',
    };
  }
  if (hr >= 17 && hr < 21) {
    return {
      sanskrit: 'शुभ संध्या',
      en: 'Shubh Sandhya',
      hi: 'शुभ संध्या',
      enSub: 'Warmth and peace for the evening aarti hour',
      hiSub: 'संध्या वंदन और दीप प्रज्वलन की पावन बेला मंगलमय हो',
      period: 'evening',
    };
  }
  return {
    sanskrit: 'शुभ रात्रिः',
    en: 'Shubh Ratri',
    hi: 'शुभ रात्रि',
    enSub: 'Rest peacefully under a quiet sky',
    hiSub: 'शांतिपूर्ण विश्राम और मंगलमय रात्रि की शुभकामनाएं',
    period: 'night',
  };
}

export interface DarshanEntry {
  weekday: number; // 0=Sun..6=Sat
  deityEn: string;
  deityHi: string;
  symbol: 'sun' | 'shankh' | 'diya' | 'lotus' | 'kalash' | 'om';
  lineEn: string;
  lineHi: string;
  mantraDeva: string;
  mantraTranslit: string;
  meaningEn: string;
  meaningHi: string;
}

export const DAILY_DARSHAN: Record<number, DarshanEntry> = {
  0: {
    weekday: 0,
    deityEn: 'Surya Dev',
    deityHi: 'सूर्य देव',
    symbol: 'sun',
    lineEn:
      'Sunday honours Surya, the visible witness of vitality, clarity, and daily discipline. Offering morning arghya is a quiet gesture of gratitude for light and health.',
    lineHi:
      'रविवार सूर्य देव को समर्पित है—जो तेज, आरोग्य और नियमित जीवन के साक्षात प्रतीक हैं। प्रातःकाल सूर्य को अर्घ्य देना प्रकाश और स्वास्थ्य के प्रति कृतज्ञता का भाव है।',
    mantraDeva: 'ॐ घृणिः सूर्याय नमः',
    mantraTranslit: 'Om Ghrinih Suryaya Namah',
    meaningEn: 'Salutations to the radiant Sun who nurtures all life with light.',
    meaningHi: 'संपूर्ण सृष्टि को प्रकाश और जीवन देने वाले सूर्य देव को नमन।',
  },
  1: {
    weekday: 1,
    deityEn: 'Bhagwan Shiva',
    deityHi: 'भगवान शिव',
    symbol: 'om',
    lineEn:
      'Monday is dedicated to Mahadev—symbol of stillness, simplicity, and quiet inner strength amidst life’s changing seasons.',
    lineHi:
      'सोमवार भगवान शिव को समर्पित है—जो सरलता, शांति और हर परिस्थिति में स्थिर मन के प्रतीक हैं।',
    mantraDeva: 'ॐ नमः शिवाय',
    mantraTranslit: 'Om Namah Shivaya',
    meaningEn: 'I bow to the auspicious, peaceful presence within all beings.',
    meaningHi: 'मंगलकारी, शांत और करुणामय शिव तत्व को मेरा विनम्र नमन।',
  },
  2: {
    weekday: 2,
    deityEn: 'Shri Hanuman',
    deityHi: 'श्री हनुमान जी',
    symbol: 'diya',
    lineEn:
      'Tuesday remembers Shri Hanuman—devotion paired with courage, humility, and selfless service to family and community.',
    lineHi:
      'मंगलवार श्री हनुमान जी के स्मरण का दिन है—जो निर्भयता, विनम्रता और निस्वार्थ सेवा के आदर्श हैं।',
    mantraDeva: 'ॐ श्री हनुमते नमः',
    mantraTranslit: 'Om Shri Hanumate Namah',
    meaningEn: 'Salutations to Shri Hanuman, embodiment of fearless devotion and grace.',
    meaningHi: 'अतुलित बल, भक्ति और विनम्रता के प्रतीक श्री हनुमान जी को नमन।',
  },
  3: {
    weekday: 3,
    deityEn: 'Shri Ganesha',
    deityHi: 'श्री गणेश जी',
    symbol: 'kalash',
    lineEn:
      'Wednesday honours Vighnaharta Ganesha—invoked before every new chapter for wisdom, patience, and harmonious beginnings.',
    lineHi:
      'बुधवार विघ्नहर्ता श्री गणेश जी को समर्पित है—हर शुभ कार्य के आरंभ में विवेक, धैर्य और मंगल की कामना के साथ उनका स्मरण किया जाता है।',
    mantraDeva: 'ॐ गं गणपतये नमः',
    mantraTranslit: 'Om Gam Ganapataye Namah',
    meaningEn: 'Salutations to Lord Ganesha, guide of wisdom and gentle beginnings.',
    meaningHi: 'बुद्धि, विवेक और शुभ आरंभ के अधिष्ठाता श्री गणेश जी को नमन।',
  },
  4: {
    weekday: 4,
    deityEn: 'Shri Vishnu & Guru Brihaspati',
    deityHi: 'श्री विष्णु एवं गुरु बृहस्पति',
    symbol: 'shankh',
    lineEn:
      'Thursday celebrates preservation, gratitude for teachers and elders, and learning that brings peace to the household.',
    lineHi:
      'गुरुवार श्री हरि विष्णु और गुरु बृहस्पति का दिन है—बड़ों के आशीर्वाद, सद्ज्ञान और घर की सुख-समृद्धि के स्मरण का पावन वार।',
    mantraDeva: 'ॐ नमो भगवते वासुदेवाय',
    mantraTranslit: 'Om Namo Bhagavate Vasudevaya',
    meaningEn: 'I bow to the all-pervading Divine who sustains every living heart.',
    meaningHi: 'समस्त प्राणियों में वास करने वाले पालनहार श्री वासुदेव को नमन।',
  },
  5: {
    weekday: 5,
    deityEn: 'Maa Lakshmi & Devi',
    deityHi: 'माँ लक्ष्मी एवं देवी स्वरूप',
    symbol: 'lotus',
    lineEn:
      'Friday honours Devi and Maa Lakshmi—not just material abundance, but cleanliness, kindness, warmth, and contentment at home.',
    lineHi:
      'शुक्रवार माँ लक्ष्मी और देवी उपासना का दिन है—जो केवल समृद्धि ही नहीं, बल्कि घर में स्वच्छता, स्नेह, संतोष और सौहार्द की प्रतीक हैं।',
    mantraDeva: 'ॐ श्रीं महालक्ष्म्यै नमः',
    mantraTranslit: 'Om Shreem Mahalakshmyai Namah',
    meaningEn: 'Salutations to Maa Mahalakshmi, source of grace, harmony, and wellbeing.',
    meaningHi: 'कृपा, सौभाग्य और पारिवारिक समृद्धि की दात्री माँ महालक्ष्मी को नमन।',
  },
  6: {
    weekday: 6,
    deityEn: 'Shani Dev (Dharma & Patience)',
    deityHi: 'शनि देव (न्याय और धैर्य)',
    symbol: 'diya',
    lineEn:
      'Saturday honours Shani Dev—traditionally revered not with fear, but with respect for honest work, fairness, humility, and helping those in need.',
    lineHi:
      'शनिवार शनि देव का दिन है—भय से नहीं, बल्कि ईमानदार परिश्रम, न्याय, धैर्य और ज़रूरतमंदों की सेवा के संकल्प के साथ उनका स्मरण किया जाता है।',
    mantraDeva: 'ॐ शं शनैश्चराय नमः',
    mantraTranslit: 'Om Sham Shanishcharaya Namah',
    meaningEn: 'Salutations to Shani Dev, teacher of patience, fairness, and steady effort.',
    meaningHi: 'धैर्य, न्याय और कर्मठता की प्रेरणा देने वाले शनि देव को नमन।',
  },
};

export interface SubhashitEntry {
  sanskrit: string;
  translit: string;
  en: string;
  hi: string;
  sourceEn: string;
  sourceHi: string;
}

/**
 * Verified public-domain classical Sanskrit verses (Subhashitas & Upanishadic prayers).
 */
export const DAILY_SUBHASHITS: SubhashitEntry[] = [
  {
    sanskrit: 'विद्या ददाति विनयं विनयाद्याति पात्रताम्।\nपात्रत्वाद्धनमाप्नोति धनाद्धर्मं ततः सुखम्॥',
    translit:
      'Vidyā dadāti vinayaṁ vinayād yāti pātratām;\nPātratvād dhanam āpnoti dhanād dharmaṁ tataḥ sukham.',
    en: 'True learning brings humility; humility builds worthiness; worthiness brings livelihood, which supports right living and lasting peace.',
    hi: 'सच्ची विद्या विनम्रता देती है, विनम्रता से योग्यता आती है; योग्यता से धन, धन से धर्म और धर्म से सच्चा सुख प्राप्त होता है।',
    sourceEn: 'Hitopadesha (Prastavika, v. 6)',
    sourceHi: 'हितोपदेश (प्रस्ताविका, श्लोक 6)',
  },
  {
    sanskrit: 'असतो मा सद्गमय।\nतमसो मा ज्योतिर्गमय।\nमृत्योर्मा अमृतं गमय॥',
    translit: 'Asato mā sadgamaya;\nTamaso mā jyotirgamaya;\nMṛtyor mā amṛtaṁ gamaya.',
    en: 'Lead us from the unreal to truth; lead us from darkness to light; lead us from fear of mortality to timeless peace.',
    hi: 'हमें असत्य से सत्य की ओर, अंधकार से प्रकाश की ओर, और मृत्यु के भय से अमरत्व व शांति की ओर ले चलो।',
    sourceEn: 'Brihadaranyaka Upanishad (1.3.28)',
    sourceHi: 'बृहदारण्यक उपनिषद (1.3.28)',
  },
  {
    sanskrit: 'अयं निजः परो वेति गणना लघुचेतसाम्।\nउदारचरितानां तु वसुधैव कुटुम्बकम्॥',
    translit:
      'Ayaṁ nijaḥ paro veti gaṇanā laghucetasām;\nUdāracaritānāṁ tu vasudhaiva kuṭumbakam.',
    en: '“This one is mine, that one is a stranger” is the reckoning of narrow minds; for generous hearts, the whole world is one family.',
    hi: '“यह अपना है और वह पराया है”—ऐसी गिनती छोटे मन के लोग करते हैं; उदार हृदय वालों के लिए तो पूरी पृथ्वी ही एक परिवार है।',
    sourceEn: 'Maha Upanishad (6.71) & Hitopadesha',
    sourceHi: 'महा उपनिषद (6.71) एवं हितोपदेश',
  },
  {
    sanskrit: 'सत्यं वद। धर्मं चर।\nस्वाध्यायान्मा प्रमदः॥',
    translit: 'Satyaṁ vada. Dharmaṁ cara.\nSvādhyāyān mā pramadaḥ.',
    en: 'Speak truthfully. Walk in harmony with your duty. Never neglect daily learning and quiet self-reflection.',
    hi: 'सत्य बोलो। धर्म (कर्तव्य) के मार्ग पर चलो। और स्वाध्याय यानी नित्य सीखने व आत्मचिंतन में कभी आलस्य मत करो।',
    sourceEn: 'Taittiriya Upanishad (Shikshavalli 1.11)',
    sourceHi: 'तैत्तिरीय उपनिषद (शिक्षावल्ली 1.11)',
  },
  {
    sanskrit: 'उद्यमेन हि सिध्यन्ति कार्याणि न मनोरथैः।\nन हि सुप्तस्य सिंहस्य प्रविशन्ति मुखे मृगाः॥',
    translit:
      'Udyamena hi sidhyanti kāryāṇi na manorathaiḥ;\nNa hi suptasya siṁhasya praviśanti mukhe mṛgāḥ.',
    en: 'Goals are fulfilled by steady effort, not by wishing alone—even for a lion, deer do not walk into its mouth while it sleeps.',
    hi: 'कार्य केवल मन की इच्छाओं से नहीं, बल्कि निरंतर परिश्रम से पूरे होते हैं—सोए हुए सिंह के मुख में भी हिरण अपने आप प्रवेश नहीं करते।',
    sourceEn: 'Hitopadesha & Panchatantra (Public Domain)',
    sourceHi: 'हितोपदेश एवं पंचतंत्र',
  },
  {
    sanskrit: 'सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः।\nसर्वे भद्राणि पश्यन्तु मा कश्चिद्दुःखभाग्भवेत्॥',
    translit:
      'Sarve bhavantu sukhinaḥ, sarve santu nirāmayāḥ;\nSarve bhadrāṇi paśyantu, mā kaścid duḥkhabhāgbhavet.',
    en: 'May all be happy, may all be free from illness, may all witness goodness, and may no one suffer sorrow.',
    hi: 'सभी सुखी हों, सभी निरोगी रहें, सभी के जीवन में मंगल हो और किसी को भी दुःख का सामना न करना पड़े।',
    sourceEn: 'Traditional Shanti Mantra (Public Domain)',
    sourceHi: 'पारंपरिक शांति मंत्र',
  },
  {
    sanskrit: 'शुभं करोति कल्याणमारोग्यं धनसंपदः।\nशत्रुबुद्धिविनाशाय दीपज्योतिर्नमोऽस्तुते॥',
    translit:
      'Śubhaṁ karoti kalyāṇam ārogyaṁ dhanasampadaḥ;\nŚatrubuddhi-vināśāya dīpajyotir namo’stute.',
    en: 'Salutations to the gentle lamp flame that brings auspiciousness, wellbeing, health, and dissolves ill-will in the mind.',
    hi: 'शुभता, कल्याण, आरोग्य और समृद्धि देने वाली तथा मन के नकारात्मक भावों को दूर करने वाली दीपज्योति को नमन।',
    sourceEn: 'Traditional Deepa Darshan Shloka (Public Domain)',
    sourceHi: 'पारंपरिक दीप दर्शन श्लोक',
  },
];

export const MYTH_SOURCES: { en: string; hi: string }[] = [
  {
    en: 'Source: Traditional Muhurta Chintamani & everyday Grihya practice',
    hi: 'स्रोत: पारंपरिक मुहूर्त चिंतामणि एवं गृह्य व्यवहार',
  },
  {
    en: 'Source: Surya Siddhanta & Modern Drik Ganita astronomy',
    hi: 'स्रोत: सूर्य सिद्धांत एवं आधुनिक दृक गणित',
  },
  {
    en: 'Source: Modern Indian Numerology & reflective habit practice',
    hi: 'स्रोत: आधुनिक अंक ज्योतिष एवं व्यावहारिक जीवनशैली',
  },
  {
    en: 'Source: Report of the Calendar Reform Committee, Govt. of India (1955)',
    hi: 'स्रोत: भारत सरकार पंचांग सुधार समिति प्रतिवेदन (1955)',
  },
  {
    en: 'Source: Positional Astronomy Centre (Kolkata) / Lahiri Ayanamsa Standard',
    hi: 'स्रोत: पोजीशनल एस्ट्रोनॉमी सेंटर (कोलकाता) / लाहिड़ी अयनांश मानक',
  },
  {
    en: 'Source: Traditional Vara-Katha & regional temple observances',
    hi: 'स्रोत: पारंपरिक वार-कथा एवं क्षेत्रीय मंदिर परंपराएं',
  },
];

export function getGreetingCopy(lang: Language, now: Date = new Date()) {
  const g = getTimeOfDayGreeting(now);
  return {
    sanskrit: g.sanskrit,
    headline: lang === 'hi' ? g.hi : g.en,
    sub: lang === 'hi' ? g.hiSub : g.enSub,
    period: g.period,
  };
}
