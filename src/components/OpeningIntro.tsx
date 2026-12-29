import { useEffect, useState } from 'react';
import type { Language } from '../lib/storage';
import { SacredMandalaSvg } from './HeritageArt';

interface OpeningIntroProps {
  lang: Language;
  onFinish: () => void;
}

export function OpeningIntro({ lang, onFinish }: OpeningIntroProps) {
  const [lit, setLit] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Respect prefers-reduced-motion: skip immediately
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      onFinish();
      return;
    }

    const tLit = window.setTimeout(() => setLit(true), 80);
    const tFade = window.setTimeout(() => setFading(true), 1000);
    const tDone = window.setTimeout(() => onFinish(), 1300);

    return () => {
      window.clearTimeout(tLit);
      window.clearTimeout(tFade);
      window.clearTimeout(tDone);
    };
  }, [onFinish]);

  return (
    <div
      role="dialog"
      onClick={onFinish}
      aria-label={lang === 'hi' ? 'पंचदीप स्वागत' : 'Welcome to Panchdeep'}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#4A0C14] via-[#6E141E] to-[#3B0A10] px-6 text-[#FAF2E2] transition-opacity duration-300 dark:from-[#0A0E1E] dark:via-[#141C38] dark:to-[#0A0E1E] ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle Background Mandala */}
      <SacredMandalaSvg className="absolute h-[320px] w-[320px] text-[#E8C26E] opacity-20 sm:h-[360px] sm:w-[360px]" />

      {/* Skip Button */}
      <button
        type="button"
        onClick={onFinish}
        className="absolute right-4 top-[calc(1rem+env(safe-area-inset-top,0px))] z-10 min-h-[44px] rounded-xl border border-[#E8C26E]/40 bg-black/20 px-4 text-sm font-medium text-[#FAF2E2] transition-colors hover:bg-black/35 active:scale-95"
      >
        {lang === 'hi' ? 'आगे बढ़ें' : 'Skip'}
      </button>

      {/* Official Panchdeep Five-Flame Lotus Medallion Reveal */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <div
          className={`flex h-32 w-32 items-center justify-center overflow-hidden rounded-3xl border-2 border-[#F5D383]/85 bg-[#520B13] transition-all duration-700 sm:h-36 sm:w-36 ${
            lit
              ? 'scale-105 opacity-100 shadow-[0_0_46px_rgba(244,173,66,0.52)]'
              : 'scale-95 opacity-80 shadow-[0_0_16px_rgba(244,173,66,0.18)]'
          }`}
        >
          <img
            src={`${import.meta.env.BASE_URL}icon-512.png`}
            alt="Panchdeep Five-Flame Lotus Emblem"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>

        <p className="animate-intro mt-3 font-display text-lg tracking-wider text-[#F2CF7C]">
          ॐ · शुभं भवतु
        </p>

        <h1 className="animate-intro mt-1 font-display text-4xl font-bold tracking-wide text-[#FFF8EA] sm:text-5xl">
          {lang === 'hi' ? 'पंचदीप' : 'Panchdeep'}
        </h1>

        <p className="animate-intro mt-2 max-w-xs text-sm text-[#EAD8BE]">
          {lang === 'hi'
            ? 'आपके परिवार का पावन दैनिक पंचांग और अंक कैलेंडर'
            : "Your family's sacred daily panchang & heritage calendar"}
        </p>
      </div>
    </div>
  );
}
