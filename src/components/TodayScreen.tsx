import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Flag,
  Mail,
  MessageCircle,
  Share2,
  UserPlus,
} from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import { getCityById } from '../lib/cities';
import {
  DAILY_DARSHAN,
  DAILY_SUBHASHITS,
  getGreetingCopy,
  MYTH_SOURCES,
} from '../lib/heritageContent';
import { computeNumerology, getDaysUntilBirthday } from '../lib/numerology';
import {
  computeDailyPanchang,
  formatHumanDate,
  formatIstMinutes,
  formatShortDate,
  getActiveMonthIndex,
  toIsoDate,
} from '../lib/panchang';
import {
  findUpcomingObservances,
  formatTithiSpan,
  getObservancesFor,
} from '../lib/festivals';
import type { ShareCardPayload } from '../lib/shareCard';
import type { AppState } from '../lib/storage';
import {
  getDict,
  HINDU_MONTHS,
  interpolate,
  KARANA_NAMES,
  MYTH_VS_FACT,
  NAKSHATRA_NAMES,
  NUMBER_GUIDE,
  TITHI_NAMES,
  YOGA_NAMES,
} from '../lib/translations';
import {
  DiyaMiniIcon,
  FamilyGridArt,
  GlowingDiyaSvg,
  GuideGridArt,
  KalashIcon,
  LotusIcon,
  LotusVineDivider,
  ManuscriptCard,
  MarigoldDivider,
  MuhuratGridArt,
  NavagrahaGlyph,
  NumbersGridArt,
  OmIcon,
  PaisleyDivider,
  RevealSection,
  SacredMandalaSvg,
  ShankhIcon,
  TempleArchFrameSvg,
  TraditionNote,
} from './HeritageArt';
import { CityPicker } from './CityPicker';
import {
  PUJA_CATALOG,
  PUJA_INQUIRY_EMAIL,
  WHATSAPP_COMMUNITY_URL,
  type PujaCurrency,
  type PujaServiceId,
} from './PujaRequestSheet';

interface TodayScreenProps {
  state: AppState;
  viewDate: Date;
  onShiftDate: (delta: number | 'today') => void;
  onQuickCityChange: (cityId: string) => void;
  onOpenProfile: () => void;
  onNavigate: (screen: 'family' | 'numerology' | 'muhurat' | 'guide') => void;
  onOpenShare: (payload: ShareCardPayload) => void;
  onOpenReport: (contextLabel: string) => void;
  onLightAartiDiya: () => void;
  onShareAppLink: () => void;
  onOpenPuja: (id: PujaServiceId, currency: PujaCurrency) => void;
  aartiLit: boolean;
}

export function TodayScreen({
  state,
  viewDate,
  onShiftDate,
  onQuickCityChange,
  onOpenProfile,
  onNavigate,
  onOpenShare,
  onOpenReport,
  onLightAartiDiya,
  onShareAppLink,
  onOpenPuja,
  aartiLit,
}: TodayScreenProps) {
  const [showPanchangWork, setShowPanchangWork] = useState(false);
  const [showPersonalWork, setShowPersonalWork] = useState(false);
  const [pujaCurrency, setPujaCurrency] = useState<PujaCurrency>('INR');

  const dict = getDict(state.lang);
  const hi = state.lang === 'hi';
  const li = hi ? 1 : 0;
  const activeCity = getCityById(state.profile?.cityId || state.cityId);

  const greeting = useMemo(() => getGreetingCopy(state.lang, new Date()), [state.lang]);

  const panchang = useMemo(
    () =>
      computeDailyPanchang(
        viewDate.getFullYear(),
        viewDate.getMonth() + 1,
        viewDate.getDate(),
        activeCity
      ),
    [viewDate, activeCity]
  );

  const observances = useMemo(
    () => getObservancesFor(panchang, state.tradition),
    [panchang, state.tradition]
  );

  const todayFest = observances[0] ?? null;

  const upcoming = useMemo(
    () =>
      findUpcomingObservances(
        viewDate.getFullYear(),
        viewDate.getMonth() + 1,
        viewDate.getDate(),
        activeCity,
        state.tradition
      ),
    [viewDate, activeCity, state.tradition]
  );
  const upcomingFest = upcoming.next;
  const shownFest = todayFest ?? upcomingFest?.fest ?? null;
  // With a festival on this day the next one is always worth a line; otherwise only a bigger, later one
  const laterFest =
    upcoming.nextMajor ?? (todayFest && upcomingFest?.fest.major ? upcomingFest : null);

  const personalNum = useMemo(() => {
    if (!state.profile?.dob) return null;
    return computeNumerology(state.profile.name, state.profile.dob, viewDate, state.lang);
  }, [state.profile, viewDate, state.lang]);

  const soonestBirthday = useMemo(() => {
    const today = new Date();
    const list = state.family
      .map((member) => ({
        member,
        bday: getDaysUntilBirthday(member.dob, today),
      }))
      .filter((x) => x.bday !== null && x.bday.diffDays <= 14)
      .sort((a, b) => (a.bday?.diffDays ?? 999) - (b.bday?.diffDays ?? 999));
    return list[0] ?? null;
  }, [state.family]);

  const now = new Date();
  const isViewingActualToday =
    viewDate.getFullYear() === now.getFullYear() &&
    viewDate.getMonth() === now.getMonth() &&
    viewDate.getDate() === now.getDate();

  const daysFromToday = (dt: Date) =>
    Math.round(
      (new Date(dt.getFullYear(), dt.getMonth(), dt.getDate()).getTime() -
        new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()) /
        86400000
    );
  const countdown = (dt: Date) => {
    const n = daysFromToday(dt);
    if (n < 0) return '';
    if (n === 0) return dict.todayWord;
    return n === 1 ? dict.tomorrow : interpolate(dict.inDays, { n });
  };
  const panchangEyebrow = isViewingActualToday ? dict.todayEyebrow : dict.otherDayEyebrow;

  const monthIdx = getActiveMonthIndex(panchang, state.tradition);
  const monthName = HINDU_MONTHS[monthIdx][li];
  const pakshaLabel = panchang.isKrishna ? dict.pakshaKrishna : dict.pakshaShukla;
  const tithiName = TITHI_NAMES[panchang.tithiDisplayIdx][li];
  const nakName = NAKSHATRA_NAMES[panchang.nakshatraNum][li];
  const yogaName = YOGA_NAMES[panchang.yogaNum][li];
  const karanaName = KARANA_NAMES[panchang.karanaIdx][li];
  const traditionName =
    state.tradition === 'amant' ? dict.traditionAmant : dict.traditionPurnimant;

  const darshan = DAILY_DARSHAN[panchang.weekday];
  const dayOfYear = Math.floor(
    (Date.UTC(viewDate.getFullYear(), viewDate.getMonth(), viewDate.getDate()) -
      Date.UTC(viewDate.getFullYear(), 0, 0)) /
      86400000
  );
  const subhashit = DAILY_SUBHASHITS[Math.abs(dayOfYear) % DAILY_SUBHASHITS.length];
  const mythIdx = Math.abs(dayOfYear) % MYTH_VS_FACT.length;
  const dailyMyth = MYTH_VS_FACT[mythIdx];
  const dailyMythSource = MYTH_SOURCES[mythIdx];

  const handleSharePanchang = () => {
    onOpenShare({
      kind: 'panchang',
      eyebrow: panchangEyebrow,
      subtitle: `${hi ? activeCity.hi : activeCity.en} · ${formatHumanDate(viewDate, state.lang)}`,
      title: `${monthName} · ${pakshaLabel} ${tithiName}`,
      canToggleName: false,
      rows: [
        {
          label: dict.tithi,
          value: `${tithiName} (${dict.endsAt} ${formatIstMinutes(panchang.tithiEndMin, state.lang)})`,
        },
        { label: dict.nakshatra, value: nakName },
        {
          label: `${dict.sunrise} / ${dict.sunset}`,
          value: `${formatIstMinutes(panchang.sunriseMin, state.lang)} · ${formatIstMinutes(
            panchang.sunsetMin,
            state.lang
          )}`,
        },
        {
          label: dict.rahuKaal,
          value: `${formatIstMinutes(panchang.rahuStart, state.lang)} – ${formatIstMinutes(
            panchang.rahuEnd,
            state.lang
          )}`,
        },
      ],
      note: `${dict.vikramSamvat} ${panchang.vikramSamvat}`,
    });
  };

  const handleSharePersonalDay = () => {
    if (!state.profile || !personalNum) return;
    const guide = NUMBER_GUIDE[personalNum.personalDay];
    onOpenShare({
      kind: 'personal',
      eyebrow: dict.personalDayTitle,
      subtitle: formatHumanDate(viewDate, state.lang),
      title: `${personalNum.personalDay} — ${hi ? guide.hiTitle : guide.enTitle}`,
      titleWithName: `${state.profile.name}: ${personalNum.personalDay} (${
        hi ? guide.hiTitle : guide.enTitle
      })`,
      canToggleName: true,
      rows: [
        { label: dict.mulank, value: String(personalNum.mulank) },
        { label: dict.bhagyank, value: String(personalNum.bhagyank) },
        { label: dict.personalYear, value: String(personalNum.personalYear) },
        { label: dict.planet, value: hi ? guide.hiPlanet : guide.enPlanet },
      ],
      note: hi ? guide.hiDayLine : guide.enDayLine,
    });
  };

  const renderDarshanIcon = () => {
    switch (darshan.symbol) {
      case 'sun':
        return <NavagrahaGlyph num={1} className="h-7 w-7 text-[var(--accent-bright)]" />;
      case 'shankh':
        return <ShankhIcon className="h-7 w-7 text-[var(--gold)]" />;
      case 'lotus':
        return <LotusIcon className="h-7 w-7 text-[var(--gold)]" />;
      case 'kalash':
        return <KalashIcon className="h-7 w-7 text-[var(--gold)]" />;
      case 'om':
        return <OmIcon className="text-2xl text-[var(--primary)]" />;
      default:
        return <DiyaMiniIcon className="h-7 w-7 text-[var(--accent)]" />;
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* ===================================================================
       * 1. DEVOTIONAL TEMPLE-ARCH HERO (Mandala, Flanking Diyas, Virtual Aarti)
       * =================================================================== */}
      <section className="relative isolate overflow-hidden rounded-3xl border border-[var(--gold)] bg-gradient-to-b from-[#5A0E17] via-[#741621] to-[#4E0D15] px-3 pb-3.5 pt-6 text-[#FAF2E2] shadow-[0_14px_38px_-14px_rgba(74,12,20,0.45)] sm:px-8 sm:pb-7 sm:pt-12 dark:from-[#101730] dark:via-[#192347] dark:to-[#0E1429] dark:shadow-[0_14px_42px_-12px_rgba(228,188,102,0.18)]">
        {/* Temple Mehrab Arch Top Frame */}
        <TempleArchFrameSvg className="absolute left-0 right-0 top-0 h-16 w-full text-[#2D050A] sm:h-24 dark:text-[#080B18]" />

        {/* Slow-Rotating Sacred Mandala Backdrop */}
        <SacredMandalaSvg className="absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 text-[#F2CF7C] opacity-20 sm:h-[400px] sm:w-[400px]" />

        {/* Gently Drifting Marigold Petals & Diya Sparks (Subtle, Low-Count for 60fps Android) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <span
            className="animate-petal absolute left-[12%] top-6 h-2.5 w-1.5 rounded-full bg-[#F5A524]"
            style={{ animationDelay: '0s' }}
          />
          <span
            className="animate-petal absolute left-[78%] top-8 h-2.5 w-2 rounded-full bg-[#E87A1E]"
            style={{ animationDelay: '3.2s' }}
          />
          <span
            className="animate-petal absolute left-[46%] top-4 h-2 w-1.5 rounded-full bg-[#F7C654]"
            style={{ animationDelay: '6.1s' }}
          />
          <span
            className="animate-spark absolute bottom-12 left-[24%] h-1.5 w-1.5 rounded-full bg-[#FFE182]"
            style={{ animationDelay: '0.8s' }}
          />
          <span
            className="animate-spark absolute bottom-14 right-[24%] h-1.5 w-1.5 rounded-full bg-[#FFD166]"
            style={{ animationDelay: '1.9s' }}
          />
        </div>

        {/* Hero Content + Flanking Glowing Diyas */}
        <div className="relative z-10 flex flex-col items-center text-center">
          <p className="font-display text-sm tracking-widest text-[#F5D383] sm:text-base">
            ॐ · {greeting.sanskrit} · शुभम्
          </p>

          <div className="mt-1 flex w-full max-w-2xl items-center justify-center gap-2 sm:gap-8">
            <GlowingDiyaSvg lit size={34} className="shrink-0 sm:hidden" />
            <GlowingDiyaSvg lit size={52} className="hidden shrink-0 sm:block" />

            <div className="min-w-0">
              <h1 className="font-display text-2xl leading-tight font-bold tracking-tight text-[#FFF9EE] sm:text-5xl">
                {greeting.headline}
                {state.profile?.name ? `, ${state.profile.name.split(' ')[0]}` : ''}
              </h1>
              <p className="mt-1 text-balance text-xs text-[#EFE1C6] sm:text-base">{greeting.sub}</p>
            </div>

            <GlowingDiyaSvg lit size={34} className="shrink-0 sm:hidden" />
            <GlowingDiyaSvg lit size={52} className="hidden shrink-0 sm:block" />
          </div>

          {/* Interactive Virtual Aarti Diya */}
          <div className="mt-3 flex w-full flex-col items-center sm:mt-5 sm:w-auto">
            <button
              type="button"
              onClick={onLightAartiDiya}
              aria-pressed={aartiLit}
              className={`group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-2xl border px-4 py-1 sm:min-h-[52px] sm:px-5 sm:py-2 text-sm font-semibold transition-all duration-200 active:scale-[0.98] sm:w-auto ${
                aartiLit
                  ? 'border-[#F5D383] bg-[#F5D383]/18 text-[#FFF8E8] shadow-[0_0_26px_rgba(244,173,66,0.45)]'
                  : 'border-[#E6BE67]/55 bg-black/20 text-[#FAF0DC] hover:border-[#F5D383] hover:bg-black/30'
              }`}
            >
              <GlowingDiyaSvg lit={aartiLit} size={30} className="shrink-0" />
              <span>
                {aartiLit
                  ? hi
                    ? 'दीप प्रज्वलित · पुनः आरती करें'
                    : 'Diya Lit · Offer Aarti Again'
                  : hi
                    ? 'आरती दीप प्रज्वलित करें'
                    : 'Tap to Light Virtual Aarti Diya'}
              </span>
            </button>
            {aartiLit && (
              <p className="mt-2 text-xs text-[#F5D892]">
                {hi
                  ? 'शुभं करोति कल्याणम् — आपके घर में शांति और मंगल का वास हो।'
                  : 'Shubham Karoti Kalyanam — May gentle light and peace fill your home.'}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Date stepper around the city, in one row; "back to today" appears only when needed */}
      <div className="space-y-2">
        <div className="flex items-stretch gap-2">
          <button
            type="button"
            onClick={() => onShiftDate(-1)}
            className="inline-flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center gap-1 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--gold)] active:scale-[0.98] sm:px-3.5"
            aria-label={dict.prevDay}
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            <span className="hidden sm:inline">{dict.prevDay}</span>
          </button>

          <div className="min-w-0 flex-1">
            <CityPicker
              value={activeCity.id}
              lang={state.lang}
              onChange={onQuickCityChange}
              ariaLabel={dict.cityLabel}
              fullWidth
            />
          </div>

          <button
            type="button"
            onClick={() => onShiftDate(1)}
            className="inline-flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center gap-1 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--gold)] active:scale-[0.98] sm:px-3.5"
            aria-label={dict.nextDay}
          >
            <span className="hidden sm:inline">{dict.nextDay}</span>
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {!isViewingActualToday && (
          <button
            type="button"
            onClick={() => onShiftDate('today')}
            className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[var(--accent)] px-4 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-bright)] active:scale-[0.98]"
          >
            {hi ? 'आज की तारीख पर लौटें' : 'Back to today'}
          </button>
        )}
      </div>

      {/* ===================================================================
       * 2. PRINTED-ALMANAC STYLE TODAY'S PANCHANG CARD
       * =================================================================== */}
      <ManuscriptCard as="article" highlighted>
        {/* Decorative Printed Almanac Header Band */}
        <div className="border-b border-[var(--gold)]/60 pb-4 text-center sm:text-left">
          <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[var(--accent)]">
                ॐ · {panchangEyebrow} · {hi ? activeCity.hi : activeCity.en}
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                {formatHumanDate(viewDate, state.lang)}
              </h2>
            </div>
            <div className="text-center sm:text-right">
              <p className="font-display text-lg font-bold text-[var(--primary)] tabular-nums">
                {monthName} · {pakshaLabel}
              </p>
              <p className="text-xs text-[var(--text-muted)] tabular-nums">
                {dict.vikramSamvat} {panchang.vikramSamvat}
                {panchang.isAdhikMaas ? ` · ${dict.adhikMaasLabel}` : ''}
              </p>
            </div>
          </div>
          <p className="mt-2 text-xs text-[var(--text-soft)]">
            {traditionName} · {dict.ayanamsaShort}
          </p>
        </div>

        {/* Almanac Grid — Compact 2-Column Mobile / 3-Column Desktop Layout */}
        <dl className="mt-1 grid grid-cols-2 gap-x-4 sm:gap-x-8 lg:grid-cols-3">
          <div className="border-b border-[var(--border)] py-3.5 sm:py-4">
            <dt className="text-xs font-semibold text-[var(--gold)]">{dict.tithi}</dt>
            <dd className="font-display mt-1 text-lg font-bold leading-snug text-[var(--text)] sm:text-xl">
              {pakshaLabel} {tithiName}
            </dd>
            <dd className="mt-0.5 text-xs text-[var(--text-muted)] tabular-nums">
              {dict.endsAt}: {formatIstMinutes(panchang.tithiEndMin, state.lang)}
            </dd>
          </div>

          <div className="border-b border-[var(--border)] py-3.5 sm:py-4">
            <dt className="text-xs font-semibold text-[var(--gold)]">{dict.nakshatra}</dt>
            <dd className="font-display mt-1 text-lg font-bold leading-snug text-[var(--text)] sm:text-xl">
              {nakName}
            </dd>
            <dd className="mt-0.5 text-xs text-[var(--text-muted)] tabular-nums">
              {dict.endsAt}: {formatIstMinutes(panchang.nakshatraEndMin, state.lang)}
            </dd>
          </div>

          <div className="border-b border-[var(--border)] py-3.5 sm:py-4">
            <dt className="text-xs font-semibold text-[var(--gold)]">{dict.yoga}</dt>
            <dd className="font-display mt-1 text-lg font-bold leading-snug text-[var(--text)] sm:text-xl">
              {yogaName}
            </dd>
            <dd className="mt-0.5 text-xs text-[var(--text-muted)] tabular-nums">
              {dict.endsAt}: {formatIstMinutes(panchang.yogaEndMin, state.lang)}
            </dd>
          </div>

          <div className="border-b border-[var(--border)] py-3.5 sm:py-4 lg:border-b-0">
            <dt className="text-xs font-semibold text-[var(--gold)]">{dict.karana}</dt>
            <dd className="font-display mt-1 text-lg font-bold leading-snug text-[var(--text)] sm:text-xl">
              {karanaName}
            </dd>
            <dd className="mt-0.5 text-xs text-[var(--text-muted)] tabular-nums">
              {dict.endsAt}: {formatIstMinutes(panchang.karanaEndMin, state.lang)}
            </dd>
          </div>

          <div className="py-3.5 sm:py-4">
            <dt className="text-xs font-semibold text-[var(--tulsi)]">
              {dict.sunrise} / {dict.sunset}
            </dt>
            <dd className="font-display mt-1 text-lg font-bold leading-snug text-[var(--text)] tabular-nums sm:text-xl">
              {formatIstMinutes(panchang.sunriseMin, state.lang)} ·{' '}
              {formatIstMinutes(panchang.sunsetMin, state.lang)}
            </dd>
            <dd className="mt-0.5 text-xs text-[var(--text-muted)] tabular-nums">
              {activeCity.lat.toFixed(2)}°N, {activeCity.lon.toFixed(2)}°E (IST)
            </dd>
          </div>

          <div className="py-3.5 sm:py-4">
            <dt className="text-xs font-semibold text-[var(--warn)]">{dict.rahuKaal}</dt>
            <dd className="font-display mt-1 text-lg font-bold leading-snug text-[var(--text)] tabular-nums sm:text-xl">
              {formatIstMinutes(panchang.rahuStart, state.lang)} –{' '}
              {formatIstMinutes(panchang.rahuEnd, state.lang)}
            </dd>
            <dd className="mt-0.5 text-xs text-[var(--text-muted)] tabular-nums">
              {dict.abhijit}: {formatIstMinutes(panchang.abhijitStart, state.lang)} –{' '}
              {formatIstMinutes(panchang.abhijitEnd, state.lang)}
              {panchang.weekday === 3 ? ` (${dict.abhijitWedNote})` : ''}
            </dd>
          </div>
        </dl>

        {/* Expandable Astronomical Workings */}
        <div className="mt-2 border-t border-dashed border-[var(--border-strong)] pt-3">
          <button
            type="button"
            onClick={() => setShowPanchangWork((v) => !v)}
            aria-expanded={showPanchangWork}
            className="flex min-h-[44px] w-full items-center justify-between text-left text-sm font-semibold text-[var(--primary)]"
          >
            <span>{dict.howCalculated}</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-150 ${
                showPanchangWork ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
          {showPanchangWork && (
            <div className="mt-2 space-y-2 rounded-xl bg-[var(--bg-subtle)] p-4 text-sm text-[var(--text-muted)]">
              <p>
                {hi
                  ? `यह पंचांग ${activeCity.hi} के स्थानीय सूर्योदय (${formatIstMinutes(
                      panchang.sunriseMin,
                      state.lang
                    )}) पर उदया तिथि नियम और ${traditionName} परंपरा से निकाला गया है।`
                  : `Calculated at local sunrise (${formatIstMinutes(
                      panchang.sunriseMin,
                      state.lang
                    )} IST) for ${activeCity.en} using Udaya Tithi and ${traditionName} month naming.`}
              </p>
              <p className="font-mono text-xs text-[var(--text)] tabular-nums">
                Lahiri Ayanamsa: {panchang.ayanamsa.toFixed(3)}° · Sidereal Sun:{' '}
                {panchang.sunSid.toFixed(2)}° · Sidereal Moon: {panchang.moonSid.toFixed(2)}° ·
                Elongation: {panchang.elong.toFixed(2)}°
              </p>
              <p className="text-xs text-[var(--text-soft)]">
                {hi
                  ? 'तिथि = (चंद्र − सूर्य) ÷ 12° · नक्षत्र = निरयण चंद्र ÷ 13°20′ · योग = (निरयण सूर्य + चंद्र) ÷ 13°20′ · राहु काल = दिनमान का 1/8 भाग।'
                  : 'Tithi = (Moon − Sun) ÷ 12° · Nakshatra = Sidereal Moon ÷ 13°20′ · Yoga = (Sidereal Sun + Moon) ÷ 13°20′ · Rahu Kaal = 1/8th of daytime duration by weekday.'}
              </p>
            </div>
          )}
        </div>

        {/* Almanac Actions */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
          <button
            type="button"
            onClick={handleSharePanchang}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-bright)] whitespace-nowrap shrink-0"
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
            <span>{dict.shareCard}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              onOpenReport(
                `Panchang (${activeCity.en}, ${toIsoDate(viewDate)}, ${
                  state.tradition
                })`
              )
            }
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 text-sm font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text)] whitespace-nowrap shrink-0"
          >
            <Flag className="h-4 w-4" aria-hidden="true" />
            <span>{dict.reportError}</span>
          </button>
        </div>
      </ManuscriptCard>

      {/* ===================================================================
       * 3. FESTIVAL STRIP (this day's festival, or the next one)
       * =================================================================== */}
      {shownFest && (
        <section className="rounded-2xl border border-[var(--gold)] bg-gradient-to-r from-[var(--primary)] to-[#8E202B] p-4 text-[#FFF8EA] shadow-[0_10px_28px_-14px_rgba(116,22,33,0.45)] sm:p-6 dark:from-[#1B2549] dark:to-[#281E44]">
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#F2CF7C]/60 bg-black/20 sm:h-14 sm:w-14">
              {todayFest ? (
                <KalashIcon className="h-8 w-8 text-[#F2CF7C]" />
              ) : (
                <LotusIcon className="h-8 w-8 text-[#F2CF7C]" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-wide text-[#F5D383]">
                {todayFest
                  ? isViewingActualToday
                    ? dict.festivalToday
                    : dict.festivalOnDay
                  : dict.upcomingTitle}
              </p>
              <h2 className="mt-0.5 font-display text-2xl font-bold leading-tight text-[#FFF9EE]">
                {hi ? shownFest.hi : shownFest.en}
              </h2>
              {!todayFest && upcomingFest && (
                <p className="mt-1 text-sm font-semibold text-[#F5D383] tabular-nums">
                  {[formatHumanDate(upcomingFest.date, state.lang), countdown(upcomingFest.date)]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              )}
            </div>
          </div>

          <p className="mt-3 text-sm text-[#EFE1C6]">{hi ? shownFest.hiDesc : shownFest.enDesc}</p>
          <p className="mt-2 text-xs text-[#EAD8BE] tabular-nums">
            {formatTithiSpan(shownFest, state.lang)}
          </p>
          {observances.length > 1 && (
            <p className="mt-2 text-sm text-[#FFF9EE]">
              {dict.alsoToday}:{' '}
              {observances
                .slice(1)
                .map((o) => (hi ? o.hi : o.en))
                .join(', ')}
            </p>
          )}

          <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 border-t border-[#F2CF7C]/25 pt-1.5">
            {laterFest && (
              <p className="py-1.5 text-sm text-[#FFF9EE] tabular-nums">
                <span className="text-[#F5D383]">{dict.nextMajorTitle}:</span>{' '}
                {hi ? laterFest.fest.hi : laterFest.fest.en},{' '}
                {formatShortDate(laterFest.date, state.lang)}
              </p>
            )}
            <button
              type="button"
              onClick={() =>
                onOpenReport(
                  todayFest
                    ? `Festival on ${toIsoDate(viewDate)}: ${todayFest.en}`
                    : `Upcoming Festival: ${upcomingFest?.fest.en ?? ''}, ${
                        upcomingFest ? toIsoDate(upcomingFest.date) : ''
                      }`
                )
              }
              className="inline-flex min-h-[44px] items-center gap-1 text-xs font-medium text-[#EAD8BE] hover:text-white"
            >
              <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{dict.reportError}</span>
            </button>
          </div>
        </section>
      )}

      <MarigoldDivider />

      {/* ===================================================================
       * 3. TODAY'S DARSHAN & SUBHASHIT OF THE DAY
       * =================================================================== */}
      <RevealSection>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch">
          {/* Today's Darshan Card */}
          <ManuscriptCard className="flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[var(--accent)]">
                    {isViewingActualToday
                      ? hi
                        ? 'आज का दर्शन'
                        : "Today's Darshan"
                      : hi
                        ? 'दर्शन'
                        : 'Darshan'}{' '}
                    ·{' '}
                    {dict.weekdaysFull[panchang.weekday]}
                  </p>
                  <h2 className="mt-1 text-2xl font-bold">
                    {hi ? darshan.deityHi : darshan.deityEn}
                  </h2>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--gold)]/70 bg-[var(--gold-soft)]">
                  {renderDarshanIcon()}
                </div>
              </div>

              <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
                {hi ? darshan.lineHi : darshan.lineEn}
              </p>
            </div>

            <div className="mt-5 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/80 p-4">
              <p className="font-display text-xl font-bold text-[var(--primary)]">
                {darshan.mantraDeva}
              </p>
              <p className="mt-0.5 text-sm italic text-[var(--text-muted)]">
                {darshan.mantraTranslit}
              </p>
              <p className="mt-2 text-sm text-[var(--text)]">
                {hi ? darshan.meaningHi : darshan.meaningEn}
              </p>
            </div>
          </ManuscriptCard>

          {/* Subhashit of the Day */}
          <ManuscriptCard className="flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[var(--accent)]">
                    {hi ? 'आज का सुभाषित' : 'Subhashit of the Day'}
                  </p>
                  <h2 className="mt-1 text-2xl font-bold">
                    {hi ? 'संस्कृत सूक्ति' : 'Classical Sanskrit Verse'}
                  </h2>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--gold)]/70 bg-[var(--gold-soft)]">
                  <LotusIcon className="h-7 w-7 text-[var(--gold)]" />
                </div>
              </div>

              <blockquote className="mt-4 whitespace-pre-line border-y border-[var(--border)] py-4 font-display text-xl font-semibold leading-relaxed text-[var(--primary)]">
                {subhashit.sanskrit}
              </blockquote>

              <p className="mt-3 whitespace-pre-line text-sm italic text-[var(--text-soft)]">
                {subhashit.translit}
              </p>
              <p className="mt-3 text-base leading-relaxed text-[var(--text)]">
                {hi ? subhashit.hi : subhashit.en}
              </p>
            </div>

            <p className="mt-4 border-t border-[var(--border)] pt-3 text-xs font-medium text-[var(--text-soft)]">
              {hi ? subhashit.sourceHi : subhashit.sourceEn}
            </p>
          </ManuscriptCard>
        </div>
      </RevealSection>

      <LotusVineDivider />

      {/* ===================================================================
       * 4. NUMBER OF THE DAY + FAMILY BIRTHDAY REMINDER
       * =================================================================== */}
      <RevealSection>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className={soonestBirthday ? 'lg:col-span-7' : 'lg:col-span-12'}>
            {state.profile && personalNum ? (
              <ManuscriptCard>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[var(--accent)]">
                      {dict.personalDayTitle} · {state.profile.name}
                    </p>
                    <h2 className="mt-1 text-2xl font-bold">
                      {hi
                        ? NUMBER_GUIDE[personalNum.personalDay].hiTitle
                        : NUMBER_GUIDE[personalNum.personalDay].enTitle}
                    </h2>
                    <p className="mt-0.5 text-xs text-[var(--text-soft)]">
                      {dict.planet}:{' '}
                      {hi
                        ? NUMBER_GUIDE[personalNum.personalDay].hiPlanet
                        : NUMBER_GUIDE[personalNum.personalDay].enPlanet}
                    </p>
                  </div>
                  <div
                    className="font-display flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl border border-[var(--gold)] bg-[var(--primary)] text-2xl font-bold text-white tabular-nums"
                    aria-label={`Personal day number ${personalNum.personalDay}`}
                  >
                    {personalNum.personalDay}
                  </div>
                </div>

                <p className="mt-3 text-base leading-relaxed text-[var(--text)]">
                  {hi
                    ? NUMBER_GUIDE[personalNum.personalDay].hiDayLine
                    : NUMBER_GUIDE[personalNum.personalDay].enDayLine}
                </p>

                <div className="mt-3 border-t border-dashed border-[var(--border)] pt-2">
                  <button
                    type="button"
                    onClick={() => setShowPersonalWork((v) => !v)}
                    aria-expanded={showPersonalWork}
                    className="flex min-h-[44px] w-full items-center justify-between text-xs font-semibold text-[var(--primary)]"
                  >
                    <span>{dict.howCalculated}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-150 ${
                        showPersonalWork ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {showPersonalWork && (
                    <div className="mt-1.5 space-y-1 rounded-xl bg-[var(--bg-subtle)] p-3 text-xs text-[var(--text-muted)] tabular-nums">
                      <p>
                        <strong className="text-[var(--text)]">{dict.personalYear}:</strong>{' '}
                        {personalNum.pyWorking}
                      </p>
                      <p>
                        <strong className="text-[var(--text)]">{dict.personalDayTitle}:</strong>{' '}
                        {personalNum.pdWorking}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('numerology')}
                      className="inline-flex min-h-[44px] items-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3.5 text-sm font-medium text-[var(--text)] hover:border-[var(--gold)] whitespace-nowrap"
                    >
                      {dict.viewFullChart}
                    </button>
                    <button
                      type="button"
                      onClick={handleSharePersonalDay}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 text-sm font-semibold text-[var(--accent)] hover:bg-[var(--accent-soft)] whitespace-nowrap"
                    >
                      <Share2 className="h-4 w-4" aria-hidden="true" />
                      <span>{dict.shareCard}</span>
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenReport(`Personal Day Number (${personalNum.personalDay})`)
                    }
                    className="inline-flex min-h-[44px] items-center gap-1 px-2 text-xs font-medium text-[var(--text-soft)] hover:text-[var(--text)]"
                  >
                    <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{dict.reportError}</span>
                  </button>
                </div>
              </ManuscriptCard>
            ) : (
              <ManuscriptCard>
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs font-semibold text-[var(--accent)]">
                      {dict.personalDayTitle}
                    </p>
                    <h2 className="mt-1 text-2xl font-bold">{dict.personalDayEmptyTitle}</h2>
                    <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-muted)]">
                      {dict.personalDayEmptyDesc}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenProfile}
                    className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-bright)] whitespace-nowrap"
                  >
                    <UserPlus className="h-4 w-4" aria-hidden="true" />
                    <span>{dict.setupProfileBtn}</span>
                  </button>
                </div>
              </ManuscriptCard>
            )}
          </div>

          {soonestBirthday && soonestBirthday.bday && (
            <div className="lg:col-span-5">
              <ManuscriptCard highlighted className="h-full bg-[var(--gold-soft)]/70">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[var(--gold)]">
                      {dict.birthdayAlertTitle} ·{' '}
                      {interpolate(dict.turnsAge, { age: soonestBirthday.bday.turningAge })}
                    </p>
                    <h2 className="mt-1 text-2xl font-bold">
                      {soonestBirthday.bday.diffDays === 0
                        ? interpolate(dict.birthdayToday, { name: soonestBirthday.member.name })
                        : soonestBirthday.bday.diffDays === 1
                          ? interpolate(dict.birthdayTomorrow, {
                              name: soonestBirthday.member.name,
                            })
                          : interpolate(dict.birthdayInDays, {
                              name: soonestBirthday.member.name,
                              n: soonestBirthday.bday.diffDays,
                            })}
                    </h2>
                    <p className="mt-2 text-sm text-[var(--text-muted)] tabular-nums">
                      {formatShortDate(soonestBirthday.bday.nextBday, state.lang)} ·{' '}
                      {dict.relations[soonestBirthday.member.relation]}
                    </p>
                  </div>
                  <KalashIcon className="h-9 w-9 shrink-0 text-[var(--gold)]" />
                </div>
              </ManuscriptCard>
            </div>
          )}
        </div>
      </RevealSection>

      <PaisleyDivider />

      {/* ===================================================================
       * 6. FULL-BLEED ILLUSTRATED EXPLORE GRID (Numbers · Muhurat · Family · Guide)
       * =================================================================== */}
      <RevealSection>
        <div>
          <div className="mb-3.5 flex items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[var(--accent)]">
                ॐ · {hi ? 'पंचदीप सेवाएं' : 'Explore Panchdeep'}
              </p>
              <h2 className="mt-0.5 text-2xl font-bold">
                {hi ? 'अंक, मुहूर्त, परिवार और मार्गदर्शन' : 'Numbers, Muhurat, Family & Guide'}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            <button
              type="button"
              onClick={() => onNavigate('numerology')}
              className="group relative isolate flex min-h-[164px] flex-col justify-end overflow-hidden rounded-2xl border border-[var(--gold)]/85 bg-[#460B13] text-left shadow-[0_10px_24px_-14px_rgba(62,14,19,0.55)] transition-transform active:scale-[0.98] sm:min-h-[234px]"
            >
              <NumbersGridArt className="absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-105" />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#19060A]/94 via-[#19060A]/58 to-[#19060A]/12"
                aria-hidden="true"
              />
              <div className="relative z-10 p-3.5 sm:p-4">
                <h3 className="font-display text-base font-bold leading-snug text-[#FFF9EE] sm:text-lg">
                  {hi ? 'नवग्रह व अंक चार्ट' : 'Numbers & Navagraha'}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#EFE1C6]">
                  {hi
                    ? 'मूलांक, नवग्रह चक्र और लो शू ग्रिड'
                    : '9-planet ring, Mulank & Lo Shu grid'}
                </p>
                <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#F6D68A]">
                  <span>{hi ? 'खोलें' : 'Explore'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('muhurat')}
              className="group relative isolate flex min-h-[164px] flex-col justify-end overflow-hidden rounded-2xl border border-[var(--gold)]/85 bg-[#4F111A] text-left shadow-[0_10px_24px_-14px_rgba(62,14,19,0.55)] transition-transform active:scale-[0.98] sm:min-h-[234px]"
            >
              <MuhuratGridArt className="absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-105" />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C070C]/94 via-[#1C070C]/58 to-[#1C070C]/12"
                aria-hidden="true"
              />
              <div className="relative z-10 p-3.5 sm:p-4">
                <h3 className="font-display text-base font-bold leading-snug text-[#FFF9EE] sm:text-lg">
                  {dict.muhuratTitle}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#EFE1C6]">
                  {hi
                    ? 'विवाह, गृह प्रवेश, वाहन और यात्रा'
                    : 'Guided dates for ceremonies & travel'}
                </p>
                <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#F6D68A]">
                  <span>{hi ? 'तारीखें देखें' : 'Find dates'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('family')}
              className="group relative isolate flex min-h-[164px] flex-col justify-end overflow-hidden rounded-2xl border border-[var(--gold)]/85 bg-[#1B3A2C] text-left shadow-[0_10px_24px_-14px_rgba(27,58,44,0.55)] transition-transform active:scale-[0.98] sm:min-h-[234px]"
            >
              <FamilyGridArt className="absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-105" />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1E17]/94 via-[#0D1E17]/58 to-[#0D1E17]/12"
                aria-hidden="true"
              />
              <div className="relative z-10 p-3.5 sm:p-4">
                <h3 className="font-display text-base font-bold leading-snug text-[#FFF9EE] sm:text-lg">
                  {dict.familyTitle}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#E4EFE8]">
                  {hi
                    ? 'जन्मदिन की याद और पारिवारिक अंक'
                    : 'Birthdays, charts & pair view'}
                </p>
                <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#F6D68A]">
                  <span>{hi ? 'परिवार देखें' : 'Open circle'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('guide')}
              className="group relative isolate flex min-h-[164px] flex-col justify-end overflow-hidden rounded-2xl border border-[var(--gold)]/85 bg-[#141D3B] text-left shadow-[0_10px_24px_-14px_rgba(20,29,59,0.55)] transition-transform active:scale-[0.98] sm:min-h-[234px]"
            >
              <GuideGridArt className="absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-105" />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1022]/94 via-[#0B1022]/58 to-[#0B1022]/12"
                aria-hidden="true"
              />
              <div className="relative z-10 p-3.5 sm:p-4">
                <h3 className="font-display text-base font-bold leading-snug text-[#FFF9EE] sm:text-lg">
                  {hi ? 'गणना और परंपरा' : 'Method & Guide'}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#E3E7F5]">
                  {hi
                    ? 'लाहिड़ी अयनांश, परंपरा और गोपनीयता'
                    : 'Lahiri astronomy, tradition & privacy'}
                </p>
                <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#F6D68A]">
                  <span>{hi ? 'जानें' : 'Read guide'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          </div>
        </div>
      </RevealSection>

      <MarigoldDivider />

      {/* ===================================================================
       * 7. VERIFIED ONLINE PUJA & SANKALP SEVA (Rudrabhishek · Satyanarayan)
       * =================================================================== */}
      <RevealSection>
        <section className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-[var(--accent)]">
                ॐ · {hi ? 'ऑनलाइन संकल्प पूजा सेवा' : 'Online Puja & Sankalp'}
              </p>
              <h2 className="mt-0.5 text-2xl font-bold">
                {hi
                  ? 'रुद्राभिषेक एवं श्री सत्यनारायण पूजा'
                  : 'Rudrabhishek & Shri Satyanarayan Puja'}
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-[var(--text-muted)]">
                {hi
                  ? 'भारत और प्रवासी (NRI) परिवारों के लिए पारदर्शी वैदिक पूजा — व्यक्तिगत नाम व गोत्र संकल्प, वीडियो और सरल मंत्रार्थ सहित। कोई डर या छिपा शुल्क नहीं।'
                  : 'Authentic Vedic pujas for families in India & NRIs worldwide — personal Name & Gotra Sankalp, recorded video, and plain-language meaning. Transparent, calm, and never fear-based.'}
              </p>
            </div>

            <div
              role="group"
              aria-label={hi ? 'मुद्रा चुनें' : 'Select currency'}
              className="inline-grid shrink-0 grid-cols-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-1"
            >
              <button
                type="button"
                onClick={() => setPujaCurrency('INR')}
                aria-pressed={pujaCurrency === 'INR'}
                className={`min-h-[44px] rounded-lg px-3.5 text-xs font-semibold transition-colors sm:text-sm ${
                  pujaCurrency === 'INR'
                    ? 'bg-[var(--primary)] text-white'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                India · ₹7,999
              </button>
              <button
                type="button"
                onClick={() => setPujaCurrency('USD')}
                aria-pressed={pujaCurrency === 'USD'}
                className={`min-h-[44px] rounded-lg px-3.5 text-xs font-semibold transition-colors sm:text-sm ${
                  pujaCurrency === 'USD'
                    ? 'bg-[var(--primary)] text-white'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                NRI · $99 USD
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {(['rudrabhishek', 'satyanarayan'] as PujaServiceId[]).map((id) => {
              const puja = PUJA_CATALOG[id];
              const price = pujaCurrency === 'INR' ? puja.inrPrice : puja.usdPrice;
              const includes = hi ? puja.hiIncludes : puja.enIncludes;
              return (
                <ManuscriptCard key={id} highlighted className="flex flex-col justify-between">
                  <div>
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                      <div className="flex items-start gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--gold)]/70 bg-[var(--gold-soft)]">
                          {id === 'rudrabhishek' ? (
                            <OmIcon className="text-2xl text-[var(--primary)]" />
                          ) : (
                            <KalashIcon className="h-7 w-7 text-[var(--gold)]" />
                          )}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[var(--accent)]">
                            {hi ? puja.hiDeity : puja.enDeity}
                          </p>
                          <h3 className="mt-0.5 text-xl font-bold leading-snug">
                            {hi ? puja.hiTitle : puja.enTitle}
                          </h3>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-baseline gap-2 sm:block sm:text-right">
                        <p className="font-display text-2xl font-bold text-[var(--primary)] tabular-nums">
                          {price}
                        </p>
                        <p className="text-xs text-[var(--text-soft)]">
                          {pujaCurrency === 'INR'
                            ? hi
                              ? 'भारत दक्षिणा'
                              : 'India Dakshina'
                            : hi
                              ? 'प्रवासी / वैश्विक'
                              : 'NRI / Global'}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                      {hi ? puja.hiDesc : puja.enDesc}
                    </p>

                    <ul className="mt-3.5 space-y-1.5 border-t border-[var(--border)] pt-3">
                      {includes.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-sm text-[var(--text)]"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--tulsi)]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5">
                    <span className="text-xs text-[var(--text-soft)]">
                      {hi
                        ? 'पहले तारीख और पंडित जी की पुष्टि, कोई अग्रिम शुल्क नहीं'
                        : 'Date and pandit confirmed first, no upfront fee'}
                    </span>
                    <div className="flex w-full items-center gap-2 sm:w-auto">
                      <a
                        href={`mailto:${PUJA_INQUIRY_EMAIL}?subject=${encodeURIComponent(
                          `Panchdeep Puja Inquiry: ${puja.enTitle} (${price})`
                        )}`}
                        onClick={() =>
                          trackEvent('puja_email_clicked', { puja: id, currency: pujaCurrency })
                        }
                        className="inline-flex min-h-[48px] items-center gap-1.5 whitespace-nowrap rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--gold)] active:scale-[0.98]"
                      >
                        <Mail className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                        <span>{hi ? 'ईमेल करें' : 'Email'}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => onOpenPuja(id, pujaCurrency)}
                        className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[var(--accent)] px-3 py-2 sm:flex-none sm:px-4 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-bright)] active:scale-[0.98]"
                      >
                        <span>{hi ? 'संकल्प पूजा बुक करें' : 'Book Sankalp Puja'}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </ManuscriptCard>
              );
            })}
          </div>

          {/* Daily Panchang & Ekadashi Alerts WhatsApp Community Card */}
          <div className="rounded-2xl border border-[var(--gold)]/85 bg-gradient-to-r from-[#1A3B2B] via-[#214B37] to-[#173325] p-5 text-[#F6FBF8] shadow-[0_10px_28px_-14px_rgba(20,54,39,0.5)] sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#F2CF7C]/55 bg-black/20">
                  <MessageCircle className="h-6 w-6 text-[#F5D383]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#F5D383]">
                    {hi ? 'पंचदीप WhatsApp परिवार' : 'Panchdeep WhatsApp Community'}
                  </p>
                  <h3 className="mt-0.5 font-display text-xl font-bold text-white sm:text-2xl">
                    {hi
                      ? 'रोज़ सुबह पंचांग, एकादशी और त्योहार की याद पाएं'
                      : 'Get Daily Panchang, Ekadashi & Festival Alerts'}
                  </h3>
                  <p className="mt-1 max-w-2xl text-sm text-[#D8EBE1]">
                    {hi
                      ? 'हमारे शांत, निःशुल्क WhatsApp समूह से जुड़ें — सुबह का पंचांग और आगामी व्रत-त्योहार। कोई स्पैम नहीं।'
                      : 'Join our calm, free WhatsApp community for morning Tithi reminders, and upcoming Ekadashi & festival alerts. Zero spam.'}
                  </p>
                </div>
              </div>

              <a
                href={WHATSAPP_COMMUNITY_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_community_clicked')}
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F5D383] px-5 py-2.5 text-sm font-bold text-[#1A0D0A] transition-colors hover:bg-[#FCE2A4] active:scale-[0.98] whitespace-nowrap"
              >
                <span>{hi ? 'WhatsApp समूह से जुड़ें' : 'Join WhatsApp Community'}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </RevealSection>

      <LotusVineDivider />

      {/* ===================================================================
       * 7. "DID YOU KNOW?" (MYTH VS. FACT) + TRUST PROMISE
       * =================================================================== */}
      <RevealSection>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <ManuscriptCard className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-semibold text-[var(--tulsi)]">
                {hi ? 'क्या आप जानते हैं?' : 'Did You Know?'} · {dict.mythVsFact}
              </p>
              <h2 className="mt-1 text-xl font-bold">
                {hi ? dailyMyth.hiTitle : dailyMyth.enTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {hi ? dailyMyth.hiBody : dailyMyth.enBody}
              </p>
            </div>
            <p className="mt-3 border-t border-[var(--border)] pt-2.5 text-xs text-[var(--text-soft)]">
              {hi ? dailyMythSource.hi : dailyMythSource.en}
            </p>
          </ManuscriptCard>

          <ManuscriptCard className="flex flex-col justify-between bg-[var(--bg-subtle)]/70 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold text-[var(--gold)]">
                {hi ? 'हमारा संकल्प' : 'Our Promise'}
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-[var(--primary)]">
                {hi
                  ? 'सच्ची गणना · कोई भय नहीं · केवल आपके फोन में'
                  : 'Honest Calculations · Never Fear-Based · Private'}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {hi
                  ? 'हर तिथि, नक्षत्र और अंक के साथ हम गणना की विधि बताते हैं—बिना किसी महंगे उपाय या डराने वाली भविष्यवाणी के।'
                  : 'Every Tithi, Nakshatra, and number shows how it was calculated—like a knowledgeable family elder, with zero remedy sales or doom predictions.'}
              </p>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onShareAppLink}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-bright)] active:scale-[0.98]"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
                <span>{hi ? 'परिवार के साथ साझा करें' : 'Share with family'}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('guide')}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:underline"
              >
                <span>{dict.guideTitle}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </ManuscriptCard>
        </div>
      </RevealSection>

      <TraditionNote lang={state.lang} tradition={state.tradition} />
    </div>
  );
}
