import { useMemo, useState } from 'react';
import { ChevronDown, Flag, Share2 } from 'lucide-react';
import { computeNumerology, LOSHU_GRID_ORDER } from '../lib/numerology';
import { toIsoDate } from '../lib/panchang';
import type { ShareCardPayload } from '../lib/shareCard';
import type { AppState } from '../lib/storage';
import { getDict, interpolate, NUMBER_GUIDE } from '../lib/translations';
import {
  LotusVineDivider,
  ManuscriptCard,
  NavagrahaGlyph,
  OmIcon,
  TraditionNote,
} from './HeritageArt';
import { NavagrahaRing } from './NavagrahaRing';

interface NumerologyScreenProps {
  state: AppState;
  selectedPersonId: string;
  onSelectPersonId: (id: string) => void;
  onOpenShare: (payload: ShareCardPayload) => void;
  onOpenReport: (contextLabel: string) => void;
}

export function NumerologyScreen({
  state,
  selectedPersonId,
  onSelectPersonId,
  onOpenShare,
  onOpenReport,
}: NumerologyScreenProps) {
  const dict = getDict(state.lang);
  const hi = state.lang === 'hi';
  const [activeTab, setActiveTab] = useState<'chart' | 'guide'>('chart');
  const [quickName, setQuickName] = useState('');
  const [quickDob, setQuickDob] = useState('1990-08-15');
  const [selectedLoShu, setSelectedLoShu] = useState<number>(5);
  const [selectedGuideNum, setSelectedGuideNum] = useState<number>(1);
  const [showWorking, setShowWorking] = useState(true);

  const todayIso = toIsoDate(new Date());

  const peopleOptions = useMemo(() => {
    const list: { id: string; label: string; name: string; dob: string }[] = [];
    if (state.profile) {
      list.push({
        id: 'self',
        label: `${state.profile.name} (${dict.pairSelfLabel})`,
        name: state.profile.name,
        dob: state.profile.dob,
      });
    }
    state.family.forEach((m) => {
      list.push({ id: m.id, label: m.name, name: m.name, dob: m.dob });
    });
    list.push({ id: 'quick', label: dict.quickTry, name: quickName, dob: quickDob });
    return list;
  }, [state.profile, state.family, dict.pairSelfLabel, dict.quickTry, quickName, quickDob]);

  const activePerson =
    peopleOptions.find((p) => p.id === selectedPersonId) ?? peopleOptions[0];

  const chart = useMemo(() => {
    if (!activePerson) return null;
    return computeNumerology(activePerson.name, activePerson.dob, new Date(), state.lang);
  }, [activePerson, state.lang]);

  const handleShareChart = () => {
    if (!activePerson || !chart) return;
    const g = NUMBER_GUIDE[chart.mulank];
    onOpenShare({
      kind: 'numerology',
      eyebrow: dict.numTitle,
      subtitle: `${dict.mulank} ${chart.mulank} · ${dict.bhagyank} ${chart.bhagyank}`,
      title: hi ? g.hiTitle : g.enTitle,
      titleWithName: activePerson.name
        ? `${activePerson.name} · ${hi ? g.hiTitle : g.enTitle}`
        : hi
          ? g.hiTitle
          : g.enTitle,
      canToggleName: Boolean(activePerson.name.trim()),
      rows: [
        {
          label: dict.mulank,
          value: `${chart.mulank} (${
            hi
              ? NUMBER_GUIDE[chart.mulank].hiPlanet
              : NUMBER_GUIDE[chart.mulank].enPlanet
          })`,
        },
        {
          label: `${dict.bhagyank} (${dict.lifePath})`,
          value: `${chart.bhagyank} (${
            hi
              ? NUMBER_GUIDE[chart.bhagyank].hiPlanet
              : NUMBER_GUIDE[chart.bhagyank].enPlanet
          })`,
        },
        {
          label: `${dict.nameNum} (Chaldean)`,
          value: chart.nameNumber ? String(chart.nameNumber) : '—',
        },
        {
          label: `${dict.personalYear} (${new Date().getFullYear()})`,
          value: String(chart.personalYear),
        },
      ],
      note: hi ? g.hiTraits : g.enTraits,
    });
  };

  const selectedLoShuGuide = NUMBER_GUIDE[selectedLoShu];
  const selectedLoShuCount = chart ? chart.loshuCounts[selectedLoShu] : 0;

  return (
    <div className="space-y-6">
      <div>
        <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
          <OmIcon className="text-sm text-[var(--gold)]" />
          <span>{hi ? 'अंक शास्त्र एवं नवग्रह' : 'Sacred Numbers & Navagraha'}</span>
        </p>
        <h1 className="mt-0.5 text-3xl font-bold sm:text-4xl">{dict.numTitle}</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">{dict.numSubtitle}</p>
      </div>

      {/* Segmented Control */}
      <div
        role="tablist"
        aria-label={dict.numTitle}
        className="inline-flex w-full max-w-md rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'chart'}
          onClick={() => setActiveTab('chart')}
          className={`min-h-[44px] flex-1 rounded-lg px-4 text-sm font-semibold transition-colors whitespace-nowrap ${
            activeTab === 'chart'
              ? 'bg-[var(--primary)] text-white shadow-xs'
              : 'text-[var(--text-muted)] hover:text-[var(--text)]'
          }`}
        >
          {dict.tabMyChart}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'guide'}
          onClick={() => setActiveTab('guide')}
          className={`min-h-[44px] flex-1 rounded-lg px-4 text-sm font-semibold transition-colors whitespace-nowrap ${
            activeTab === 'guide'
              ? 'bg-[var(--primary)] text-white shadow-xs'
              : 'text-[var(--text-muted)] hover:text-[var(--text)]'
          }`}
        >
          {hi ? 'नवग्रह चक्र (1–9)' : 'Navagraha Ring (1–9)'}
        </button>
      </div>

      {activeTab === 'chart' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Core Numbers & Step-by-Step Workings */}
          <ManuscriptCard highlighted className="lg:col-span-7">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-[var(--text)]">
                {dict.selectPerson}
              </span>
              <select
                value={activePerson.id}
                onChange={(e) => onSelectPersonId(e.target.value)}
                className="min-h-[46px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 text-base text-[var(--text)] sm:text-sm"
              >
                {peopleOptions.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </label>

            {activePerson.id === 'quick' && (
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-[var(--text)]">
                    {dict.nameLabel}
                  </span>
                  <input
                    type="text"
                    value={quickName}
                    onChange={(e) => setQuickName(e.target.value)}
                    placeholder={dict.namePlaceholder}
                    className="min-h-[46px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 text-base text-[var(--text)] sm:text-sm"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-[var(--text)]">
                    {dict.dobLabel}
                  </span>
                  <input
                    type="date"
                    value={quickDob}
                    onChange={(e) => setQuickDob(e.target.value)}
                    max={todayIso}
                    min="1900-01-01"
                    className="min-h-[46px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 text-base text-[var(--text)] sm:text-sm"
                  />
                </label>
              </div>
            )}

            {chart ? (
              <>
                <dl className="mt-5 grid grid-cols-2 gap-x-4 divide-y divide-[var(--border)] border-t border-[var(--border)] sm:gap-x-8">
                  <div className="py-4">
                    <dt className="flex items-center gap-1.5 text-xs font-semibold text-[var(--gold)]">
                      <NavagrahaGlyph num={chart.mulank} className="h-4 w-4 text-[var(--accent)]" />
                      <span>{dict.mulank}</span>
                    </dt>
                    <dd className="font-display mt-1 text-4xl font-bold text-[var(--primary)] tabular-nums">
                      {chart.mulank}
                    </dd>
                    <dd className="mt-0.5 text-xs text-[var(--text-muted)]">
                      {hi
                        ? NUMBER_GUIDE[chart.mulank].hiTitle
                        : NUMBER_GUIDE[chart.mulank].enTitle}
                    </dd>
                  </div>

                  <div className="py-4">
                    <dt className="flex items-center gap-1.5 text-xs font-semibold text-[var(--gold)]">
                      <NavagrahaGlyph num={chart.bhagyank} className="h-4 w-4 text-[var(--accent)]" />
                      <span>
                        {dict.bhagyank} · {dict.lifePath}
                      </span>
                    </dt>
                    <dd className="font-display mt-1 text-4xl font-bold text-[var(--primary)] tabular-nums">
                      {chart.bhagyank}
                    </dd>
                    <dd className="mt-0.5 text-xs text-[var(--text-muted)]">
                      {hi
                        ? NUMBER_GUIDE[chart.bhagyank].hiTitle
                        : NUMBER_GUIDE[chart.bhagyank].enTitle}
                    </dd>
                  </div>

                  <div className="py-4">
                    <dt className="text-xs font-semibold text-[var(--gold)]">
                      {dict.nameNum} (Chaldean)
                    </dt>
                    <dd className="font-display mt-1 text-4xl font-bold text-[var(--accent)] tabular-nums">
                      {chart.nameNumber ?? '—'}
                    </dd>
                    <dd className="mt-0.5 text-xs text-[var(--text-muted)]">
                      {chart.nameNumber
                        ? hi
                          ? NUMBER_GUIDE[chart.nameNumber].hiTitle
                          : NUMBER_GUIDE[chart.nameNumber].enTitle
                        : dict.chaldeanNote}
                    </dd>
                  </div>

                  <div className="py-4">
                    <dt className="text-xs font-semibold text-[var(--gold)]">
                      {dict.personalYear} ({new Date().getFullYear()})
                    </dt>
                    <dd className="font-display mt-1 text-4xl font-bold text-[var(--tulsi)] tabular-nums">
                      {chart.personalYear}
                    </dd>
                    <dd className="mt-0.5 text-xs text-[var(--text-muted)]">
                      {hi
                        ? NUMBER_GUIDE[chart.personalYear].hiTitle
                        : NUMBER_GUIDE[chart.personalYear].enTitle}
                    </dd>
                  </div>
                </dl>

                {/* Step-by-Step Workings */}
                <div className="mt-2 border-t border-dashed border-[var(--border-strong)] pt-3">
                  <button
                    type="button"
                    onClick={() => setShowWorking((v) => !v)}
                    aria-expanded={showWorking}
                    className="flex min-h-[44px] w-full items-center justify-between text-left text-sm font-semibold text-[var(--primary)]"
                  >
                    <span>{dict.howCalculated}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-150 ${
                        showWorking ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {showWorking && (
                    <div className="mt-2 space-y-2 rounded-xl bg-[var(--bg-subtle)] p-4 text-sm text-[var(--text-muted)] tabular-nums">
                      <p>
                        <strong className="text-[var(--text)]">{dict.mulank}:</strong>{' '}
                        <span className="font-mono text-xs">{chart.mulankSteps.join(' → ')}</span>
                      </p>
                      <p>
                        <strong className="text-[var(--text)]">{dict.bhagyank}:</strong>{' '}
                        <span className="font-mono text-xs">
                          {chart.bhagyankSteps.join(' → ')}
                        </span>
                      </p>
                      {chart.nameNumber && (
                        <div>
                          <p>
                            <strong className="text-[var(--text)]">
                              {dict.nameNum} (Chaldean):
                            </strong>{' '}
                            <span className="font-mono text-xs">
                              {chart.letterBreakdown.join(' + ')} = {chart.nameSum}
                              {chart.nameSteps.length ? ` → ${chart.nameSteps.join(' → ')}` : ''}
                            </span>
                          </p>
                          {chart.usedTranslit && (
                            <p className="mt-1 text-xs text-[var(--text-soft)]">
                              {interpolate(dict.chaldeanTranslitNote, {
                                str: chart.usedLetters,
                              })}
                            </p>
                          )}
                        </div>
                      )}
                      <p>
                        <strong className="text-[var(--text)]">{dict.personalYear}:</strong>{' '}
                        <span className="font-mono text-xs">{chart.pyWorking}</span>
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
                  <button
                    type="button"
                    onClick={handleShareChart}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-bright)]"
                  >
                    <Share2 className="h-4 w-4" aria-hidden="true" />
                    <span>{dict.shareCard}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenReport(`Numerology Chart (${activePerson.dob})`)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 px-3 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)]"
                  >
                    <Flag className="h-4 w-4" aria-hidden="true" />
                    <span>{dict.reportError}</span>
                  </button>
                </div>
              </>
            ) : (
              <p className="mt-4 text-sm text-[var(--avoid)]">{dict.errDobRequired}</p>
            )}
          </ManuscriptCard>

          {/* Interactive 3x3 Lo Shu Grid */}
          {chart && (
            <ManuscriptCard className="lg:col-span-5">
              <h2 className="text-2xl font-bold">{dict.loshuTitle}</h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">{dict.loshuHint}</p>

              <div
                role="grid"
                aria-label="Interactive Lo Shu Grid"
                className="mx-auto my-5 grid max-w-[276px] grid-cols-3 gap-2.5"
              >
                {LOSHU_GRID_ORDER.map((digit) => {
                  const count = chart.loshuCounts[digit];
                  const isSelected = selectedLoShu === digit;
                  return (
                    <button
                      key={digit}
                      type="button"
                      onClick={() => setSelectedLoShu(digit)}
                      aria-pressed={isSelected}
                      className={`flex aspect-square min-h-[76px] flex-col items-center justify-center rounded-xl border-2 transition-transform duration-150 ${
                        count > 0
                          ? 'border-[var(--gold)] bg-[var(--gold-soft)] text-[var(--text)]'
                          : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-soft)]'
                      } ${
                        isSelected
                          ? 'scale-[1.03] ring-2 ring-[var(--primary)] ring-offset-2 ring-offset-[var(--surface)]'
                          : ''
                      }`}
                    >
                      <span
                        className={`font-display text-2xl font-bold tabular-nums ${
                          count === 0 ? 'opacity-45' : ''
                        }`}
                      >
                        {count > 0 ? String(digit).repeat(Math.min(4, count)) : digit}
                      </span>
                      <span className="mt-0.5 text-[11px] font-medium tabular-nums">
                        {count > 0 ? `×${count}` : '—'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-[var(--border)] pt-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-bold">
                    {selectedLoShu} ·{' '}
                    {hi ? selectedLoShuGuide.hiTitle : selectedLoShuGuide.enTitle}
                  </h3>
                  <span
                    className={`text-xs font-semibold ${
                      selectedLoShuCount > 0 ? 'text-[var(--good)]' : 'text-[var(--warn)]'
                    }`}
                  >
                    {selectedLoShuCount > 0
                      ? interpolate(dict.presentCount, { n: selectedLoShuCount })
                      : dict.missingCell}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[var(--text-muted)]">
                  {hi ? selectedLoShuGuide.hiLoShu : selectedLoShuGuide.enLoShu}
                </p>
                {selectedLoShuCount === 0 && (
                  <p className="mt-3 text-sm text-[var(--text)]">
                    <strong className="font-semibold text-[var(--primary)]">
                      {dict.gentleBalance}:
                    </strong>{' '}
                    {hi ? selectedLoShuGuide.hiHabit : selectedLoShuGuide.enHabit}
                  </p>
                )}
                <p className="mt-3 text-xs text-[var(--text-soft)]">
                  {hi
                    ? 'विधि नोट: इसमें केवल जन्मतिथि (DD-MM-YYYY) के अंक (0 छोड़कर) लिए गए हैं। कुछ परंपराएं मूलांक व भाग्यांक भी जोड़ती हैं।'
                    : 'Method note: Digits are plotted directly from your DD-MM-YYYY birth date (excluding 0). Some schools also include Mulank & Bhagyank.'}
                </p>
              </div>
            </ManuscriptCard>
          )}
        </div>
      ) : (
        /* Interactive Navagraha Circular Mandala Ring + 1-9 Quick Index */
        <ManuscriptCard highlighted>
          <div className="mb-5 text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">
              {hi ? 'नवग्रह मंडल — अंक 1 से 9' : 'Navagraha Mandala — Numbers 1 to 9'}
            </h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              {hi
                ? 'प्रत्येक अंक का संबंध नवग्रह के एक ग्रह से माना गया है। किसी भी ग्रह या अंक पर टैप करें।'
                : 'Each number from 1 to 9 connects to one of the nine celestial Grahas. Tap a planet on the ring to explore.'}
            </p>
          </div>

          <NavagrahaRing
            lang={state.lang}
            selectedNum={selectedGuideNum}
            onSelectNum={setSelectedGuideNum}
          />

          <LotusVineDivider className="my-5" />

          {/* Quick Accessible 1-9 Strip synced with the Navagraha Ring */}
          <div className="grid grid-cols-5 gap-2 sm:grid-cols-9">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setSelectedGuideNum(n)}
                className={`font-display min-h-[46px] rounded-xl border text-lg font-bold transition-colors tabular-nums ${
                  selectedGuideNum === n
                    ? 'border-[var(--gold)] bg-[var(--primary)] text-white'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text)] hover:border-[var(--gold)]'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </ManuscriptCard>
      )}

      <TraditionNote lang={state.lang} tradition={state.tradition} />
    </div>
  );
}
