import type { IndianCity } from './cities';
import type { CalendarTradition, Language } from './storage';
import { HINDU_MONTHS, NAKSHATRA_NAMES, TITHI_NAMES, TRANSLATIONS } from './translations';

/**
 * Client-side Drik Ganita Astronomical Panchang Engine:
 * - Sun true/apparent longitude & Equation of Time: Jean Meeus (Astronomical Algorithms, Ch. 25)
 * - Moon true tropical longitude: Jean Meeus (Ch. 47, top 24 periodic longitude terms)
 * - Sunrise / Sunset: NOAA Solar Equations with standard -0.833° refraction in IST (+05:30)
 * - Ayanamsa: Lahiri (Chitrapaksha) standard J2000.0 = 23°51'25.53" + 50.290966"/yr
 */

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;
const IST_OFFSET_MIN = 330;

function norm360(deg: number): number {
  const r = deg % 360;
  return r < 0 ? r + 360 : r;
}

function sind(d: number): number {
  return Math.sin(d * DEG2RAD);
}

function cosd(d: number): number {
  return Math.cos(d * DEG2RAD);
}

function dateToJD(year: number, month: number, dayFloat: number): number {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + dayFloat + B - 1524.5;
}

export function istToJD(y: number, m: number, d: number, istMinutes: number): number {
  const utcHours = (istMinutes - IST_OFFSET_MIN) / 60;
  return dateToJD(y, m, d + utcHours / 24);
}

export function getLahiriAyanamsa(jd: number): number {
  const yearsSinceJ2000 = (jd - 2451545.0) / 365.25;
  return 23.85709233 + (50.290966 / 3600) * yearsSinceJ2000;
}

function getSunPosition(jd: number) {
  const T = (jd - 2451545.0) / 36525.0;
  const L0 = norm360(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
  const M = norm360(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
  const e = 0.016708634 - 0.000042037 * T - 0.0000001267 * T * T;
  const C =
    (1.914602 - 0.004817 * T - 0.000014 * T * T) * sind(M) +
    (0.019993 - 0.000101 * T) * sind(2 * M) +
    0.000289 * sind(3 * M);
  const trueLon = norm360(L0 + C);
  const omega = 125.04 - 1934.136 * T;
  const apparentLon = norm360(trueLon - 0.00569 - 0.00478 * sind(omega));

  const eps0 =
    23 +
    (26 + (21.448 - 46.815 * T - 0.00059 * T * T + 0.001813 * T * T * T) / 60) / 60;
  const eps = eps0 + 0.00256 * cosd(omega);
  const decl = Math.asin(sind(eps) * sind(apparentLon)) * RAD2DEG;

  const y = Math.tan((eps / 2) * DEG2RAD);
  const y2 = y * y;
  const L0r = L0 * DEG2RAD;
  const Mr = M * DEG2RAD;
  const eotRad =
    y2 * Math.sin(2 * L0r) -
    2 * e * Math.sin(Mr) +
    4 * e * y2 * Math.sin(Mr) * Math.cos(2 * L0r) -
    0.5 * y2 * y2 * Math.sin(4 * L0r) -
    1.25 * e * e * Math.sin(2 * Mr);
  const eotMin = 4 * eotRad * RAD2DEG;

  return { trueLon, apparentLon, decl, eotMin };
}

const MOON_TERMS: [number, number, number, number, number][] = [
  [0, 0, 1, 0, 6288774],
  [2, 0, -1, 0, 1274027],
  [2, 0, 0, 0, 658314],
  [0, 0, 2, 0, 213618],
  [0, 1, 0, 0, -185116],
  [0, 0, 0, 2, -114332],
  [2, 0, -2, 0, 58793],
  [2, -1, -1, 0, 57066],
  [2, 0, 1, 0, 53322],
  [2, -1, 0, 0, 45758],
  [0, 1, -1, 0, -40923],
  [1, 0, 0, 0, -34720],
  [0, 1, 1, 0, -30383],
  [2, 0, 0, -2, 15327],
  [0, 0, 1, 2, -12528],
  [0, 0, 1, -2, 10980],
  [4, 0, -1, 0, 10675],
  [0, 0, 3, 0, 10034],
  [4, 0, -2, 0, 8548],
  [2, 1, -1, 0, -7888],
  [2, 1, 0, 0, -6766],
  [1, 0, -1, 0, -5163],
  [1, 1, 0, 0, 4987],
  [2, -1, 1, 0, 4036],
];

function getMoonLongitude(jd: number): number {
  const T = (jd - 2451545.0) / 36525.0;
  const T2 = T * T;
  const T3 = T2 * T;
  const T4 = T3 * T;
  const Lp = norm360(
    218.3164477 + 481267.88123421 * T - 0.0015786 * T2 + T3 / 538841 - T4 / 65194000
  );
  const D = norm360(
    297.8501921 + 445267.1114034 * T - 0.0018819 * T2 + T3 / 545868 - T4 / 113065000
  );
  const M = norm360(357.5291092 + 35999.0502909 * T - 0.0001536 * T2 + T3 / 24490000);
  const Mp = norm360(
    134.9633964 + 477198.8675055 * T + 0.0087414 * T2 + T3 / 69699 - T4 / 14712000
  );
  const F = norm360(
    93.272095 + 483202.0175233 * T - 0.0036539 * T2 - T3 / 3526000 + T4 / 863310000
  );
  const A1 = norm360(119.75 + 131.849 * T);
  const A2 = norm360(53.09 + 479264.29 * T);
  const E = 1 - 0.002516 * T - 0.0000074 * T2;

  let sumL = 0;
  for (let i = 0; i < MOON_TERMS.length; i++) {
    const [d, m, mp, f, coeff] = MOON_TERMS[i];
    const arg = d * D + m * M + mp * Mp + f * F;
    let term = coeff * sind(arg);
    if (Math.abs(m) === 1) term *= E;
    else if (Math.abs(m) === 2) term *= E * E;
    sumL += term;
  }
  sumL += 3958 * sind(A1) + 1962 * sind(Lp - F) + 318 * sind(A2);
  const omega = 125.04 - 1934.136 * T;
  const nutation = -0.00478 * sind(omega);
  return norm360(Lp + sumL / 1000000 + nutation);
}

export function getSunriseSunset(y: number, m: number, d: number, lat: number, lon: number) {
  function calcEvent(isSunrise: boolean, approxMin: number) {
    const jd = istToJD(y, m, d, approxMin);
    const sun = getSunPosition(jd);
    const cosH = (cosd(90.833) - sind(lat) * sind(sun.decl)) / (cosd(lat) * cosd(sun.decl));
    const clamped = Math.max(-1, Math.min(1, cosH));
    const H = Math.acos(clamped) * RAD2DEG;
    const solarNoon = 720 - 4 * lon - sun.eotMin + IST_OFFSET_MIN;
    return isSunrise ? solarNoon - 4 * H : solarNoon + 4 * H;
  }
  const sr1 = calcEvent(true, 360);
  const sunriseMin = calcEvent(true, sr1);
  const ss1 = calcEvent(false, 1080);
  const sunsetMin = calcEvent(false, ss1);
  return { sunriseMin, sunsetMin };
}

export interface InstantPanchang {
  ayanamsa: number;
  sunSid: number;
  moonSid: number;
  elong: number;
  tithiNum: number;
  nakshatraNum: number;
  yogaNum: number;
  karanaIdx: number;
  karanaHalf: number;
}

/** Clock time (UT) runs about 69 s behind the uniform time the orbital formulas use. */
const DELTA_T_DAYS = 69 / 86400;

export function getPanchangAtJD(jdClock: number): InstantPanchang {
  const jd = jdClock + DELTA_T_DAYS;
  const ayanamsa = getLahiriAyanamsa(jd);
  const sun = getSunPosition(jd);
  const moonTrop = getMoonLongitude(jd);
  const sunSid = norm360(sun.apparentLon - ayanamsa);
  const moonSid = norm360(moonTrop - ayanamsa);

  const elong = norm360(moonTrop - sun.apparentLon);
  const tithiNum = Math.floor(elong / 12); // 0..29
  const nakshatraNum = Math.floor(moonSid / (360 / 27)); // 0..26
  const yogaNum = Math.floor(norm360(sunSid + moonSid) / (360 / 27)); // 0..26
  const karanaHalf = Math.floor(elong / 6); // 0..59

  let karanaIdx: number;
  if (karanaHalf === 0) karanaIdx = 0;
  else if (karanaHalf <= 56) karanaIdx = ((karanaHalf - 1) % 7) + 1;
  else karanaIdx = karanaHalf - 49; // 57->8, 58->9, 59->10

  return { ayanamsa, sunSid, moonSid, elong, tithiNum, nakshatraNum, yogaNum, karanaIdx, karanaHalf };
}

/**
 * Moonrise in IST minutes after midnight, searched from noon to 6 AM the next day.
 * Uses the main lunar latitude terms (Meeus Ch. 47); good to a few minutes.
 */
export function getEveningMoonrise(
  y: number,
  m: number,
  d: number,
  lat: number,
  lon: number
): number | null {
  const altitudeAt = (min: number) => {
    const jd = istToJD(y, m, d, min);
    const T = (jd + DELTA_T_DAYS - 2451545.0) / 36525.0;
    const lambda = getMoonLongitude(jd + DELTA_T_DAYS);
    const D = 297.8501921 + 445267.1114034 * T;
    const Mp = 134.9633964 + 477198.8675055 * T;
    const F = 93.272095 + 483202.0175233 * T;
    const beta =
      5.128122 * sind(F) +
      0.280602 * sind(Mp + F) +
      0.277693 * sind(Mp - F) +
      0.173237 * sind(2 * D - F) +
      0.055413 * sind(2 * D - Mp + F) +
      0.046271 * sind(2 * D - Mp - F) +
      0.032573 * sind(2 * D + F);
    const eps = 23.4393 - 0.013 * T;
    const ra =
      Math.atan2(sind(lambda) * cosd(eps) - (sind(beta) / cosd(beta)) * sind(eps), cosd(lambda)) *
      RAD2DEG;
    const decl =
      Math.asin(sind(beta) * cosd(eps) + cosd(beta) * sind(eps) * sind(lambda)) * RAD2DEG;
    const siderealTime = 280.46061837 + 360.98564736629 * (jd - 2451545.0) + lon;
    const H = siderealTime - ra;
    return Math.asin(sind(lat) * sind(decl) + cosd(lat) * cosd(decl) * cosd(H)) * RAD2DEG - 0.125;
  };
  let prev = altitudeAt(720);
  for (let t = 740; t <= 1800; t += 20) {
    const cur = altitudeAt(t);
    if (prev < 0 && cur >= 0) {
      let lo = t - 20;
      let hi = t;
      for (let i = 0; i < 8; i++) {
        const mid = (lo + hi) / 2;
        if (altitudeAt(mid) < 0) lo = mid;
        else hi = mid;
      }
      return hi;
    }
    prev = cur;
  }
  return null;
}

function findTransitionMinutes(
  y: number,
  m: number,
  d: number,
  startIstMin: number,
  extractor: (x: InstantPanchang) => number,
  startVal: number
): number | null {
  const startJD = istToJD(y, m, d, startIstMin);
  // A tithi can last almost 27 hours, so look a little further than that.
  const maxHours = 30;
  let lo = 0;
  let hi: number | null = null;
  for (let h = 1; h <= maxHours; h++) {
    const v = extractor(getPanchangAtJD(startJD + h / 24));
    if (v !== startVal) {
      lo = h - 1;
      hi = h;
      break;
    }
  }
  if (hi === null) return null;
  let upper: number = hi;
  for (let i = 0; i < 12; i++) {
    const mid = (lo + upper) / 2;
    const v = extractor(getPanchangAtJD(startJD + mid / 24));
    if (v === startVal) lo = mid;
    else upper = mid;
  }
  return startIstMin + upper * 60;
}

export function getLunarMonthInfo(jd: number, tithiNum: number, y: number, m: number) {
  const pNow = getPanchangAtJD(jd);
  const daysBack = (pNow.elong / 360) * 29.530588;
  let amavasyaJD = jd - daysBack;
  for (let i = 0; i < 6; i++) {
    const p = getPanchangAtJD(amavasyaJD);
    let diff = p.elong;
    if (diff > 180) diff -= 360;
    amavasyaJD -= (diff / 360) * 29.530588;
  }
  const sunSignPrev = Math.floor(getPanchangAtJD(amavasyaJD).sunSid / 30); // 0=Mesha..11=Meena
  const amantMonthIdx = (sunSignPrev + 1) % 12; // 0=Chaitra..11=Phalguna

  let nextAmavasyaJD = amavasyaJD + 29.530588;
  for (let i = 0; i < 4; i++) {
    const p = getPanchangAtJD(nextAmavasyaJD);
    let diff = p.elong;
    if (diff > 180) diff -= 360;
    nextAmavasyaJD -= (diff / 360) * 29.530588;
  }
  const sunSignNext = Math.floor(getPanchangAtJD(nextAmavasyaJD).sunSid / 30);
  const isAdhikMaas = sunSignPrev === sunSignNext;

  const isKrishna = tithiNum >= 15;
  // An Adhik month keeps one name for both halves, also in the Purnimant calendar.
  const purnimantMonthIdx =
    isKrishna && !isAdhikMaas ? (amantMonthIdx + 1) % 12 : amantMonthIdx;
  // Until Chaitra Shukla 1 the previous Samvat year runs on. Early January can still be Margashirsha.
  const vikramSamvat = m <= 4 && amantMonthIdx >= 8 ? y + 56 : y + 57;

  return { amantMonthIdx, purnimantMonthIdx, isKrishna, isAdhikMaas, vikramSamvat };
}

export interface DailyPanchang {
  y: number;
  m: number;
  d: number;
  weekday: number;
  city: IndianCity;
  sunriseMin: number;
  sunsetMin: number;
  rahuStart: number;
  rahuEnd: number;
  abhijitStart: number;
  abhijitEnd: number;
  tithiNum: number;
  tithiInPaksha: number; // 1..15
  tithiDisplayIdx: number; // 0..15 (14=Purnima, 15=Amavasya)
  tithiEndMin: number | null;
  nakshatraNum: number;
  nakshatraEndMin: number | null;
  yogaNum: number;
  yogaEndMin: number | null;
  karanaIdx: number;
  karanaEndMin: number | null;
  sunSid: number;
  moonSid: number;
  elong: number;
  ayanamsa: number;
  amantMonthIdx: number;
  purnimantMonthIdx: number;
  isKrishna: boolean;
  isAdhikMaas: boolean;
  vikramSamvat: number;
}

const PANCHANG_CACHE = new Map<string, DailyPanchang>();

export function computeDailyPanchang(
  y: number,
  m: number,
  d: number,
  city: IndianCity
): DailyPanchang {
  const key = `${y}-${m}-${d}-${city.id}`;
  const cached = PANCHANG_CACHE.get(key);
  if (cached) return cached;

  const { sunriseMin, sunsetMin } = getSunriseSunset(y, m, d, city.lat, city.lon);
  const sunriseJD = istToJD(y, m, d, sunriseMin);
  const p = getPanchangAtJD(sunriseJD);
  const monthInfo = getLunarMonthInfo(sunriseJD, p.tithiNum, y, m);

  const weekday = new Date(y, m - 1, d).getDay();
  const dayDur = sunsetMin - sunriseMin;
  const seg = dayDur / 8;
  const rahuSegMap = [7, 1, 6, 4, 5, 3, 2]; // Sun..Sat 0-indexed segment
  const rahuStart = sunriseMin + rahuSegMap[weekday] * seg;
  const rahuEnd = rahuStart + seg;

  const midDay = (sunriseMin + sunsetMin) / 2;
  const abhijitHalf = dayDur / 30;
  const abhijitStart = midDay - abhijitHalf;
  const abhijitEnd = midDay + abhijitHalf;

  const tithiEndMin = findTransitionMinutes(y, m, d, sunriseMin, (x) => x.tithiNum, p.tithiNum);
  const nakshatraEndMin = findTransitionMinutes(
    y,
    m,
    d,
    sunriseMin,
    (x) => x.nakshatraNum,
    p.nakshatraNum
  );
  const yogaEndMin = findTransitionMinutes(y, m, d, sunriseMin, (x) => x.yogaNum, p.yogaNum);
  const karanaEndMin = findTransitionMinutes(
    y,
    m,
    d,
    sunriseMin,
    (x) => x.karanaHalf,
    p.karanaHalf
  );

  let tithiDisplayIdx: number;
  if (p.tithiNum === 14) tithiDisplayIdx = 14;
  else if (p.tithiNum === 29) tithiDisplayIdx = 15;
  else tithiDisplayIdx = p.tithiNum % 15;

  const result: DailyPanchang = {
    y,
    m,
    d,
    weekday,
    city,
    sunriseMin,
    sunsetMin,
    rahuStart,
    rahuEnd,
    abhijitStart,
    abhijitEnd,
    tithiNum: p.tithiNum,
    tithiInPaksha: (p.tithiNum % 15) + 1,
    tithiDisplayIdx,
    tithiEndMin,
    nakshatraNum: p.nakshatraNum,
    nakshatraEndMin,
    yogaNum: p.yogaNum,
    yogaEndMin,
    karanaIdx: p.karanaIdx,
    karanaEndMin,
    sunSid: p.sunSid,
    moonSid: p.moonSid,
    elong: p.elong,
    ayanamsa: p.ayanamsa,
    ...monthInfo,
  };

  PANCHANG_CACHE.set(key, result);
  return result;
}

export function getActiveMonthIndex(p: DailyPanchang, tradition: CalendarTradition): number {
  return tradition === 'amant' ? p.amantMonthIdx : p.purnimantMonthIdx;
}

export function formatIstMinutes(min: number | null, lang: Language): string {
  if (min === null || Number.isNaN(min)) return lang === 'hi' ? 'पूरे दिन' : 'All day';
  let nextDay = false;
  let total = Math.round(min);
  if (total >= 1440) {
    total -= 1440;
    nextDay = true;
  }
  if (total < 0) total += 1440;
  const h24 = Math.floor(total / 60);
  const mm = String(total % 60).padStart(2, '0');
  const h12 = h24 % 12 || 12;
  const ampm = h24 < 12 ? 'AM' : 'PM';
  const suffix = nextDay ? (lang === 'hi' ? ' (अगले दिन)' : ' (+1d)') : '';
  return `${h12}:${mm} ${ampm}${suffix}`;
}

export function formatHumanDate(dt: Date, lang: Language): string {
  const dict = TRANSLATIONS[lang];
  const wd = dict.weekdaysFull[dt.getDay()];
  const mon = dict.monthsGreg[dt.getMonth()];
  return `${wd}, ${dt.getDate()} ${mon} ${dt.getFullYear()}`;
}

/** YYYY-MM-DD in the phone's own time zone. toISOString() would give yesterday's date in India. */
export function toIsoDate(dt: Date): string {
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  return `${dt.getFullYear()}-${mm}-${String(dt.getDate()).padStart(2, '0')}`;
}

export function formatShortDate(dt: Date, lang: Language): string {
  const dict = TRANSLATIONS[lang];
  const monFull = dict.monthsGreg[dt.getMonth()];
  const mon = lang === 'hi' ? monFull : monFull.slice(0, 3);
  return `${dt.getDate()} ${mon} ${dt.getFullYear()}`;
}

export type MuhuratEventKey = 'wedding' | 'griha' | 'vehicle' | 'naming' | 'travel';
export type MuhuratRating = 'good' | 'moderate' | 'avoid';

const MUHURAT_RULES: Record<
  MuhuratEventKey,
  { goodNakshatra: number[]; goodWeekdays: number[]; preferShukla: boolean }
> = {
  wedding: {
    goodNakshatra: [3, 4, 9, 11, 12, 14, 16, 18, 20, 25, 26],
    goodWeekdays: [0, 1, 3, 4, 5],
    preferShukla: false,
  },
  griha: {
    goodNakshatra: [3, 4, 11, 13, 16, 20, 22, 25, 26],
    goodWeekdays: [1, 3, 4, 5, 6],
    preferShukla: true,
  },
  vehicle: {
    goodNakshatra: [0, 3, 6, 7, 12, 13, 14, 16, 21, 22, 23, 26],
    goodWeekdays: [0, 1, 3, 4, 5],
    preferShukla: false,
  },
  naming: {
    goodNakshatra: [0, 3, 4, 6, 7, 11, 12, 13, 14, 16, 20, 21, 22, 23, 25, 26],
    goodWeekdays: [1, 3, 4, 5],
    preferShukla: false,
  },
  travel: {
    goodNakshatra: [0, 4, 6, 7, 12, 16, 21, 22, 26],
    goodWeekdays: [0, 1, 3, 4, 5],
    preferShukla: false,
  },
};

/** Periods in which weddings and griha pravesh are traditionally not held. */
function getRestrictedPeriod(p: DailyPanchang, lang: Language): string | null {
  const hi = lang === 'hi';
  if (p.isAdhikMaas) return hi ? 'अधिक मास (पुरुषोत्तम मास)' : 'Adhik Maas (leap lunar month)';
  const sunSign = Math.floor(p.sunSid / 30);
  if (sunSign === 8 || sunSign === 11) {
    return hi
      ? 'खरमास (सूर्य धनु या मीन राशि में)'
      : 'Kharmas (Sun in Dhanu or Meena)';
  }
  const mon = p.amantMonthIdx;
  const inChaturmas =
    (mon === 3 && p.tithiNum >= 10) || (mon >= 4 && mon <= 6) || (mon === 7 && p.tithiNum < 10);
  if (inChaturmas) {
    return hi
      ? 'चातुर्मास (देवशयनी से देवउठनी एकादशी तक)'
      : 'Chaturmas (Devshayani to Devuthani Ekadashi)';
  }
  return null;
}

export interface MuhuratEvaluation {
  rating: MuhuratRating;
  score: number;
  reasons: string[];
}

export function evaluateMuhuratDay(
  p: DailyPanchang,
  eventKey: MuhuratEventKey,
  lang: Language
): MuhuratEvaluation {
  const rule = MUHURAT_RULES[eventKey];
  const riktaTithis = [4, 9, 14];
  const isRikta = riktaTithis.includes(p.tithiInPaksha);
  const isAmavasya = p.isKrishna && p.tithiInPaksha === 15;
  const isGoodNak = rule.goodNakshatra.includes(p.nakshatraNum);
  const isGoodDay = rule.goodWeekdays.includes(p.weekday);
  const isBhadra = p.karanaIdx === 7;

  const restricted =
    eventKey === 'wedding' || eventKey === 'griha' ? getRestrictedPeriod(p, lang) : null;

  const reasons: string[] = restricted ? [restricted] : [];
  let score = 0;

  if (isAmavasya) {
    score -= 4;
    reasons.push(
      lang === 'hi'
        ? 'अमावस्या तिथि (शुभ कार्यों में सामान्यतः टाली जाती है)'
        : 'Amavasya Tithi (generally avoided for fresh ceremonies)'
    );
  } else if (isRikta) {
    score -= 3;
    reasons.push(
      lang === 'hi'
        ? 'रिक्ता तिथि (चतुर्थी, नवमी या चतुर्दशी)'
        : 'Rikta Tithi (4th, 9th, or 14th lunar day)'
    );
  } else {
    score += 2;
    reasons.push(
      lang === 'hi'
        ? `अनुकूल तिथि (${TITHI_NAMES[p.tithiDisplayIdx][1]})`
        : `Favourable Tithi (${TITHI_NAMES[p.tithiDisplayIdx][0]})`
    );
  }

  if (isGoodNak) {
    score += 3;
    reasons.push(
      lang === 'hi'
        ? `उपयुक्त नक्षत्र (${NAKSHATRA_NAMES[p.nakshatraNum][1]})`
        : `Suitable Nakshatra (${NAKSHATRA_NAMES[p.nakshatraNum][0]})`
    );
  } else {
    score -= 1;
    reasons.push(
      lang === 'hi'
        ? `सामान्य नक्षत्र (${NAKSHATRA_NAMES[p.nakshatraNum][1]})`
        : `Neutral Nakshatra (${NAKSHATRA_NAMES[p.nakshatraNum][0]})`
    );
  }

  if (isGoodDay) {
    score += 1;
    reasons.push(
      lang === 'hi'
        ? `उपयुक्त वार (${TRANSLATIONS.hi.weekdaysFull[p.weekday]})`
        : `Suitable weekday (${TRANSLATIONS.en.weekdaysFull[p.weekday]})`
    );
  } else {
    score -= 1;
  }

  if (rule.preferShukla && !p.isKrishna) {
    score += 1;
    reasons.push(lang === 'hi' ? 'शुक्ल पक्ष (बढ़ता चंद्रमा)' : 'Shukla Paksha (waxing moon)');
  }

  if (isBhadra) {
    score -= 1;
    reasons.push(
      lang === 'hi'
        ? 'सूर्योदय पर भद्रा करण — समय की जांच ज़रूरी'
        : 'Vishti (Bhadra) Karana at sunrise — verify exact hours'
    );
  }

  let rating: MuhuratRating = 'moderate';
  if (restricted || isAmavasya || isRikta || score <= 0) rating = 'avoid';
  else if (score >= 5 && isGoodNak && !isBhadra) rating = 'good';

  return { rating, score, reasons };
}
