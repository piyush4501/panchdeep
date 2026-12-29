import type { Language } from './storage';
import { getDict } from './translations';

const CHALDEAN_MAP: Record<string, number> = {
  A: 1, I: 1, J: 1, Q: 1, Y: 1,
  B: 2, K: 2, R: 2,
  C: 3, G: 3, L: 3, S: 3,
  D: 4, M: 4, T: 4,
  E: 5, H: 5, N: 5, X: 5,
  U: 6, V: 6, W: 6,
  O: 7, Z: 7,
  F: 8, P: 8,
};

const DEVA_MAP: Record<string, string> = {
  'अ': 'A', 'आ': 'A', 'इ': 'I', 'ई': 'I', 'उ': 'U', 'ऊ': 'U', 'ए': 'E', 'ऐ': 'AI', 'ओ': 'O', 'औ': 'AU',
  'क': 'K', 'ख': 'KH', 'ग': 'G', 'घ': 'GH', 'च': 'CH', 'छ': 'CHH', 'ज': 'J', 'झ': 'JH',
  'ट': 'T', 'ठ': 'TH', 'ड': 'D', 'ढ': 'DH', 'ण': 'N', 'त': 'T', 'थ': 'TH', 'द': 'D', 'ध': 'DH', 'न': 'N',
  'प': 'P', 'फ': 'PH', 'ब': 'B', 'भ': 'BH', 'म': 'M', 'य': 'Y', 'र': 'R', 'ल': 'L', 'व': 'V',
  'श': 'SH', 'ष': 'SH', 'स': 'S', 'ह': 'H',
  'ा': 'A', 'ि': 'I', 'ी': 'I', 'ु': 'U', 'ू': 'U',
  'े': 'E', 'ै': 'AI', 'ो': 'O', 'ौ': 'AU', 'ं': 'N', 'ँ': 'N', 'ऋ': 'RI',
  'ृ': 'RI', 'ः': 'H', 'ॉ': 'O', 'ऑ': 'O', 'ॅ': 'E', 'ङ': 'N', 'ञ': 'N',
};

function transliterateDevanagari(str: string): string {
  let out = '';
  // NFD splits letters such as ज़ and ड़ into a base letter and a nukta
  for (const ch of str.normalize('NFD')) {
    if (/[A-Za-z]/.test(ch)) out += ch.toUpperCase();
    else if (DEVA_MAP[ch]) out += DEVA_MAP[ch];
  }
  return out;
}

function reduceWithSteps(n: number): { value: number; steps: string[] } {
  const steps: string[] = [];
  let cur = n;
  while (cur > 9) {
    const digits = String(cur).split('').map(Number);
    const next = digits.reduce((a, b) => a + b, 0);
    steps.push(`${digits.join(' + ')} = ${next}`);
    cur = next;
  }
  return { value: cur, steps };
}

export interface ParsedYMD {
  y: number;
  m: number;
  d: number;
}

export function parseYMD(dobStr: string): ParsedYMD | null {
  if (!dobStr || !/^\d{4}-\d{2}-\d{2}$/.test(dobStr)) return null;
  const [y, m, d] = dobStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;
  return { y, m, d };
}

export function validatePersonInput(
  name: string,
  dobStr: string,
  lang: Language
): { name?: string; dob?: string } {
  const dict = getDict(lang);
  const errors: { name?: string; dob?: string } = {};
  const trimmed = name.trim();
  if (trimmed.length < 2) {
    errors.name = dict.errNameRequired;
  } else if (!/^[A-Za-z\u0900-\u097F\s.\-'’\u200C\u200D]+$/.test(trimmed)) {
    errors.name = dict.errNameChars;
  }
  const parsed = parseYMD(dobStr);
  if (!parsed) {
    errors.dob = dict.errDobRequired;
  } else {
    const dt = new Date(parsed.y, parsed.m - 1, parsed.d);
    const now = new Date();
    now.setHours(23, 59, 59, 999);
    if (dt > now) errors.dob = dict.errDobFuture;
    else if (parsed.y < 1900) errors.dob = dict.errDobOld;
  }
  return errors;
}

export interface NumerologyChart {
  dob: ParsedYMD;
  mulank: number;
  mulankSteps: string[];
  bhagyank: number;
  bhagyankSteps: string[];
  nameNumber: number | null;
  nameSum: number;
  nameSteps: string[];
  letterBreakdown: string[];
  usedTranslit: boolean;
  usedLetters: string;
  loshuCounts: Record<number, number>;
  personalYear: number;
  pyWorking: string;
  personalDay: number;
  pdWorking: string;
}

export function computeNumerology(
  name: string,
  dobStr: string,
  refDate: Date = new Date(),
  lang: Language = 'en'
): NumerologyChart | null {
  const dob = parseYMD(dobStr);
  if (!dob) return null;
  const hi = lang === 'hi';

  const mulankRes = reduceWithSteps(dob.d);
  const mulankSteps =
    dob.d > 9 ? [`${dob.d} → ${mulankRes.steps.join(' → ')}`] : [`${dob.d} (${hi ? 'एक ही अंक' : 'single digit'})`];

  const ddStr = String(dob.d).padStart(2, '0');
  const mmStr = String(dob.m).padStart(2, '0');
  const yyStr = String(dob.y);
  const allDigits = (ddStr + mmStr + yyStr).split('').map(Number);
  const totalDob = allDigits.reduce((a, b) => a + b, 0);
  const bhagyankRes = reduceWithSteps(totalDob);
  const bhagyankSteps = [`${allDigits.join(' + ')} = ${totalDob}`, ...bhagyankRes.steps];

  const cleanName = (name || '').trim();
  const hasLatin = /[A-Za-z]/.test(cleanName);
  const usedLetters = hasLatin
    ? cleanName.toUpperCase().replace(/[^A-Z]/g, '')
    : transliterateDevanagari(cleanName);
  const usedTranslit = !hasLatin && usedLetters.length > 0;

  let nameSum = 0;
  const letterBreakdown: string[] = [];
  for (const ch of usedLetters) {
    const val = CHALDEAN_MAP[ch] || 0;
    if (val) {
      nameSum += val;
      letterBreakdown.push(`${ch}(${val})`);
    }
  }
  const nameRes = nameSum > 0 ? reduceWithSteps(nameSum) : { value: 0, steps: [] };

  const loshuCounts: Record<number, number> = {
    1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0,
  };
  for (const dig of allDigits) {
    if (dig >= 1 && dig <= 9) loshuCounts[dig]++;
  }

  const refY = refDate.getFullYear();
  const refM = refDate.getMonth() + 1;
  const refD = refDate.getDate();

  const pyDigits = (ddStr + mmStr + String(refY)).split('').map(Number);
  const pySum = pyDigits.reduce((a, b) => a + b, 0);
  const pyRes = reduceWithSteps(pySum);

  const pdSum = pyRes.value + refM + refD;
  const pdRes = reduceWithSteps(pdSum);
  const pdWorking =
    (hi
      ? `व्यक्तिगत वर्ष (${pyRes.value}) + महीना (${refM}) + दिन (${refD}) = ${pdSum}`
      : `Personal Year (${pyRes.value}) + Month (${refM}) + Day (${refD}) = ${pdSum}`) +
    (pdRes.steps.length ? ` → ${pdRes.steps.join(' → ')}` : '');

  return {
    dob,
    mulank: mulankRes.value,
    mulankSteps,
    bhagyank: bhagyankRes.value,
    bhagyankSteps,
    nameNumber: nameSum > 0 ? nameRes.value : null,
    nameSum,
    nameSteps: nameRes.steps,
    letterBreakdown,
    usedTranslit,
    usedLetters,
    loshuCounts,
    personalYear: pyRes.value,
    pyWorking:
      `${pyDigits.join(' + ')} = ${pySum}` +
      (pyRes.steps.length ? ` → ${pyRes.steps.join(' → ')}` : ''),
    personalDay: pdRes.value,
    pdWorking,
  };
}

export const LOSHU_GRID_ORDER = [4, 9, 2, 3, 5, 7, 8, 1, 6] as const;

const MULANK_FRIENDLY: Record<number, number[]> = {
  1: [1, 2, 3, 5, 9],
  2: [1, 2, 3, 5],
  3: [1, 2, 3, 5, 9],
  4: [1, 5, 6, 7, 8],
  5: [1, 2, 3, 5, 6],
  6: [4, 5, 6, 8, 9],
  7: [1, 4, 5, 6, 7],
  8: [4, 5, 6, 8],
  9: [1, 2, 3, 6, 9],
};

export interface PlayfulPairResult {
  a: NumerologyChart;
  b: NumerologyChart;
  total: number;
  mulankPts: number;
  bhagyankPts: number;
  gridPts: number;
  sharedDigits: number[];
  complementaryDigits: number[];
  tone: string;
  summary: string;
}

/**
 * Playful pair compatibility — explicitly labelled "for fun, not a traditional Vedic method".
 */
export function computePlayfulPair(
  personA: { name: string; dob: string },
  personB: { name: string; dob: string },
  lang: Language
): PlayfulPairResult | null {
  const a = computeNumerology(personA.name, personA.dob);
  const b = computeNumerology(personB.name, personB.dob);
  if (!a || !b) return null;

  const mFriendly =
    MULANK_FRIENDLY[a.mulank].includes(b.mulank) ||
    MULANK_FRIENDLY[b.mulank].includes(a.mulank);
  const bFriendly =
    MULANK_FRIENDLY[a.bhagyank].includes(b.bhagyank) ||
    MULANK_FRIENDLY[b.bhagyank].includes(a.bhagyank);

  const sharedDigits: number[] = [];
  const complementaryDigits: number[] = [];
  for (let d = 1; d <= 9; d++) {
    if (a.loshuCounts[d] > 0 && b.loshuCounts[d] > 0) sharedDigits.push(d);
    else if ((a.loshuCounts[d] > 0) !== (b.loshuCounts[d] > 0)) complementaryDigits.push(d);
  }

  const mulankPts = mFriendly ? 35 : 24;
  const bhagyankPts = bFriendly ? 35 : 25;
  const gridPts = Math.min(
    30,
    14 + sharedDigits.length * 3 + Math.min(4, complementaryDigits.length) * 2
  );
  const total = Math.min(98, mulankPts + bhagyankPts + gridPts);

  let toneEn: string;
  let toneHi: string;
  let summaryEn: string;
  let summaryHi: string;
  if (total >= 82) {
    toneEn = 'Easy Natural Rhythm';
    toneHi = 'सहज और स्वाभाविक तालमेल';
    summaryEn =
      'Your birth numbers share an easy wavelength—you often understand each other’s pace without long explanations.';
    summaryHi =
      'आप दोनों के अंकों में सहज तालमेल है—बिना ज़्यादा कहे भी एक-दूसरे की बात समझने की प्रवृत्ति रहती है।';
  } else if (total >= 70) {
    toneEn = 'Balanced & Complementary';
    toneHi = 'संतुलित और पूरक जोड़ी';
    summaryEn =
      'Where one brings energy or structure, the other balances with warmth or perspective. Together you cover more ground.';
    summaryHi =
      'जहाँ एक व्यक्ति व्यवस्था या पहल लाता है, वहाँ दूसरा शांति और संतुलन जोड़ता है। साथ मिलकर आप एक-दूसरे के पूरक बनते हैं।';
  } else {
    toneEn = 'Different Styles, Rich Growth';
    toneHi = 'अलग स्वभाव, आपसी सीख';
    summaryEn =
      'You approach routines from different angles—patience and clear everyday conversation turn those differences into family strength.';
    summaryHi =
      'आप दोनों के सोचने का अंदाज़ अलग हो सकता है—धैर्य और खुलकर बातचीत से यही अंतर परिवार की ताकत बनता है।';
  }

  return {
    a,
    b,
    total,
    mulankPts,
    bhagyankPts,
    gridPts,
    sharedDigits,
    complementaryDigits,
    tone: lang === 'hi' ? toneHi : toneEn,
    summary: lang === 'hi' ? summaryHi : summaryEn,
  };
}

export function getDaysUntilBirthday(dobStr: string, refDate: Date = new Date()) {
  const parsed = parseYMD(dobStr);
  if (!parsed) return null;
  const today = new Date(refDate.getFullYear(), refDate.getMonth(), refDate.getDate());
  let nextBday = new Date(today.getFullYear(), parsed.m - 1, parsed.d);
  if (nextBday < today) {
    nextBday = new Date(today.getFullYear() + 1, parsed.m - 1, parsed.d);
  }
  const diffDays = Math.round((nextBday.getTime() - today.getTime()) / 86400000);
  const turningAge = nextBday.getFullYear() - parsed.y;
  return { diffDays, turningAge, nextBday };
}
