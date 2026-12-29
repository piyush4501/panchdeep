import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { CalendarTradition, Language } from '../lib/storage';
import { getDict } from '../lib/translations';

/* =========================================================================
 * 1. MANUSCRIPT FRAME CARD (Thin Antique Gold Border + Ornamental Corners)
 * ========================================================================= */
interface ManuscriptCardProps {
  children: ReactNode;
  className?: string;
  as?: 'section' | 'article' | 'div';
  highlighted?: boolean;
}

function CornerMotif({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute h-5 w-5 text-[var(--gold)] opacity-75 ${className}`}
    >
      <path
        d="M2 14V4C2 2.9 2.9 2 4 2H14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M6 10V6H10"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.7"
      />
      <circle cx="5.5" cy="5.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function ManuscriptCard({
  children,
  className = '',
  as = 'section',
  highlighted = false,
}: ManuscriptCardProps) {
  const Tag = as;
  return (
    <Tag
      className={`manuscript-card rounded-2xl border bg-[var(--surface)] p-4 sm:p-6 ${
        highlighted
          ? 'border-[var(--gold)] shadow-[0_6px_22px_-12px_var(--glow-gold)]'
          : 'border-[var(--border-strong)]/80'
      } ${className}`}
    >
      <CornerMotif className="left-1.5 top-1.5" />
      <CornerMotif className="right-1.5 top-1.5 rotate-90" />
      <CornerMotif className="bottom-1.5 right-1.5 rotate-180" />
      <CornerMotif className="bottom-1.5 left-1.5 -rotate-90" />
      {children}
    </Tag>
  );
}

/* =========================================================================
 * 2. SMOOTH SCROLL-REVEAL WRAPPER (Respects prefers-reduced-motion)
 * ========================================================================= */
export function RevealSection({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal-section ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}

/* =========================================================================
 * 3. HERO DECORATIVE ELEMENTS (Rotating Mandala, Temple Arch, Glowing Diya)
 * ========================================================================= */
export function SacredMandalaSvg({ className = '' }: { className?: string }) {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const innerPetals = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      aria-hidden="true"
      className={`animate-mandala pointer-events-none ${className}`}
    >
      <circle cx="160" cy="160" r="148" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      <circle
        cx="160"
        cy="160"
        r="134"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="4 6"
        opacity="0.45"
      />
      <circle cx="160" cy="160" r="96" stroke="currentColor" strokeWidth="1.2" opacity="0.45" />
      <circle cx="160" cy="160" r="52" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
      {petals.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 160 160)`}>
          <path
            d="M160 22 C173 50 173 74 160 96 C147 74 147 50 160 22 Z"
            stroke="currentColor"
            strokeWidth="1.15"
            opacity="0.45"
          />
          <circle cx="160" cy="16" r="2.2" fill="currentColor" opacity="0.55" />
        </g>
      ))}
      {innerPetals.map((deg) => (
        <g key={`in-${deg}`} transform={`rotate(${deg} 160 160)`}>
          <path
            d="M160 68 C174 96 174 114 160 132 C146 114 146 96 160 68 Z"
            stroke="currentColor"
            strokeWidth="1.25"
            opacity="0.6"
          />
        </g>
      ))}
      <circle cx="160" cy="160" r="16" stroke="currentColor" strokeWidth="1.4" opacity="0.65" />
    </svg>
  );
}

export function TempleArchFrameSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 120"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      {/* Classic Cusped Mehrab Temple Arch Silhouette */}
      <path
        d="M0 120 L0 12 L800 12 L800 120 C755 118 725 84 685 78 C645 72 622 46 575 44 C525 42 490 22 440 20 C416 19 406 8 400 2 C394 8 384 19 360 20 C310 22 275 42 225 44 C178 46 155 72 115 78 C75 84 45 118 0 120 Z"
        fill="currentColor"
        opacity="0.16"
      />
      <path
        d="M8 114 C48 110 78 78 118 72 C158 66 180 42 228 40 C276 38 312 18 360 16 C384 15 394 6 400 1 C406 6 416 15 440 16 C488 18 524 38 572 40 C620 42 642 66 682 72 C722 78 752 110 792 114"
        stroke="#E8C26E"
        strokeWidth="2"
        opacity="0.7"
      />
      <circle cx="400" cy="11" r="3.5" fill="#F2CF7C" opacity="0.9" />
    </svg>
  );
}

export function GlowingDiyaSvg({
  lit = true,
  size = 56,
  className = '',
}: {
  lit?: boolean;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Warm Radial Aura when Lit */}
      {lit && (
        <g className="animate-aura">
          <circle cx="32" cy="22" r="20" fill="url(#diyaGlowGrad)" />
        </g>
      )}
      <defs>
        <radialGradient id="diyaGlowGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD86B" stopOpacity="0.82" />
          <stop offset="55%" stopColor="#F08A24" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#F08A24" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="diyaBowlGrad" x1="12" y1="36" x2="52" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6B655" />
          <stop offset="50%" stopColor="#B87E25" />
          <stop offset="100%" stopColor="#7C4E12" />
        </linearGradient>
      </defs>

      {/* Flame */}
      {lit ? (
        <g className="animate-flame">
          <path
            d="M32 7 C37 16 40 22 40 27 C40 31.8 36.4 35 32 35 C27.6 35 24 31.8 24 27 C24 22 27 16 32 7 Z"
            fill="#F48B1E"
          />
          <path
            d="M32 13 C35.2 19 37 23.5 37 27 C37 30.2 34.8 32.5 32 32.5 C29.2 32.5 27 30.2 27 27 C27 23.5 28.8 19 32 13 Z"
            fill="#FFE27A"
          />
          <ellipse cx="32" cy="28.5" rx="2.3" ry="3.2" fill="#FFFDF2" />
        </g>
      ) : (
        <path
          d="M32 29 C32.8 31 32.8 33.5 32 35"
          stroke="#A88E76"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      )}

      {/* Brass / Terracotta Diya Vessel */}
      <path
        d="M11 36 C16 34 25 35.5 32 35.5 C39 35.5 48 34 53 36 C51 46 43 52 32 52 C21 52 13 46 11 36 Z"
        fill="url(#diyaBowlGrad)"
        stroke="#F1CF7C"
        strokeWidth="1.2"
      />
      <ellipse cx="32" cy="36.5" rx="18" ry="3.2" fill="#5D2614" opacity="0.65" />
      <path d="M23 52 L41 52 L39 56 L25 56 Z" fill="#9E6A1C" />
      <path d="M18 42 Q32 47 46 42" stroke="#F4D382" strokeWidth="1" opacity="0.7" />
    </svg>
  );
}

/* =========================================================================
 * 4. ORNAMENTAL SECTION DIVIDERS (Marigold Garland, Lotus-Vine, Paisley)
 * ========================================================================= */
export function MarigoldDivider({ className = '' }: { className?: string }) {
  const flowers = [120, 200, 280, 360, 440, 520, 600, 680];
  return (
    <div className={`my-2 flex items-center justify-center overflow-hidden ${className}`} aria-hidden="true">
      <svg viewBox="0 0 800 34" className="h-7 w-full max-w-3xl" fill="none">
        <path
          d="M20 12 Q160 28 280 12 T520 12 T780 12"
          stroke="var(--tulsi)"
          strokeWidth="1.8"
          opacity="0.55"
        />
        {flowers.map((cx, i) => (
          <g key={cx} transform={`translate(${cx}, ${i % 2 === 0 ? 17 : 13})`}>
            <circle r="7.5" fill={i % 2 === 0 ? '#E47A1E' : '#E9A825'} opacity="0.92" />
            <circle r="4.2" fill={i % 2 === 0 ? '#F6B83B' : '#D96414'} />
            <circle r="1.6" fill="#741621" />
          </g>
        ))}
        {/* Mango leaves flanking */}
        <path d="M40 13 Q58 6 70 16 Q54 20 40 13 Z" fill="var(--tulsi)" opacity="0.6" />
        <path d="M760 13 Q742 6 730 16 Q746 20 760 13 Z" fill="var(--tulsi)" opacity="0.6" />
      </svg>
    </div>
  );
}

export function LotusVineDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`my-2 flex items-center justify-center ${className}`} aria-hidden="true">
      <svg viewBox="0 0 640 36" className="h-8 w-full max-w-2xl text-[var(--gold)]" fill="none">
        <path
          d="M16 18 Q130 18 250 18"
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.55"
        />
        <path
          d="M390 18 Q510 18 624 18"
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.55"
        />
        <path
          d="M170 18 Q190 9 212 18 Q190 27 170 18 Z"
          stroke="currentColor"
          strokeWidth="1.1"
          opacity="0.55"
        />
        <path
          d="M428 18 Q450 9 470 18 Q450 27 428 18 Z"
          stroke="currentColor"
          strokeWidth="1.1"
          opacity="0.55"
        />
        {/* Central Lotus */}
        <g transform="translate(320, 19)">
          <path d="M0 -14 C6 -6 6 2 0 7 C-6 2 -6 -6 0 -14 Z" fill="var(--primary)" opacity="0.88" />
          <path d="M-2 6 C-12 4 -18 -3 -16 -10 C-9 -6 -4 -1 -2 6 Z" fill="var(--accent-bright)" opacity="0.8" />
          <path d="M2 6 C12 4 18 -3 16 -10 C9 -6 4 -1 2 6 Z" fill="var(--accent-bright)" opacity="0.8" />
          <path d="M-16 8 Q0 13 16 8" stroke="currentColor" strokeWidth="1.4" />
        </g>
      </svg>
    </div>
  );
}

export function PaisleyDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`my-2 flex items-center justify-center ${className}`} aria-hidden="true">
      <svg viewBox="0 0 600 32" className="h-7 w-full max-w-xl text-[var(--gold)]" fill="none">
        <line x1="20" y1="16" x2="236" y2="16" stroke="currentColor" strokeWidth="1.1" opacity="0.5" />
        <line x1="364" y1="16" x2="580" y2="16" stroke="currentColor" strokeWidth="1.1" opacity="0.5" />
        {/* Left & Right Kalka (Paisley) */}
        <path
          d="M278 16 C270 6 254 8 250 16 C248 22 256 26 264 23 C270 21 274 18 278 16 Z"
          stroke="currentColor"
          strokeWidth="1.4"
          fill="var(--gold-soft)"
        />
        <path
          d="M322 16 C330 6 346 8 350 16 C352 22 344 26 336 23 C330 21 326 18 322 16 Z"
          stroke="currentColor"
          strokeWidth="1.4"
          fill="var(--gold-soft)"
        />
        <path d="M300 8 L308 16 L300 24 L292 16 Z" fill="var(--primary)" opacity="0.85" />
      </svg>
    </div>
  );
}

/* =========================================================================
 * 5. CUSTOM AUSPICIOUS INLINE SVG ICONS (Swastika-Free)
 * ========================================================================= */
export function OmIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`font-display inline-flex items-center justify-center font-bold leading-none ${className}`}
    >
      ॐ
    </span>
  );
}

export function KalashIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      {/* Mango leaves */}
      <path d="M16 11 C12 7 8 7 6 10 C9 12 13 12 16 11 Z" fill="var(--tulsi)" />
      <path d="M16 11 C20 7 24 7 26 10 C23 12 19 12 16 11 Z" fill="var(--tulsi)" />
      {/* Coconut */}
      <ellipse cx="16" cy="8.5" rx="4.2" ry="4.8" fill="#8C4E27" stroke="currentColor" strokeWidth="1" />
      {/* Sacred Pot */}
      <path
        d="M11 12.5 H21 L19.5 15 C23.5 16.8 25 20.5 23.5 24.5 C22.2 27.5 19.5 29 16 29 C12.5 29 9.8 27.5 8.5 24.5 C7 20.5 8.5 16.8 12.5 15 L11 12.5 Z"
        fill="var(--accent-bright)"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path d="M10.5 21 H21.5" stroke="currentColor" strokeWidth="1.2" opacity="0.85" />
    </svg>
  );
}

export function ShankhIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <path
        d="M7 22 C7 14 13 7 21 7 C24.5 7 26 9.5 25 12.5 C23.5 16.5 19.5 22 14 25 C10 27 7 25.5 7 22 Z"
        fill="var(--gold-soft)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M12 22 C13 17 17 12.5 22 11"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle cx="19" cy="13" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function LotusIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <path d="M16 5 C20 11 20 18 16 23 C12 18 12 11 16 5 Z" fill="var(--primary)" opacity="0.9" />
      <path
        d="M14 22 C8 20 4 15 6 10 C10 12 13 16 14 22 Z"
        fill="var(--accent-bright)"
        opacity="0.82"
      />
      <path
        d="M18 22 C24 20 28 15 26 10 C22 12 19 16 18 22 Z"
        fill="var(--accent-bright)"
        opacity="0.82"
      />
      <path d="M7 25 Q16 29 25 25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function TempleBellIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M12 2.5 V5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="5.5" r="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M7 15 C7 10.5 9 7 12 7 C15 7 17 10.5 17 15 L19 18 H5 L7 15 Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="20" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function DiyaMiniIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 3 C14 6.5 15 8.5 15 10.5 C15 12.2 13.7 13.5 12 13.5 C10.3 13.5 9 12.2 9 10.5 C9 8.5 10 6.5 12 3 Z"
        fill="#F08A24"
      />
      <path
        d="M4 14.5 C7 13.5 17 13.5 20 14.5 C19 18.5 16 20.5 12 20.5 C8 20.5 5 18.5 4 14.5 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* =========================================================================
 * 6. NAVAGRAHA (9 PLANETS) CUSTOM INLINE SVG GLYPHS (Linked to 1–9)
 * ========================================================================= */
export function NavagrahaGlyph({
  num,
  className = 'h-6 w-6',
}: {
  num: number;
  className?: string;
}) {
  switch (num) {
    case 1: // Surya (Sun)
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="4.2" fill="currentColor" />
          <path
            d="M12 2.5V5M12 19V21.5M2.5 12H5M19 12H21.5M5.3 5.3L7.1 7.1M16.9 16.9L18.7 18.7M18.7 5.3L16.9 7.1M7.1 16.9L5.3 18.7"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case 2: // Chandra (Moon)
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M18.5 14.5A7 7 0 0 1 9.5 5.5 7 7 0 1 0 18.5 14.5Z"
            fill="currentColor"
            opacity="0.9"
          />
        </svg>
      );
    case 3: // Guru (Jupiter)
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="1.7" />
          <path d="M6.8 10.2H17.2M6.8 13.8H17.2" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 4: // Rahu (Ascending Lunar Node)
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M6 17A6 6 0 1 1 18 17"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="6" cy="17.5" r="2" fill="currentColor" />
          <circle cx="18" cy="17.5" r="2" fill="currentColor" />
        </svg>
      );
    case 5: // Budha (Mercury)
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <circle cx="12" cy="11" r="4" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M8.5 4.8C9.6 6.4 14.4 6.4 15.5 4.8M12 15V20.5M9.5 18H14.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 6: // Shukra (Venus)
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <circle cx="12" cy="9.5" r="4.5" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M12 14V20.5M9.2 17.5H14.8"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case 7: // Ketu (Descending Lunar Node)
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M6 7A6 6 0 1 0 18 7"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="6" cy="6.5" r="2" fill="currentColor" />
          <circle cx="18" cy="6.5" r="2" fill="currentColor" />
        </svg>
      );
    case 8: // Shani (Saturn with Ring)
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="4.2" fill="currentColor" opacity="0.9" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.2"
            transform="rotate(-24 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    default: // 9: Mangala (Mars)
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <circle cx="10.5" cy="13.5" r="4.5" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M14 10L19 5M14.5 5H19V9.5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

/* =========================================================================
 * 7. TRADITION NOTE STRIP (Displayed on Every Page)
 * ========================================================================= */
export function TraditionNote({
  lang,
  tradition,
}: {
  lang: Language;
  tradition: CalendarTradition;
}) {
  const dict = getDict(lang);
  const tradLabel =
    tradition === 'amant' ? dict.traditionAmant : dict.traditionPurnimant;

  return (
    <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-t border-[var(--border)] pt-4 text-center text-xs text-[var(--text-soft)]">
      <OmIcon className="text-sm text-[var(--gold)]" />
      <span>
        {lang === 'hi' ? 'पंचांग परंपरा:' : 'Tradition followed:'}{' '}
        <strong className="font-semibold text-[var(--text-muted)]">{tradLabel}</strong>
      </span>
      <span aria-hidden="true">·</span>
      <span>{dict.ayanamsaShort}</span>
    </p>
  );
}

/* =========================================================================
 * 8. PANCHDEEP FIVE-WICK SACRED DIYA BRAND EMBLEM
 * ========================================================================= */
export function PanchdeepEmblemSvg({
  size = 28,
  lit = true,
  className = '',
}: {
  size?: number;
  lit?: boolean;
  className?: string;
}) {
  const flames = [
    { cx: 14, cy: 23, scale: 0.72, rot: -16 },
    { cx: 22.5, cy: 17.5, scale: 0.86, rot: -8 },
    { cx: 32, cy: 14, scale: 1, rot: 0 },
    { cx: 41.5, cy: 17.5, scale: 0.86, rot: 8 },
    { cx: 50, cy: 23, scale: 0.72, rot: 16 },
  ];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id="panchdeepAura" cx="50%" cy="42%" r="50%">
          <stop offset="0%" stopColor="#FFE182" stopOpacity="0.68" />
          <stop offset="60%" stopColor="#F08A24" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#F08A24" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="panchdeepBrass" x1="10" y1="36" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F4D382" />
          <stop offset="50%" stopColor="#C99232" />
          <stop offset="100%" stopColor="#855515" />
        </linearGradient>
      </defs>

      {lit && <circle cx="32" cy="24" r="24" fill="url(#panchdeepAura)" className="animate-aura" />}

      {/* Five Sacred Wicks / Flames (Panch-Deep) */}
      {flames.map((f, idx) => (
        <g
          key={idx}
          transform={`translate(${f.cx} ${f.cy}) rotate(${f.rot}) scale(${f.scale})`}
          className={lit ? 'animate-flame' : undefined}
        >
          {lit ? (
            <>
              <path d="M0 -10 C3.6 -4 4.8 0 4.8 3.6 C4.8 6.4 2.7 8.4 0 8.4 C-2.7 8.4 -4.8 6.4 -4.8 3.6 C-4.8 0 -3.6 -4 0 -10 Z" fill="#F0841C" />
              <path d="M0 -6 C2.2 -2 3 0.8 3 3.4 C3 5.2 1.7 6.5 0 6.5 C-1.7 6.5 -3 5.2 -3 3.4 C-3 0.8 -2.2 -2 0 -6 Z" fill="#FFE68C" />
            </>
          ) : (
            <path d="M0 3 L0 8" stroke="#C8B294" strokeWidth="1.8" strokeLinecap="round" />
          )}
        </g>
      ))}

      {/* Ornate Brass Five-Wick Aarti Lamp Bowl */}
      <path
        d="M8 34 C15 31 24 32 32 32 C40 32 49 31 56 34 C53 45 44 51 32 51 C20 51 11 45 8 34 Z"
        fill="url(#panchdeepBrass)"
        stroke="#F7DA8C"
        strokeWidth="1.4"
      />
      <ellipse cx="32" cy="34.5" rx="20" ry="3.2" fill="#5A1A14" opacity="0.6" />
      <path d="M16 41 Q32 46.5 48 41" stroke="#F8E1A0" strokeWidth="1.2" opacity="0.8" />
      <path d="M23 51 L41 51 L44 56.5 H20 L23 51 Z" fill="#A6711E" stroke="#F4D382" strokeWidth="1" />
    </svg>
  );
}

/* =========================================================================
 * 9. TODAY-PAGE FEATURE GRID DEVOTIONAL ILLUSTRATIONS (Full-Card Inline SVG)
 * ========================================================================= */
export function NumbersGridArt({ className = '' }: { className?: string }) {
  const planets = [0, 40, 80, 120, 160, 200, 240, 280, 320];
  return (
    <svg
      viewBox="0 0 240 220"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      className={`h-full w-full ${className}`}
    >
      <defs>
        <linearGradient id="numArtBg" x1="0" y1="0" x2="240" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#560E18" />
          <stop offset="52%" stopColor="#851E28" />
          <stop offset="100%" stopColor="#3B0A10" />
        </linearGradient>
        <radialGradient id="numSunGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE182" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#F08A24" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="220" fill="url(#numArtBg)" />
      {/* Full-card ornamental border & rangoli backdrop */}
      <path d="M10 210 V22 Q120 4 230 22 V210 Z" stroke="#E8C26E" strokeWidth="1.2" opacity="0.45" />
      <circle cx="120" cy="110" r="88" stroke="#F2CF7C" strokeWidth="0.9" strokeDasharray="3 6" opacity="0.28" />
      <circle cx="120" cy="110" r="112" stroke="#F2CF7C" strokeWidth="0.7" opacity="0.18" />
      <path d="M24 176 Q120 148 216 176" stroke="#F2CF7C" strokeWidth="1" strokeDasharray="2 5" opacity="0.32" />

      {/* Left: Navagraha Golden Orbit */}
      <g transform="translate(80 76)">
        <circle r="48" fill="url(#numSunGlow)" opacity="0.45" />
        <circle r="42" stroke="#F2CF7C" strokeWidth="1.2" strokeDasharray="3 4" opacity="0.82" />
        <circle r="24" stroke="#E8C26E" strokeWidth="1" opacity="0.65" />
        {planets.map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const x = Math.cos(rad) * 42;
          const y = Math.sin(rad) * 42;
          return (
            <circle
              key={deg}
              cx={x}
              cy={y}
              r={i === 0 ? 4.4 : 3.2}
              fill={i % 2 === 0 ? '#FFE182' : '#F49938'}
              stroke="#5D101B"
              strokeWidth="0.9"
            />
          );
        })}
        <circle r="12" fill="#F4A226" />
        <circle r="6.5" fill="#FFF3C4" />
      </g>

      {/* Right: Sacred 3x3 Lo Shu Manuscript Tablet */}
      <g transform="translate(148 38)">
        <rect
          width="72"
          height="72"
          rx="9"
          fill="#2B0910"
          fillOpacity="0.54"
          stroke="#F2CF7C"
          strokeWidth="1.3"
        />
        <line x1="24" y1="0" x2="24" y2="72" stroke="#F2CF7C" strokeWidth="0.9" opacity="0.65" />
        <line x1="48" y1="0" x2="48" y2="72" stroke="#F2CF7C" strokeWidth="0.9" opacity="0.65" />
        <line x1="0" y1="24" x2="72" y2="24" stroke="#F2CF7C" strokeWidth="0.9" opacity="0.65" />
        <line x1="0" y1="48" x2="72" y2="48" stroke="#F2CF7C" strokeWidth="0.9" opacity="0.65" />
        {[
          ['4', 12, 16],
          ['9', 36, 16],
          ['2', 60, 16],
          ['3', 12, 40],
          ['5', 36, 40],
          ['7', 60, 40],
          ['8', 12, 64],
          ['1', 36, 64],
          ['6', 60, 64],
        ].map(([d, x, y]) => (
          <text
            key={String(d)}
            x={Number(x)}
            y={Number(y)}
            textAnchor="middle"
            fill={d === '5' || d === '9' || d === '1' ? '#FFE27A' : '#F6DFB0'}
            fontSize="12"
            fontWeight="700"
            fontFamily="Georgia, serif"
          >
            {d}
          </text>
        ))}
      </g>

      {/* Subtle Lower Corner Lotus Filigree */}
      <circle cx="194" cy="176" r="24" stroke="#F2CF7C" strokeWidth="1" opacity="0.22" />
      <circle cx="46" cy="184" r="18" stroke="#F2CF7C" strokeWidth="1" opacity="0.18" />
    </svg>
  );
}

export function MuhuratGridArt({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 220"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      className={`h-full w-full ${className}`}
    >
      <defs>
        <linearGradient id="muhArtBg" x1="0" y1="0" x2="240" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8C330D" />
          <stop offset="48%" stopColor="#B85314" />
          <stop offset="100%" stopColor="#460D15" />
        </linearGradient>
        <radialGradient id="muhHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE084" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#FFE084" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="220" fill="url(#muhArtBg)" />

      {/* Full-card temple mandap arch & lower rangoli motif */}
      <path d="M12 210 V32 Q120 12 228 32 V210" stroke="#F7D586" strokeWidth="1.1" opacity="0.38" />
      <path d="M24 166 Q120 144 216 166" stroke="#FFE182" strokeWidth="1" strokeDasharray="3 5" opacity="0.3" />
      <path d="M120 156 L146 184 L120 212 L94 184 Z" stroke="#F7D586" strokeWidth="1" opacity="0.24" />

      {/* Festive Marigold Toran Garland Across Top */}
      <path d="M0 14 Q60 36 120 16 Q180 36 240 14" stroke="#4D8A5A" strokeWidth="2.6" opacity="0.9" />
      {[28, 60, 92, 148, 180, 212].map((cx, i) => (
        <g key={cx} transform={`translate(${cx} ${i % 2 === 0 ? 22 : 26})`}>
          <circle r="6" fill={i % 2 === 0 ? '#FFA52C' : '#F4C63D'} />
          <circle r="2.4" fill="#7C1621" />
        </g>
      ))}

      {/* Warm Halo */}
      <circle cx="120" cy="84" r="56" fill="url(#muhHalo)" />

      {/* Rising Sun & Crescent Flanking */}
      <g transform="translate(46 76)" opacity="0.92">
        <circle r="11.5" fill="#FFD166" />
        <path
          d="M0 -19 V-14.5 M0 14.5 V19 M-19 0 H-14.5 M14.5 0 H19 M-13 -13 L-9.5 -9.5 M9.5 9.5 L13 13 M13 -13 L9.5 -9.5 M-9.5 9.5 L-13 13"
          stroke="#FFE694"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
      <path
        d="M198 62 A14 14 0 1 0 198 90 A10.5 10.5 0 1 1 198 62 Z"
        fill="#FFF1C2"
        opacity="0.92"
      />

      {/* Sacred Copper Purnakalash Centerpiece */}
      <g transform="translate(120 84)">
        <path d="M0 -20 C-13 -31 -26 -29 -31 -20 C-20 -15 -9 -15 0 -20 Z" fill="#3B8C5E" />
        <path d="M0 -20 C13 -31 26 -29 31 -20 C20 -15 9 -15 0 -20 Z" fill="#3B8C5E" />
        <path d="M-4 -20 C-11 -34 -18 -37 -22 -31 C-17 -24 -11 -20 -4 -20 Z" fill="#4FA673" />
        <path d="M4 -20 C11 -34 18 -37 22 -31 C17 -24 11 -20 4 -20 Z" fill="#4FA673" />
        <ellipse cx="0" cy="-26" rx="11" ry="13" fill="#7A411F" stroke="#F2CF7C" strokeWidth="1.3" />
        <path
          d="M-14 -16 H14 L11 -8 C22 -4 26 7 22 20 C19 29 11 34 0 34 C-11 34 -19 29 -22 20 C-26 7 -22 -4 -11 -8 L-14 -16 Z"
          fill="#E58C26"
          stroke="#FFE294"
          strokeWidth="1.6"
        />
        <path d="M-21 8 Q0 15 21 8" stroke="#FFF2C6" strokeWidth="1.4" opacity="0.88" />
        <text
          x="0"
          y="23"
          textAnchor="middle"
          fill="#6E141E"
          fontSize="14"
          fontWeight="700"
          fontFamily="Georgia, serif"
        >
          ॐ
        </text>
      </g>
    </svg>
  );
}

export function FamilyGridArt({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 220"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      className={`h-full w-full ${className}`}
    >
      <defs>
        <linearGradient id="famArtBg" x1="0" y1="0" x2="240" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1B3C2E" />
          <stop offset="50%" stopColor="#2A5844" />
          <stop offset="100%" stopColor="#3B1018" />
        </linearGradient>
        <radialGradient id="famLampGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE182" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#F08A24" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="220" fill="url(#famArtBg)" />

      {/* Courtyard Mehrab Arch Silhouette + Floor Rangoli */}
      <path
        d="M22 208 V50 C22 26 68 20 120 10 C172 20 218 26 218 50 V208"
        stroke="#F2CF7C"
        strokeWidth="1.4"
        opacity="0.58"
      />
      <ellipse cx="120" cy="176" rx="76" ry="22" stroke="#F2CF7C" strokeWidth="1" strokeDasharray="3 5" opacity="0.28" />
      <circle cx="120" cy="82" r="56" fill="url(#famLampGlow)" />

      {/* Three Connected Family Diyas (Elders, Parents, Children) */}
      {[
        { x: 60, y: 92, s: 0.78 },
        { x: 120, y: 80, s: 1.1 },
        { x: 180, y: 92, s: 0.78 },
      ].map((d, i) => (
        <g key={i} transform={`translate(${d.x} ${d.y}) scale(${d.s})`}>
          <path d="M0 -24 C5 -14 7 -8 7 -3 C7 1.5 3.8 4.5 0 4.5 C-3.8 4.5 -7 1.5 -7 -3 C-7 -8 -5 -14 0 -24 Z" fill="#F48B1E" />
          <path d="M0 -18 C3 -11 4.2 -7 4.2 -3 C4.2 0 2.4 2.2 0 2.2 C-2.4 2.2 -4.2 0 -4.2 -3 C-4.2 -7 -3 -11 0 -18 Z" fill="#FFE68C" />
          <path
            d="M-22 5 C-14 2.5 14 2.5 22 5 C19 16 11 22 0 22 C-11 22 -19 16 -22 5 Z"
            fill="#CFA146"
            stroke="#FFF0BC"
            strokeWidth="1.2"
          />
          <path d="M-10 22 H10 L8 26 H-8 Z" fill="#9A681C" />
        </g>
      ))}

      {/* Floating Golden Sparks */}
      <circle cx="88" cy="40" r="2.2" fill="#FFE68C" opacity="0.88" />
      <circle cx="152" cy="38" r="2.2" fill="#FFE68C" opacity="0.88" />
      <circle cx="120" cy="26" r="2.6" fill="#FFF3C4" opacity="0.92" />
    </svg>
  );
}

export function GuideGridArt({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 220"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      className={`h-full w-full ${className}`}
    >
      <defs>
        <linearGradient id="guiArtBg" x1="0" y1="0" x2="240" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#161D3A" />
          <stop offset="52%" stopColor="#2B244B" />
          <stop offset="100%" stopColor="#4A121D" />
        </linearGradient>
      </defs>
      <rect width="240" height="220" fill="url(#guiArtBg)" />

      {/* Subtle Lahiri Astronomical Orbit & Stars Spanning Entire Card */}
      <path d="M16 122 Q120 18 224 122" stroke="#F2CF7C" strokeWidth="1.1" strokeDasharray="3 4" opacity="0.6" />
      <path d="M10 184 Q120 132 230 184" stroke="#F2CF7C" strokeWidth="1" strokeDasharray="2 6" opacity="0.28" />
      <circle cx="120" cy="116" r="92" stroke="#F2CF7C" strokeWidth="0.8" opacity="0.2" />
      {[
        [36, 36, 2],
        [68, 22, 1.5],
        [178, 26, 2],
        [204, 44, 1.5],
        [120, 20, 2.4],
        [34, 164, 1.5],
        [206, 158, 1.8],
      ].map(([cx, cy, r], idx) => (
        <circle key={idx} cx={cx} cy={cy} r={r} fill="#FFE694" opacity="0.88" />
      ))}

      {/* Classical Palm-Leaf Pothi Manuscript Scroll */}
      <g transform="translate(42 52)">
        <rect
          x="8"
          y="4"
          width="140"
          height="58"
          rx="7"
          fill="#F9ECD2"
          stroke="#CFA146"
          strokeWidth="1.6"
        />
        <rect x="2" y="0" width="9" height="66" rx="4" fill="#9E6220" stroke="#F4D382" strokeWidth="1" />
        <rect x="145" y="0" width="9" height="66" rx="4" fill="#9E6220" stroke="#F4D382" strokeWidth="1" />
        <line x1="22" y1="20" x2="56" y2="20" stroke="#8E4E24" strokeWidth="1.5" opacity="0.68" />
        <line x1="22" y1="32" x2="52" y2="32" stroke="#8E4E24" strokeWidth="1.5" opacity="0.54" />
        <line x1="22" y1="44" x2="56" y2="44" stroke="#8E4E24" strokeWidth="1.5" opacity="0.54" />

        <line x1="100" y1="20" x2="134" y2="20" stroke="#8E4E24" strokeWidth="1.5" opacity="0.68" />
        <line x1="104" y1="32" x2="134" y2="32" stroke="#8E4E24" strokeWidth="1.5" opacity="0.54" />
        <line x1="100" y1="44" x2="134" y2="44" stroke="#8E4E24" strokeWidth="1.5" opacity="0.54" />

        <circle cx="78" cy="33" r="16" fill="#F5E1DF" stroke="#B67B28" strokeWidth="1.2" />
        <text
          x="78"
          y="39"
          textAnchor="middle"
          fill="#741621"
          fontSize="17"
          fontWeight="700"
          fontFamily="Georgia, serif"
        >
          ॐ
        </text>
      </g>
    </svg>
  );
}

