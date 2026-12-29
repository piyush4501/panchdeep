import { useMemo, useRef, useState } from 'react';
import { AlertTriangle, ChevronDown, Flag } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import { getCityById } from '../lib/cities';
import {
  computeDailyPanchang,
  evaluateMuhuratDay,
  formatIstMinutes,
  type MuhuratEventKey,
} from '../lib/panchang';
import type { AppState } from '../lib/storage';
import { getDict, NAKSHATRA_NAMES, TITHI_NAMES } from '../lib/translations';
import {
  KalashIcon,
  ManuscriptCard,
  MarigoldDivider,
  OmIcon,
  TraditionNote,
} from './HeritageArt';
import { CityPicker } from './CityPicker';

interface MuhuratScreenProps {
  state: AppState;
  onOpenReport: (contextLabel: string) => void;
}

export function MuhuratScreen({ state, onOpenReport }: MuhuratScreenProps) {
  const dict = getDict(state.lang);
  const hi = state.lang === 'hi';
  const li = hi ? 1 : 0;

  const now = new Date();
  const [eventKey, setEventKey] = useState<MuhuratEventKey>('griha');
  const [year, setYear] = useState<number>(now.getFullYear());
  const [month, setMonth] = useState<number>(now.getMonth() + 1);
  const [cityId, setCityId] = useState<string>(state.profile?.cityId || state.cityId);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const city = getCityById(cityId);

  const monthOptions = useMemo(() => {
    const opts: { y: number; m: number; label: string }[] = [];
    for (let i = 0; i < 12; i++) {
      const dt = new Date(now.getFullYear(), now.getMonth() + i, 1);
      opts.push({
        y: dt.getFullYear(),
        m: dt.getMonth() + 1,
        label: `${dict.monthsGreg[dt.getMonth()]} ${dt.getFullYear()}`,
      });
    }
    return opts;
  }, [dict.monthsGreg, now.getFullYear(), now.getMonth()]);

  const monthData = useMemo(() => {
    const daysInMonth = new Date(year, month, 0).getDate();
    const firstWeekday = new Date(year, month - 1, 1).getDay();
    const days = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const panchang = computeDailyPanchang(year, month, d, city);
      const evaluation = evaluateMuhuratDay(panchang, eventKey, state.lang);
      days.push({ d, panchang, evaluation });
    }
    return { firstWeekday, days };
  }, [year, month, city, eventKey, state.lang]);

  // In the current month, days that are already over are not offered
  const isCurrentMonth = year === now.getFullYear() && month === now.getMonth() + 1;
  const firstOpenDay = isCurrentMonth ? now.getDate() : 1;

  const shortlist = useMemo(
    () => monthData.days.filter((x) => x.evaluation.rating === 'good' && x.d >= firstOpenDay),
    [monthData.days, firstOpenDay]
  );

  const activeDayObj =
    monthData.days.find((x) => x.d === selectedDay) ?? shortlist[0] ?? monthData.days[firstOpenDay - 1];

  const detailsRef = useRef<HTMLDivElement | null>(null);
  const handleShortlistPick = (d: number) => {
    setSelectedDay(d);
    // On a phone the details sit above the list, out of view
    if (window.matchMedia('(max-width: 1023px)').matches) {
      detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const traditionName =
    state.tradition === 'amant' ? dict.traditionAmant : dict.traditionPurnimant;

  const handleEventChange = (next: MuhuratEventKey) => {
    setEventKey(next);
    setSelectedDay(null);
    trackEvent('muhurat_searched', { event: next, year, month, cityId });
  };

  const handleMonthChange = (val: string) => {
    const [yStr, mStr] = val.split('-');
    const ny = Number(yStr);
    const nm = Number(mStr);
    setYear(ny);
    setMonth(nm);
    setSelectedDay(null);
    trackEvent('muhurat_searched', { event: eventKey, year: ny, month: nm, cityId });
  };

  const handleCityChange = (nextCityId: string) => {
    setCityId(nextCityId);
    trackEvent('muhurat_searched', { event: eventKey, year, month, cityId: nextCityId });
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
          <OmIcon className="text-sm text-[var(--gold)]" />
          <span>{hi ? 'शुभ मुहूर्त मार्गदर्शन' : 'Shubh Muhurat Guidance'}</span>
        </p>
        <h1 className="mt-0.5 text-3xl font-bold sm:text-4xl">{dict.muhuratTitle}</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">{dict.muhuratSubtitle}</p>
      </div>

      {/* Prominent Honest Pandit Disclaimer */}
      <aside
        role="note"
        className="rounded-2xl border border-[var(--warn)] bg-[var(--warn-bg)] px-4 pb-1.5 pt-3.5 sm:p-5"
      >
        <div className="flex items-start gap-3">
          <AlertTriangle
            className="mt-0.5 h-5 w-5 shrink-0 text-[var(--warn)]"
            aria-hidden="true"
          />
          <div>
            <h2 className="font-sans text-base font-bold text-[var(--text)]">
              {dict.muhuratDisclaimerTitle}
            </h2>
            <details className="group">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-[var(--primary)] [&::-webkit-details-marker]:hidden">
                <span>{hi ? 'क्या जांचा जाता है और क्या नहीं' : 'What is and is not checked'}</span>
                <ChevronDown
                  className="h-4 w-4 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="text-sm text-[var(--text-muted)]">{dict.muhuratDisclaimerBody}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--text-muted)]">
                {dict.muhuratNotChecked.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
          </div>
        </div>
      </aside>

      {/* Guided Controls */}
      <ManuscriptCard>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-[var(--text)]">
              {dict.chooseEvent}
            </span>
            <select
              value={eventKey}
              onChange={(e) => handleEventChange(e.target.value as MuhuratEventKey)}
              className="min-h-[46px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 text-base text-[var(--text)] sm:text-sm"
            >
              {(Object.entries(dict.events) as [MuhuratEventKey, string][]).map(([k, lbl]) => (
                <option key={k} value={k}>
                  {lbl}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-[var(--text)]">
              {dict.chooseMonth}
            </span>
            <select
              value={`${year}-${month}`}
              onChange={(e) => handleMonthChange(e.target.value)}
              className="min-h-[46px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 text-base text-[var(--text)] sm:text-sm"
            >
              {monthOptions.map((o) => (
                <option key={`${o.y}-${o.m}`} value={`${o.y}-${o.m}`}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>

          <div className="block">
            <span className="mb-1.5 block text-sm font-medium text-[var(--text)]">
              {dict.chooseCity}
            </span>
            <CityPicker
              value={city.id}
              lang={state.lang}
              onChange={handleCityChange}
              ariaLabel={dict.chooseCity}
              fullWidth
            />
          </div>
        </div>
      </ManuscriptCard>

      <MarigoldDivider />

      {/* Calendar + Shortlist Split */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <ManuscriptCard highlighted className="lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-2xl font-bold tabular-nums">
              {dict.monthsGreg[month - 1]} {year}
            </h2>
            <p className="text-xs font-medium text-[var(--text-muted)]">
              <span className="font-semibold text-[var(--good)]">✓ {dict.legendGood}</span>
              {' · '}
              <span className="font-semibold text-[var(--warn)]">~ {dict.legendModerate}</span>
              {' · '}
              <span className="text-[var(--text-soft)]">– {dict.legendAvoid}</span>
            </p>
          </div>

          <div className="mb-2 grid grid-cols-7 gap-1 text-center text-xs font-semibold text-[var(--text-soft)]">
            {dict.weekdaysShort.map((wd) => (
              <div key={wd} className="py-1">
                {wd}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
            {Array.from({ length: monthData.firstWeekday }).map((_, idx) => (
              <div key={`pad-${idx}`} aria-hidden="true" />
            ))}
            {monthData.days.map(({ d, evaluation }) => {
              const isSelected = activeDayObj?.d === d;
              const styleByRating =
                evaluation.rating === 'good'
                  ? 'border-[var(--good)] bg-[var(--good-bg)] text-[var(--good)]'
                  : evaluation.rating === 'moderate'
                    ? 'border-[var(--warn)] bg-[var(--warn-bg)] text-[var(--warn)]'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-soft)]';
              const symbol =
                evaluation.rating === 'good'
                  ? '✓'
                  : evaluation.rating === 'moderate'
                    ? '~'
                    : '–';
              const labelText =
                evaluation.rating === 'good'
                  ? dict.legendGood
                  : evaluation.rating === 'moderate'
                    ? dict.legendModerate
                    : dict.legendAvoid;

              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelectedDay(d)}
                  aria-label={`${d} ${dict.monthsGreg[month - 1]} ${year}: ${labelText}${d < firstOpenDay ? `, ${dict.pastDay}` : ''}`}
                  aria-pressed={isSelected}
                  className={`flex min-h-[48px] flex-col items-center justify-center rounded-xl border text-sm font-semibold transition-transform duration-150 active:scale-95 tabular-nums sm:min-h-[50px] ${styleByRating} ${
                    d < firstOpenDay ? 'opacity-45' : ''
                  } ${
                    isSelected
                      ? 'scale-[1.03] ring-2 ring-[var(--primary)] ring-offset-1 ring-offset-[var(--surface)]'
                      : ''
                  }`}
                >
                  <span>{d}</span>
                  <span className="text-[11px] leading-none" aria-hidden="true">
                    {symbol}
                  </span>
                </button>
              );
            })}
          </div>

          {activeDayObj && (
            <div ref={detailsRef} className="mt-5 border-t border-[var(--border)] pt-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-bold tabular-nums">
                  {dict.selectedDayDetails}: {activeDayObj.d} {dict.monthsGreg[month - 1]} {year}
                </h3>
                <span
                  className={`text-xs font-semibold ${
                    activeDayObj.evaluation.rating === 'good'
                      ? 'text-[var(--good)]'
                      : activeDayObj.evaluation.rating === 'moderate'
                        ? 'text-[var(--warn)]'
                        : 'text-[var(--avoid)]'
                  }`}
                >
                  {activeDayObj.evaluation.rating === 'good'
                    ? `✓ ${dict.legendGood}`
                    : activeDayObj.evaluation.rating === 'moderate'
                      ? `~ ${dict.legendModerate}`
                      : `– ${dict.legendAvoid}`}
                </span>
              </div>

              <p className="mt-1 text-sm text-[var(--text)] tabular-nums">
                {activeDayObj.panchang.isKrishna ? dict.pakshaKrishna : dict.pakshaShukla}{' '}
                {TITHI_NAMES[activeDayObj.panchang.tithiDisplayIdx][li]} ·{' '}
                {NAKSHATRA_NAMES[activeDayObj.panchang.nakshatraNum][li]} · {dict.sunrise}:{' '}
                {formatIstMinutes(activeDayObj.panchang.sunriseMin, state.lang)}
              </p>

              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--text-muted)]">
                {activeDayObj.evaluation.reasons.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3 text-xs text-[var(--text-soft)]">
            <span>
              {traditionName} · {dict.ayanamsaShort}
            </span>
            <button
              type="button"
              onClick={() =>
                onOpenReport(`Muhurat Finder (${eventKey}, ${year}-${month}, ${city.en})`)
              }
              className="inline-flex min-h-[44px] items-center gap-1.5 px-2 font-medium text-[var(--text-muted)] hover:text-[var(--text)]"
            >
              <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{dict.reportError}</span>
            </button>
          </div>
        </ManuscriptCard>

        {/* Shortlist Panel */}
        <ManuscriptCard className="lg:col-span-5">
          <div className="flex items-center gap-2">
            <KalashIcon className="h-6 w-6 shrink-0 text-[var(--gold)]" />
            <h2 className="text-2xl font-bold tabular-nums">
              {dict.shortlistTitle} ({shortlist.length})
            </h2>
          </div>

          {shortlist.length === 0 ? (
            <p className="mt-3 text-sm text-[var(--text-muted)]">{dict.noShortlist}</p>
          ) : (
            <div className="mt-4 divide-y divide-[var(--border)]">
              {shortlist.map(({ d, panchang, evaluation }) => {
                const isSelected = activeDayObj?.d === d;
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => handleShortlistPick(d)}
                    className={`w-full py-3.5 text-left transition-colors ${
                      isSelected
                        ? 'rounded-xl bg-[var(--good-bg)] px-3'
                        : 'hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-bold text-[var(--text)] tabular-nums">
                        ✓ {d} {dict.monthsGreg[month - 1]} ({dict.weekdaysShort[panchang.weekday]})
                      </span>
                      <span className="text-xs text-[var(--text-soft)] tabular-nums">
                        {dict.sunrise} {formatIstMinutes(panchang.sunriseMin, state.lang)}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[var(--text)]">
                      {panchang.isKrishna ? dict.pakshaKrishna : dict.pakshaShukla}{' '}
                      {TITHI_NAMES[panchang.tithiDisplayIdx][li]} ·{' '}
                      {NAKSHATRA_NAMES[panchang.nakshatraNum][li]}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      {evaluation.reasons.slice(0, 2).join(' · ')}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </ManuscriptCard>
      </div>

      <TraditionNote lang={state.lang} tradition={state.tradition} />
    </div>
  );
}
