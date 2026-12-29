import type { Language } from '../lib/storage';
import { getDict, NUMBER_GUIDE } from '../lib/translations';
import { NavagrahaGlyph, OmIcon } from './HeritageArt';

interface NavagrahaRingProps {
  lang: Language;
  selectedNum: number;
  onSelectNum: (n: number) => void;
}

const PLANET_SHORT: Record<number, { en: string; hi: string; ringColor: string }> = {
  1: { en: 'Surya', hi: 'सूर्य', ringColor: '#D96B14' },
  2: { en: 'Chandra', hi: 'चंद्र', ringColor: '#6A7B96' },
  3: { en: 'Guru', hi: 'गुरु', ringColor: '#B8871B' },
  4: { en: 'Rahu', hi: 'राहु', ringColor: '#4E6B63' },
  5: { en: 'Budha', hi: 'बुध', ringColor: '#2C6E4C' },
  6: { en: 'Shukra', hi: 'शुक्र', ringColor: '#A84B6B' },
  7: { en: 'Ketu', hi: 'केतु', ringColor: '#8B6B46' },
  8: { en: 'Shani', hi: 'शनि', ringColor: '#3B4A78' },
  9: { en: 'Mangala', hi: 'मंगल', ringColor: '#8E252D' },
};

/**
 * Interactive circular Navagraha (Nine Planets) Mandala linked to Numbers 1–9.
 */
export function NavagrahaRing({ lang, selectedNum, onSelectNum }: NavagrahaRingProps) {
  const dict = getDict(lang);
  const guide = NUMBER_GUIDE[selectedNum];
  const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  return (
    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
      {/* Interactive Circular Navagraha Diagram */}
      <div className="flex flex-col items-center lg:col-span-6">
        <div
          className="relative h-[280px] w-[280px] sm:h-[336px] sm:w-[336px]"
          role="tablist"
          aria-label={lang === 'hi' ? 'नवग्रह चक्र (अंक 1–9)' : 'Navagraha Ring (Numbers 1–9)'}
        >
          {/* Decorative Concentric Gold Orbits */}
          <svg
            viewBox="0 0 320 320"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full text-[var(--gold)]"
          >
            <circle cx="160" cy="160" r="126" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
            <circle
              cx="160"
              cy="160"
              r="116"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeDasharray="3 5"
              opacity="0.45"
            />
            <circle cx="160" cy="160" r="64" stroke="currentColor" strokeWidth="1" opacity="0.4" />
            {nums.map((n, idx) => {
              const angle = (idx * 40 - 90) * (Math.PI / 180);
              const x1 = 160 + Math.cos(angle) * 64;
              const y1 = 160 + Math.sin(angle) * 64;
              const x2 = 160 + Math.cos(angle) * 116;
              const y2 = 160 + Math.sin(angle) * 116;
              return (
                <line
                  key={n}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="currentColor"
                  strokeWidth={selectedNum === n ? '1.6' : '0.8'}
                  opacity={selectedNum === n ? '0.9' : '0.3'}
                />
              );
            })}
          </svg>

          {/* Center Sanctuary Emblem */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[var(--gold)] bg-[var(--gold-soft)] text-center shadow-[0_0_24px_var(--glow-gold)] sm:h-28 sm:w-28">
            <OmIcon className="text-base text-[var(--primary)] sm:text-lg" />
            <span className="font-display text-xl font-bold leading-none text-[var(--text)] tabular-nums sm:text-2xl">
              {selectedNum}
            </span>
            <span className="mt-0.5 text-xs font-semibold text-[var(--text-muted)]">
              {lang === 'hi' ? PLANET_SHORT[selectedNum].hi : PLANET_SHORT[selectedNum].en}
            </span>
          </div>

          {/* 9 Interactive Planet Nodes */}
          {nums.map((n, idx) => {
            const angle = (idx * 40 - 90) * (Math.PI / 180);
            const radiusPct = 39.2;
            const leftPct = 50 + Math.cos(angle) * radiusPct;
            const topPct = 50 + Math.sin(angle) * radiusPct;
            const isSelected = selectedNum === n;
            const info = PLANET_SHORT[n];

            return (
              <button
                key={n}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`${n} · ${lang === 'hi' ? info.hi : info.en}`}
                onClick={() => onSelectNum(n)}
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                className={`absolute flex h-[54px] w-[54px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 transition-transform duration-150 active:scale-95 sm:h-14 sm:w-14 ${
                  isSelected
                    ? 'z-10 scale-110 border-[var(--gold-bright)] bg-[var(--primary)] text-white shadow-[0_0_18px_var(--glow-diya)]'
                    : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] hover:scale-105 hover:border-[var(--gold)]'
                }`}
              >
                <NavagrahaGlyph num={n} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span className="mt-0.5 text-[11px] font-bold leading-none tabular-nums sm:text-[10px]">
                  {n}·{lang === 'hi' ? info.hi : info.en.slice(0, 3)}
                </span>
              </button>
            );
          })}
        </div>

        <p className="mt-2 text-center text-xs text-[var(--text-soft)]">
          {lang === 'hi'
            ? 'किसी भी ग्रह पर टैप करें और उसका अंक, वार, रंग और गुण जानें'
            : 'Tap any Graha on the Navagraha ring to explore its number, day, colour & traits'}
        </p>
      </div>

      {/* Selected Planet Details */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]/75 p-5 lg:col-span-6">
        <div className="flex items-center gap-4 border-b border-[var(--border)] pb-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[var(--gold)] bg-[var(--primary)] text-white">
            <NavagrahaGlyph num={selectedNum} className="h-7 w-7" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--accent)] tabular-nums">
              {lang === 'hi' ? `अंक ${selectedNum}` : `Number ${selectedNum}`} ·{' '}
              {lang === 'hi' ? guide.hiPlanet : guide.enPlanet}
            </p>
            <h3 className="mt-0.5 text-2xl font-bold">
              {lang === 'hi' ? guide.hiTitle : guide.enTitle}
            </h3>
          </div>
        </div>

        <p className="mt-4 text-base leading-relaxed text-[var(--text)]">
          {lang === 'hi' ? guide.hiTraits : guide.enTraits}
        </p>

        <dl className="mt-4 grid grid-cols-1 gap-3 border-y border-[var(--border)] py-3.5 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium text-[var(--text-soft)]">{dict.dayWord}</dt>
            <dd className="mt-0.5 text-sm font-semibold text-[var(--text)]">
              {lang === 'hi' ? guide.hiDay : guide.enDay}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[var(--text-soft)]">{dict.colour}</dt>
            <dd className="mt-0.5 text-sm font-semibold text-[var(--text)]">
              {lang === 'hi' ? guide.hiColor : guide.enColor}
            </dd>
          </div>
        </dl>

        <p className="mt-4 text-sm text-[var(--text-muted)]">
          <strong className="font-semibold text-[var(--primary)]">
            {dict.gentleBalance}:
          </strong>{' '}
          {lang === 'hi' ? guide.hiHabit : guide.enHabit}
        </p>
      </div>
    </div>
  );
}
