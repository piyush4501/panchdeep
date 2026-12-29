import { useState } from 'react';
import { Trash2, UserCog } from 'lucide-react';
import type { AppState, CalendarTradition } from '../lib/storage';
import { getDict } from '../lib/translations';
import {
  LotusIcon,
  LotusVineDivider,
  ManuscriptCard,
  OmIcon,
  TraditionNote,
} from './HeritageArt';

interface GuideScreenProps {
  state: AppState;
  onChangeTradition: (tradition: CalendarTradition) => void;
  onOpenProfile: () => void;
  onDeleteAllData: () => void;
}

export function GuideScreen({
  state,
  onChangeTradition,
  onOpenProfile,
  onDeleteAllData,
}: GuideScreenProps) {
  const dict = getDict(state.lang);
  const hi = state.lang === 'hi';
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
          <OmIcon className="text-sm text-[var(--gold)]" />
          <span>{hi ? 'परंपरा, गणना और विश्वास' : 'Tradition, Method & Trust'}</span>
        </p>
        <h1 className="mt-0.5 text-3xl font-bold sm:text-4xl">{dict.guideTitle}</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">{dict.guideSubtitle}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* 1. Astronomy & Tradition */}
        <ManuscriptCard highlighted>
          <div className="flex items-center gap-2.5">
            <LotusIcon className="h-6 w-6 shrink-0 text-[var(--gold)]" />
            <h2 className="text-2xl font-bold">
              {hi
                ? '1. पंचांग परंपरा और खगोलीय गणना'
                : '1. Panchang Tradition & Astronomy'}
            </h2>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
            {hi
              ? 'पंचदीप आधुनिक दृक गणित (Drik Ganita) का उपयोग करता है। सूर्य और चंद्रमा की स्थिति की गणना Jean Meeus के खगोलीय सूत्रों से और सूर्योदय-सूर्यास्त NOAA सौर समीकरणों से आपके चुने हुए शहर के अक्षांश-देशांतर (IST +05:30) के अनुसार की जाती है।'
              : 'Panchdeep uses modern Drik Ganita astronomy directly in your browser. Sun and Moon positions are computed from Jean Meeus astronomical equations, and sunrise/sunset from NOAA solar equations for your city’s exact latitude and longitude in IST (+05:30).'}
          </p>

          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[var(--text-muted)]">
            <li>
              {hi
                ? 'अयनांश: लाहिड़ी (चित्रापक्ष) — भारत की पंचांग सुधार समिति (1955) का मानक।'
                : 'Ayanamsa: Lahiri (Chitrapaksha), adopted by India’s Calendar Reform Committee (1955).'}
            </li>
            <li>
              {hi
                ? 'उदया तिथि: सूर्योदय के समय जो तिथि सक्रिय होती है, वही दिन की प्रमुख तिथि दिखाई जाती है, साथ ही सटीक समाप्ति समय भी।'
                : 'Udaya Tithi: The Tithi active at local sunrise is displayed as the day’s primary Tithi alongside its transition time.'}
            </li>
            <li>
              {hi
                ? 'त्योहार की तारीख: हर त्योहार सूर्योदय की तिथि से तय नहीं होता। दीपावली में सूर्यास्त के बाद की अमावस्या, महाशिवरात्रि में मध्यरात्रि की चतुर्दशी और करवा चौथ में चंद्रोदय की चतुर्थी देखी जाती है। इसलिए त्योहार उदया तिथि से एक दिन पहले भी हो सकता है।'
                : 'Festival dates: Not every festival follows the sunrise Tithi. Diwali needs Amavasya after sunset, Maha Shivaratri needs Chaturdashi at midnight, and Karwa Chauth needs Chaturthi at moonrise. A festival can therefore fall a day before its Udaya Tithi.'}
            </li>
            <li>
              {hi
                ? 'ईमानदार सीमा: ऑफ़लाइन खगोलीय मॉडल के कारण मुद्रित क्षेत्रीय पंचांग से 2–5 मिनट का अंतर संभव है। स्मार्त व वैष्णव एकादशी या ग्रहण के लिए अपने स्थानीय पंचांग व पंडित जी से पुष्टि करें।'
                : 'Honest accuracy limit: Because this runs locally without a massive server ephemeris table, transition times may vary by ~2–5 minutes from printed regional panchangs. Confirm Smarta/Vaishnava fasting rules and eclipses with your pandit.'}
            </li>
          </ul>

          {/* Inline Tradition Switcher */}
          <div className="mt-5 border-t border-[var(--border)] pt-4">
            <p className="text-xs font-semibold text-[var(--text)]">{dict.traditionLabel}</p>
            <div
              role="radiogroup"
              aria-label={dict.traditionLabel}
              className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2"
            >
              <button
                type="button"
                role="radio"
                aria-checked={state.tradition === 'purnimant'}
                onClick={() => onChangeTradition('purnimant')}
                className={`min-h-[44px] rounded-xl border px-3.5 py-2 text-left text-sm font-semibold transition-colors ${
                  state.tradition === 'purnimant'
                    ? 'border-[var(--gold)] bg-[var(--primary)] text-white'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text)]'
                }`}
              >
                {dict.traditionPurnimant}
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={state.tradition === 'amant'}
                onClick={() => onChangeTradition('amant')}
                className={`min-h-[44px] rounded-xl border px-3.5 py-2 text-left text-sm font-semibold transition-colors ${
                  state.tradition === 'amant'
                    ? 'border-[var(--gold)] bg-[var(--primary)] text-white'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text)]'
                }`}
              >
                {dict.traditionAmant}
              </button>
            </div>
          </div>
        </ManuscriptCard>

        {/* 2. Numerology & Privacy */}
        <ManuscriptCard>
          <h2 className="text-2xl font-bold">
            {hi
              ? '2. अंक ज्योतिष और मनोरंजन के फीचर्स'
              : '2. Numerology & Playful Features'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
            {hi
              ? 'हम हर गणना का पूरा तरीका ("हमने यह कैसे निकाला") दिखाते हैं: मूलांक (जन्मदिन), भाग्यांक (पूरी जन्मतिथि), कैल्डियन नाम अंक (A–Z), नवग्रह चक्र (1–9) और लो शू ग्रिड (DD-MM-YYYY के अंक)।'
              : 'Every number shows its step-by-step arithmetic ("How we calculated this"): Mulank (birth day), Bhagyank / Life Path (full birth date), Chaldean Name Number (English A–Z), the Navagraha Ring (1–9), and the Lo Shu Grid (DD-MM-YYYY digits).'}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
            {hi
              ? 'परिवार जोड़ी तालमेल (Pair View) स्पष्ट रूप से "मनोरंजन के लिए" चिह्नित है — यह पारंपरिक वैदिक अष्टकूट या कुंडली मिलान नहीं है। हमारा वादा है: कोई डराने वाली भविष्यवाणी नहीं, कोई रत्न या महंगे "उपाय" की बिक्री नहीं।'
              : 'The Family Pair View is clearly labelled "For fun · Not a traditional Vedic method"—it is not Ashtakoot or Kundli matching. Our promise: zero fear-based predictions, zero doom claims, and zero gemstone or remedy sales.'}
          </p>

          <LotusVineDivider className="my-5" />

          <h2 className="text-2xl font-bold">
            {hi ? '3. गोपनीयता और आपका डेटा' : '3. Privacy & Your Data Control'}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            {dict.privacyShort}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenProfile}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-4 text-sm font-medium text-[var(--text)] hover:border-[var(--gold)]"
            >
              <UserCog className="h-4 w-4" aria-hidden="true" />
              <span>{dict.editProfileBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--avoid-bg)] px-4 text-sm font-semibold text-[var(--avoid)]"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>{dict.deleteDataBtn}</span>
            </button>
          </div>

          {confirmDelete && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-[var(--avoid)] bg-[var(--avoid-bg)] p-4"
            >
              <p className="text-sm font-bold text-[var(--text)]">{dict.deleteConfirmTitle}</p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">{dict.deleteConfirmDesc}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onDeleteAllData();
                    setConfirmDelete(false);
                  }}
                  className="min-h-[44px] rounded-xl bg-[var(--avoid)] px-4 text-sm font-semibold text-white"
                >
                  {dict.confirmDelete}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="min-h-[44px] rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--text)]"
                >
                  {dict.cancel}
                </button>
              </div>
            </div>
          )}
        </ManuscriptCard>
      </div>

      <TraditionNote lang={state.lang} tradition={state.tradition} />
    </div>
  );
}
