import type { IndianCity } from './cities';
import {
  getEveningMoonrise,
  getLunarMonthInfo,
  getPanchangAtJD,
  getSunriseSunset,
  istToJD,
  type DailyPanchang,
} from './panchang';
import type { CalendarTradition, Language } from './storage';
import { HINDU_MONTHS, TITHI_NAMES, TRANSLATIONS } from './translations';

/**
 * Which day is a festival or fast observed on?
 *
 * The tithi at sunrise is not enough. Diwali needs Amavasya after sunset, Maha Shivaratri needs
 * Chaturdashi at midnight, Karwa Chauth needs Chaturthi at moonrise, and so on. For each festival
 * we find the exact start and end of its tithi, then the day on which the tithi covers the part of
 * the day that festival depends on.
 *
 * `both` = which day to use when the tithi covers that part on two days.
 * `none` = which day to use when it covers it on neither day.
 * Festivals are skipped in Adhik Maas; they belong to the regular month.
 */
type DayRule =
  | 'sunrise' // Udaya tithi
  | 'madhyahna' // middle fifth of the daytime
  | 'aparahna' // fourth fifth of the daytime
  | 'pradosh' // first fifth of the night
  | 'nishita' // the midnight muhurta
  | 'moonrise'
  | 'akshaya' // forenoon, next day only if the tithi lasts 3 muhurtas after sunrise
  | 'rakhi' // Purnima lasting 3 muhurtas after sunrise, otherwise the evening before
  | 'janmashtami' // midnight, moved a day when only the next night has Rohini nakshatra
  | 'dussehra' // afternoon, moved a day when only the next afternoon has Shravana nakshatra
  | 'ekadashi' // Udaya tithi, a day earlier when Dwadashi misses the next sunrise
  | 'holika'; // Purnima after sunset, moved a day when Bhadra covers the evening

interface RuleSpec {
  rule: DayRule;
  both: 'first' | 'second' | 'longer';
  none: 'start' | 'end';
}

interface AnnualFestival extends RuleSpec {
  month: number; // Purnimant index, 0 = Chaitra
  tithi: number; // 0..29, 0 = Shukla Pratipada, 29 = Amavasya
  dayAfter?: boolean;
  en: string;
  hi: string;
  enDesc: string;
  hiDesc: string;
}

const ANNUAL_FESTIVALS: AnnualFestival[] = [
  {
    month: 0,
    tithi: 0,
    rule: 'sunrise',
    both: 'first',
    none: 'start',
    en: 'Chaitra Navratri & Hindu New Year',
    hi: 'चैत्र नवरात्रि और हिंदू नववर्ष',
    enDesc: 'Marks the start of the new lunar year (Gudi Padwa / Ugadi / Nav Samvatsar) and nine days of Devi worship.',
    hiDesc: 'नए संवत्सर (गुड़ी पड़वा / उगादि) और माँ दुर्गा के नौ दिनों की आराधना की शुरुआत।',
  },
  {
    month: 0,
    tithi: 8,
    rule: 'madhyahna',
    both: 'second',
    none: 'end',
    en: 'Ram Navami',
    hi: 'राम नवमी',
    enDesc: 'Celebrates the birth of Shri Ram on Chaitra Shukla Navami.',
    hiDesc: 'चैत्र शुक्ल नवमी को प्रभु श्रीराम के जन्मोत्सव के रूप में मनाया जाता है।',
  },
  {
    month: 0,
    tithi: 14,
    rule: 'sunrise',
    both: 'second',
    none: 'start',
    en: 'Hanuman Jayanti & Chaitra Purnima',
    hi: 'हनुमान जयंती और चैत्र पूर्णिमा',
    enDesc: 'Observed in North India as the birth anniversary of Shri Hanuman alongside Chaitra Purnima.',
    hiDesc: 'चैत्र पूर्णिमा के दिन श्री हनुमान जी का जन्मोत्सव श्रद्धा से मनाया जाता है।',
  },
  {
    month: 1,
    tithi: 2,
    rule: 'akshaya',
    both: 'first',
    none: 'start',
    en: 'Akshaya Tritiya',
    hi: 'अक्षय तृतीया',
    enDesc: 'A day of charity, gratitude, and fresh beginnings on Vaishakha Shukla Tritiya.',
    hiDesc: 'वैशाख शुक्ल तृतीया — दान, कृतज्ञता और शुभ शुरुआत का पावन दिन।',
  },
  {
    month: 4,
    tithi: 14,
    rule: 'rakhi',
    both: 'first',
    none: 'start',
    en: 'Raksha Bandhan & Shravana Purnima',
    hi: 'रक्षा बंधन और श्रावण पूर्णिमा',
    enDesc: 'Celebrates the bond of care and protection between siblings.',
    hiDesc: 'भाई-बहन के स्नेह, विश्वास और रक्षा के बंधन का पावन पर्व।',
  },
  {
    month: 5,
    tithi: 22,
    rule: 'janmashtami',
    both: 'second',
    none: 'end',
    en: 'Krishna Janmashtami',
    hi: 'श्रीकृष्ण जन्माष्टमी',
    enDesc: 'Celebrates the birth of Shri Krishna (exact fasting date can differ by a day between Smarta and Vaishnava traditions).',
    hiDesc: 'श्रीकृष्ण का जन्मोत्सव (स्मार्त व वैष्णव परंपरा के अनुसार व्रत की तारीख में एक दिन का अंतर संभव है)।',
  },
  {
    month: 5,
    tithi: 3,
    rule: 'madhyahna',
    both: 'longer',
    none: 'start',
    en: 'Ganesh Chaturthi',
    hi: 'गणेश चतुर्थी',
    enDesc: 'Welcoming Shri Ganesha on Bhadrapada Shukla Chaturthi with prayers for wisdom and harmony.',
    hiDesc: 'भाद्रपद शुक्ल चतुर्थी को बुद्धि और शुभता के देवता श्री गणेश जी का स्वागत।',
  },
  {
    month: 6,
    tithi: 0,
    rule: 'sunrise',
    both: 'first',
    none: 'start',
    en: 'Sharad Navratri Begins',
    hi: 'शारदीय नवरात्रि आरंभ',
    enDesc: 'First day (Ghatasthapana) of the nine autumn nights dedicated to Maa Shakti.',
    hiDesc: 'माँ शक्ति की उपासना के नौ पावन दिनों और घटस्थापना का आरंभ।',
  },
  {
    month: 6,
    tithi: 9,
    rule: 'dussehra',
    both: 'first',
    none: 'end',
    en: 'Dussehra (Vijayadashami)',
    hi: 'दशहरा (विजयादशमी)',
    enDesc: 'Symbolises the triumph of dharma, patience, and goodwill.',
    hiDesc: 'धर्म, सत्य और सद्भाव की विजय का पावन पर्व।',
  },
  {
    month: 7,
    tithi: 18,
    rule: 'moonrise',
    both: 'first',
    none: 'end',
    en: 'Karwa Chauth',
    hi: 'करवा चौथ',
    enDesc: 'Observed with prayers for family wellbeing and moonrise arghya.',
    hiDesc: 'परिवार की मंगलकामना और चंद्रोदय पर अर्घ्य का व्रत।',
  },
  {
    month: 7,
    tithi: 27,
    rule: 'pradosh',
    both: 'second',
    none: 'end',
    en: 'Dhanteras',
    hi: 'धनतेरस',
    enDesc: 'Honours Lord Dhanvantari for good health and opens the Diwali week.',
    hiDesc: 'आरोग्य के देवता धन्वंतरि की पूजा और दीपावली उत्सव की शुरुआत।',
  },
  {
    month: 7,
    tithi: 29,
    rule: 'pradosh',
    both: 'second',
    none: 'end',
    en: 'Diwali (Deepavali)',
    hi: 'दीपावली',
    enDesc: 'Lighting lamps for warmth, clarity, and Lakshmi-Ganesh Puja (confirm Pradosh Kaal with your pandit).',
    hiDesc: 'दीपों, स्नेह और लक्ष्मी-गणेश पूजन का पर्व (प्रदोष काल का समय पंडित जी से पुष्टि करें)।',
  },
  {
    month: 7,
    tithi: 1,
    rule: 'aparahna',
    both: 'second',
    none: 'end',
    en: 'Bhai Dooj',
    hi: 'भाई दूज',
    enDesc: 'Celebrates sibling affection on Kartika Shukla Dwitiya.',
    hiDesc: 'कार्तिक शुक्ल द्वितीया को भाई-बहन के स्नेह का पर्व।',
  },
  {
    month: 7,
    tithi: 5,
    rule: 'sunrise',
    both: 'first',
    none: 'start',
    en: 'Chhath Puja (Sandhya Arghya)',
    hi: 'छठ पूजा (संध्या अर्घ्य)',
    enDesc: 'Gratitude offered to the setting and rising Sun on Kartika Shukla Shashthi.',
    hiDesc: 'कार्तिक शुक्ल षष्ठी को अस्ताचलगामी सूर्य देव को अर्घ्य और कृतज्ञता।',
  },
  {
    month: 7,
    tithi: 14,
    rule: 'sunrise',
    both: 'second',
    none: 'start',
    en: 'Kartik Purnima & Dev Deepawali',
    hi: 'कार्तिक पूर्णिमा और देव दीपावली',
    enDesc: 'Full moon of Kartika, celebrated with lamps, charity, and Guru Nanak Jayanti.',
    hiDesc: 'कार्तिक मास की पूर्णिमा — दीपदान, स्नान-दान और गुरु नानक जयंती का पावन दिन।',
  },
  {
    month: 11,
    tithi: 28,
    rule: 'nishita',
    both: 'second',
    none: 'start',
    en: 'Maha Shivaratri',
    hi: 'महाशिवरात्रि',
    enDesc: 'Night of stillness, devotion, and prayers to Lord Shiva.',
    hiDesc: 'भगवान शिव की आराधना, शांति और जागरण की पावन रात्रि।',
  },
  {
    month: 11,
    tithi: 14,
    rule: 'holika',
    both: 'first',
    none: 'start',
    en: 'Holika Dahan (Chhoti Holi)',
    hi: 'होलिका दहन (छोटी होली)',
    enDesc: 'The Holika fire is lit after sunset on Phalguna Purnima. Confirm the exact time after Bhadra with your pandit.',
    hiDesc: 'फाल्गुन पूर्णिमा को सूर्यास्त के बाद होलिका दहन। भद्रा के बाद का सही समय पंडित जी से पूछ लें।',
  },
  {
    month: 11,
    tithi: 14,
    rule: 'holika',
    both: 'first',
    none: 'start',
    dayAfter: true,
    en: 'Holi (Dhulandi)',
    hi: 'होली (धुलंडी)',
    enDesc: 'The day of colours, spring and goodwill, on the morning after Holika Dahan.',
    hiDesc: 'होलिका दहन के अगले दिन रंगों, वसंत और मिलन का उत्सव।',
  },
];

const MONTHLY_RULES: Record<'ekadashi' | 'pradosh' | 'purnima' | 'amavasya' | 'sankashti', RuleSpec> = {
  ekadashi: { rule: 'ekadashi', both: 'second', none: 'start' },
  pradosh: { rule: 'pradosh', both: 'longer', none: 'end' },
  purnima: { rule: 'sunrise', both: 'first', none: 'start' },
  amavasya: { rule: 'sunrise', both: 'second', none: 'start' },
  sankashti: { rule: 'moonrise', both: 'first', none: 'end' },
};

export interface FestivalInfo {
  en: string;
  hi: string;
  enDesc: string;
  hiDesc: string;
  major: boolean;
  tithiIdx: number;
  tithiStartJD: number;
  tithiEndJD: number;
}

interface TithiSpan {
  start: number;
  end: number;
}

interface DayTimes {
  sunrise: number;
  sunset: number;
  nextSunrise: number;
}

const TITHI_DEG_PER_DAY = 360 / 29.530588;
const MUHURTA = 48 / 1440;
const MIN_EVENING_OVERLAP = 24 / 1440; // one ghati

/** Calendar days as whole numbers, so that adding 1 is always the next day. */
function toSerial(y: number, m: number, d: number): number {
  return Math.round(Date.UTC(y, m - 1, d) / 86400000);
}

function fromSerial(serial: number) {
  const dt = new Date(serial * 86400000);
  return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() };
}

function jdToIstDate(jd: number): Date {
  return new Date((jd - 2440587.5) * 86400000 + 330 * 60000); // read with getUTC*
}

function jdToSerial(jd: number): number {
  return Math.floor(jdToIstDate(jd).getTime() / 86400000);
}

/** Moment near `nearJD` when the Moon is `deg` ahead of the Sun. */
function findElongation(deg: number, nearJD: number): number {
  let jd = nearJD;
  for (let i = 0; i < 12; i++) {
    const diff = ((getPanchangAtJD(jd).elong - deg + 540) % 360) - 180;
    jd -= diff / TITHI_DEG_PER_DAY;
    if (Math.abs(diff) < 0.0002) break;
  }
  return jd;
}

const DAY_CACHE = new Map<string, DayTimes>();

function getDayTimes(serial: number, city: IndianCity): DayTimes {
  const key = `${serial}-${city.id}`;
  const cached = DAY_CACHE.get(key);
  if (cached) return cached;
  const a = fromSerial(serial);
  const b = fromSerial(serial + 1);
  const today = getSunriseSunset(a.y, a.m, a.d, city.lat, city.lon);
  const next = getSunriseSunset(b.y, b.m, b.d, city.lat, city.lon);
  const times = {
    sunrise: istToJD(a.y, a.m, a.d, today.sunriseMin),
    sunset: istToJD(a.y, a.m, a.d, today.sunsetMin),
    nextSunrise: istToJD(b.y, b.m, b.d, next.sunriseMin),
  };
  DAY_CACHE.set(key, times);
  return times;
}

/** Days for which the tithi covers the part of the day that the rule needs (0 = not covered). */
function coverage(rule: DayRule, serial: number, span: TithiSpan, city: IndianCity): number {
  const t = getDayTimes(serial, city);
  const day = t.sunset - t.sunrise;
  const night = t.nextSunrise - t.sunset;
  const at = (jd: number) => (span.start <= jd && jd < span.end ? 1 : 0);
  const over = (from: number, to: number) =>
    Math.max(0, Math.min(to, span.end) - Math.max(from, span.start));

  switch (rule) {
    case 'madhyahna':
      return over(t.sunrise + (day * 2) / 5, t.sunrise + (day * 3) / 5);
    case 'aparahna':
      return over(t.sunrise + (day * 3) / 5, t.sunrise + (day * 4) / 5);
    case 'pradosh': {
      const o = over(t.sunset, t.sunset + night / 5);
      return o >= MIN_EVENING_OVERLAP ? o : 0;
    }
    case 'nishita':
      return over(t.sunset + (night * 7) / 15, t.sunset + (night * 8) / 15);
    case 'moonrise': {
      const { y, m, d } = fromSerial(serial);
      const rise = getEveningMoonrise(y, m, d, city.lat, city.lon);
      return rise === null ? 0 : at(istToJD(y, m, d, rise));
    }
    default:
      return at(t.sunrise);
  }
}

function pickDay(spec: RuleSpec, span: TithiSpan, tithi: number, city: IndianCity): number {
  const first = jdToSerial(span.start);
  const last = jdToSerial(span.end);

  if (spec.rule === 'akshaya' || spec.rule === 'rakhi') {
    // The last sunrise inside the tithi counts only if at least 3 muhurtas remain after it.
    for (let s = last; s >= first; s--) {
      const { sunrise } = getDayTimes(s, city);
      if (span.start <= sunrise && span.end - sunrise >= 3 * MUHURTA) return s;
    }
    return first;
  }

  if (spec.rule === 'ekadashi') {
    // Smarta practice: Dwadashi must still be there next morning to break the fast.
    const day = pickDay({ ...spec, rule: 'sunrise' }, span, tithi, city);
    const dwadashiEnd = findElongation((tithi + 2) * 12, span.end + 1);
    return dwadashiEnd < getDayTimes(day + 1, city).sunrise && first < day ? day - 1 : day;
  }

  if (spec.rule === 'janmashtami' || spec.rule === 'dussehra') {
    // The tithi picks the day, but the traditional nakshatra decides when it favours the next one.
    const isJanmashtami = spec.rule === 'janmashtami';
    const nakshatra = isJanmashtami ? 3 : 21; // Rohini, Shravana
    const day = pickDay(
      { ...spec, rule: isJanmashtami ? 'nishita' : 'aparahna' },
      span,
      tithi,
      city
    );
    const hasNakshatra = (serial: number) => {
      const t = getDayTimes(serial, city);
      const moment = isJanmashtami
        ? (t.sunset + t.nextSunrise) / 2
        : t.sunrise + (t.sunset - t.sunrise) * 0.7;
      return getPanchangAtJD(moment).nakshatraNum === nakshatra;
    };
    const tithiNextMorning = coverage('sunrise', day + 1, span, city) > 0;
    return tithiNextMorning && !hasNakshatra(day) && hasNakshatra(day + 1) ? day + 1 : day;
  }

  if (spec.rule === 'holika') {
    const day = pickDay({ rule: 'pradosh', both: 'second', none: 'start' }, span, tithi, city);
    const t = getDayTimes(day, city);
    const midnight = t.sunset + (t.nextSunrise - t.sunset) / 2;
    const bhadraEnd = findElongation(tithi * 12 + 6, (span.start + span.end) / 2);
    const next = getDayTimes(day + 1, city);
    const lastsNextDay = span.end - next.sunrise >= ((next.sunset - next.sunrise) * 3.5) / 4;
    return bhadraEnd > midnight && lastsNextDay ? day + 1 : day;
  }

  let best: number | null = null;
  let bestCover = 0;
  for (let s = first - 1; s <= last; s++) {
    const c = coverage(spec.rule, s, span, city);
    if (c <= 0) continue;
    if (best === null || spec.both === 'second' || (spec.both === 'longer' && c >= bestCover)) {
      best = s;
      bestCover = c;
    }
  }
  if (best !== null) return best;
  return spec.none === 'start' ? first : last;
}

function monthLabel(
  info: ReturnType<typeof getLunarMonthInfo>,
  tradition: CalendarTradition,
  li: 0 | 1
): string {
  const idx = tradition === 'amant' ? info.amantMonthIdx : info.purnimantMonthIdx;
  const prefix = info.isAdhikMaas ? (li === 1 ? 'अधिक ' : 'Adhik ') : '';
  return prefix + HINDU_MONTHS[idx][li];
}

function monthlyObservance(
  tithi: number,
  info: ReturnType<typeof getLunarMonthInfo>,
  tradition: CalendarTradition
): (RuleSpec & Pick<FestivalInfo, 'en' | 'hi' | 'enDesc' | 'hiDesc'>) | null {
  const kr = tithi >= 15;
  if (tithi % 15 === 10) {
    return {
      ...MONTHLY_RULES.ekadashi,
      en: kr ? 'Krishna Paksha Ekadashi' : 'Shukla Paksha Ekadashi',
      hi: kr ? 'कृष्ण पक्ष एकादशी व्रत' : 'शुक्ल पक्ष एकादशी व्रत',
      enDesc:
        'Observed twice a month with light sattvic meals or fasting and reflection. Confirm Smarta vs. Vaishnava date if observing strictly.',
      hiDesc:
        'महीने में दो बार आने वाला पावन व्रत — सात्विक भोजन, संयम और प्रभु स्मरण का दिन। कड़े व्रत हेतु स्मार्त/वैष्णव तिथि जांच लें।',
    };
  }
  if (tithi % 15 === 12) {
    return {
      ...MONTHLY_RULES.pradosh,
      en: 'Pradosh Vrat',
      hi: 'प्रदोष व्रत',
      enDesc:
        'Trayodashi evening twilight (Pradosh Kaal) is dedicated to peaceful prayers to Lord Shiva.',
      hiDesc:
        'त्रयोदशी की संध्या (प्रदोष काल) भगवान शिव के स्मरण और शांति की प्रार्थना के लिए मानी जाती है।',
    };
  }
  if (tithi === 14) {
    return {
      ...MONTHLY_RULES.purnima,
      en: `${monthLabel(info, tradition, 0)} Purnima`,
      hi: `${monthLabel(info, tradition, 1)} पूर्णिमा`,
      enDesc:
        'Full Moon day — traditionally a calm time for Satyanarayan Katha, gratitude, and charity.',
      hiDesc:
        'पूर्णिमा तिथि — सत्यनारायण कथा, दान और परिवार के साथ शांतिपूर्ण प्रार्थना का दिन।',
    };
  }
  if (tithi === 29) {
    return {
      ...MONTHLY_RULES.amavasya,
      en: `${monthLabel(info, tradition, 0)} Amavasya`,
      hi: `${monthLabel(info, tradition, 1)} अमावस्या`,
      enDesc:
        'New Moon day — traditionally dedicated to remembering ancestors (Pitru Tarpan) and quiet charity.',
      hiDesc:
        'अमावस्या तिथि — पूर्वजों के स्मरण, कृतज्ञता और दान-पुण्य के लिए विशेष मानी जाती है।',
    };
  }
  if (tithi === 18) {
    return {
      ...MONTHLY_RULES.sankashti,
      en: 'Sankashti Chaturthi',
      hi: 'संकष्टी चतुर्थी',
      enDesc:
        'Krishna Paksha Chaturthi — devoted to Shri Ganesha, traditionally concluded after moonrise.',
      hiDesc:
        'कृष्ण पक्ष की चतुर्थी — श्री गणेश जी की आराधना और चंद्रोदय के बाद व्रत पारण का दिन।',
    };
  }
  return null;
}

/** Every festival and fast observed on one day, major festivals first. */
export function getObservances(
  y: number,
  m: number,
  d: number,
  city: IndianCity,
  tradition: CalendarTradition
): FestivalInfo[] {
  const today = toSerial(y, m, d);
  const { sunrise } = getDayTimes(today, city);
  const sunriseElong = getPanchangAtJD(sunrise).elong;
  const sunriseTithi = Math.floor(sunriseElong / 12);

  const major: FestivalInfo[] = [];
  const minor: FestivalInfo[] = [];

  // Tithis that can still be observed today: from two before the sunrise tithi to two after it.
  for (let step = -2; step <= 2; step++) {
    const tithi = (sunriseTithi + step + 30) % 30;
    const annualForTithi = ANNUAL_FESTIVALS.filter((f) => f.tithi === tithi);
    const isMonthly = [10, 12, 14, 18, 25, 27, 29].includes(tithi);
    if (!isMonthly && annualForTithi.length === 0) continue;

    const degFromSunrise = (sunriseTithi + step) * 12 - sunriseElong;
    const startGuess = sunrise + degFromSunrise / TITHI_DEG_PER_DAY;
    const span: TithiSpan = {
      start: findElongation(tithi * 12, startGuess),
      end: findElongation(((tithi + 1) % 30) * 12, startGuess + 0.98),
    };
    const mid = (span.start + span.end) / 2;
    const midDate = fromSerial(jdToSerial(mid));
    const info = getLunarMonthInfo(mid, tithi, midDate.y, midDate.m);
    const tithiFacts = { tithiIdx: tithi, tithiStartJD: span.start, tithiEndJD: span.end };

    let coveredByAnnual = false;
    if (!info.isAdhikMaas) {
      for (const f of annualForTithi) {
        if (f.month !== info.purnimantMonthIdx) continue;
        const day = pickDay(f, span, tithi, city) + (f.dayAfter ? 1 : 0);
        if (day !== today) continue;
        major.push({
          en: f.en,
          hi: f.hi,
          enDesc: f.enDesc,
          hiDesc: f.hiDesc,
          major: true,
          ...tithiFacts,
        });
        if (tithi === 14 && f.rule !== 'holika') coveredByAnnual = true;
      }
    }

    const monthly = monthlyObservance(tithi, info, tradition);
    if (monthly && !coveredByAnnual && pickDay(monthly, span, tithi, city) === today) {
      minor.push({
        en: monthly.en,
        hi: monthly.hi,
        enDesc: monthly.enDesc,
        hiDesc: monthly.hiDesc,
        major: false,
        ...tithiFacts,
      });
    }
  }
  return [...major, ...minor];
}

export function getObservancesFor(p: DailyPanchang, tradition: CalendarTradition): FestivalInfo[] {
  return getObservances(p.y, p.m, p.d, p.city, tradition);
}

/** "Amavasya: 8 Nov, 11:27 AM – 9 Nov, 12:31 PM" */
export function formatTithiSpan(f: FestivalInfo, lang: Language): string {
  const li = lang === 'hi' ? 1 : 0;
  const nameIdx = f.tithiIdx === 14 ? 14 : f.tithiIdx === 29 ? 15 : f.tithiIdx % 15;
  const stamp = (jd: number) => {
    const dt = new Date(Math.round(jdToIstDate(jd).getTime() / 60000) * 60000);
    const monthFull = TRANSLATIONS[lang].monthsGreg[dt.getUTCMonth()];
    const month = lang === 'hi' ? monthFull : monthFull.slice(0, 3);
    const h = dt.getUTCHours();
    const mm = String(dt.getUTCMinutes()).padStart(2, '0');
    return `${dt.getUTCDate()} ${month}, ${h % 12 || 12}:${mm} ${h < 12 ? 'AM' : 'PM'}`;
  };
  return `${TITHI_NAMES[nameIdx][li]}: ${stamp(f.tithiStartJD)} – ${stamp(f.tithiEndJD)}`;
}

export interface UpcomingFestivalResult {
  offset: number;
  date: Date;
  fest: FestivalInfo;
}

/** The nearest fast or festival, and the nearest major festival when that is a later one. */
export function findUpcomingObservances(
  startY: number,
  startM: number,
  startD: number,
  city: IndianCity,
  tradition: CalendarTradition
): { next: UpcomingFestivalResult | null; nextMajor: UpcomingFestivalResult | null } {
  let next: UpcomingFestivalResult | null = null;
  for (let offset = 1; offset <= 150; offset++) {
    const date = new Date(startY, startM - 1, startD + offset);
    const list = getObservances(
      date.getFullYear(),
      date.getMonth() + 1,
      date.getDate(),
      city,
      tradition
    );
    if (!list.length) continue;
    const found = { offset, date, fest: list[0] };
    if (!next) next = found;
    if (list[0].major) return { next, nextMajor: next === found ? null : found };
  }
  return { next, nextMajor: null };
}
