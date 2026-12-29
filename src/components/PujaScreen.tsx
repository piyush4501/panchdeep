import { useState } from 'react';
import { ArrowRight, Check, ExternalLink, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import type { AppState } from '../lib/storage';
import {
  GlowingDiyaSvg,
  KalashIcon,
  LotusVineDivider,
  ManuscriptCard,
  MarigoldDivider,
  OmIcon,
  RevealSection,
  SacredMandalaSvg,
  TempleArchFrameSvg,
  TraditionNote,
} from './HeritageArt';
import {
  PUJA_CATALOG,
  PUJA_INQUIRY_EMAIL,
  WHATSAPP_COMMUNITY_URL,
  type PujaCurrency,
  type PujaServiceId,
} from './PujaRequestSheet';

interface PujaScreenProps {
  state: AppState;
  onOpenPuja: (id: PujaServiceId, currency: PujaCurrency) => void;
}

export function PujaScreen({ state, onOpenPuja }: PujaScreenProps) {
  const [pujaCurrency, setPujaCurrency] = useState<PujaCurrency>('INR');
  const hi = state.lang === 'hi';

  const steps = hi
    ? [
        {
          num: '01',
          title: 'अपना संकल्प साझा करें',
          body: 'रुद्राभिषेक या सत्यनारायण पूजा चुनें और परिवार का नाम, गोत्र व संभावित तारीख फ़ॉर्म में भरकर भेजें। कोई अग्रिम भुगतान नहीं।',
        },
        {
          num: '02',
          title: 'तिथि, मुहूर्त व पंडित जी की पुष्टि',
          body: 'हमारे समन्वयक आपके साथ शुभ तिथि, समय (IST या आपके NRI समय क्षेत्र के अनुसार) और पंडित जी का परिचय साझा करके पुष्टि करेंगे।',
        },
        {
          num: '03',
          title: 'पूर्ण पूजा वीडियो और सरल मंत्रार्थ',
          body: 'पूजा के बाद आपके परिवार के संकल्प का वीडियो और पाठ किए गए मंत्रों का सरल हिंदी व अंग्रेज़ी विवरण साझा किया जाता है।',
        },
      ]
    : [
        {
          num: '01',
          title: 'Share Your Family Sankalp',
          body: 'Choose Rudrabhishek or Satyanarayan Puja and send your family name, gotra, and preferred date with the request form. No payment is taken on the site.',
        },
        {
          num: '02',
          title: 'Confirm Date, Muhurat & Pandit',
          body: 'We confirm an auspicious date, timing suited to IST or your NRI timezone, and who the pandit is with you directly before anything is scheduled.',
        },
        {
          num: '03',
          title: 'Receive Sankalp Video & Meaning Guide',
          body: 'After the ceremony, receive your personalized Sankalp & Puja video along with a calm, plain-language English & Hindi guide to the mantras chanted.',
        },
      ];

  return (
    <div className="space-y-6">
      {/* Devotional Puja Sanctuary Banner */}
      <section className="relative isolate overflow-hidden rounded-3xl border border-[var(--gold)] bg-gradient-to-b from-[#5A0E17] via-[#741621] to-[#4E0D15] px-4 pb-6 pt-9 text-[#FAF2E2] shadow-[0_14px_38px_-14px_rgba(74,12,20,0.45)] sm:px-8 sm:pb-7 sm:pt-11 dark:from-[#101730] dark:via-[#192347] dark:to-[#0E1429]">
        <TempleArchFrameSvg className="absolute left-0 right-0 top-0 h-16 w-full text-[#2D050A] sm:h-20 dark:text-[#080B18]" />
        <SacredMandalaSvg className="absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 text-[#F2CF7C] opacity-15 sm:h-[360px] sm:w-[360px]" />

        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="font-display text-sm tracking-widest text-[#F5D383] sm:text-base">
            ॐ · {hi ? 'ऑनलाइन संकल्प पूजा' : 'Online Puja & Sankalp'} · शुभम्
          </p>

          <div className="mt-2 flex items-center justify-center gap-3 sm:gap-6">
            <GlowingDiyaSvg lit size={36} className="hidden shrink-0 sm:block" />
            <h1 className="font-display text-3xl font-bold leading-tight text-[#FFF9EE] sm:text-5xl">
              {hi ? 'वैदिक पूजा एवं संकल्प सेवा' : 'Authentic Vedic Puja Seva'}
            </h1>
            <GlowingDiyaSvg lit size={36} className="hidden shrink-0 sm:block" />
          </div>

          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#EFE1C6] sm:text-base">
            {hi
              ? 'भारत और प्रवासी (NRI) परिवारों के लिए शुद्ध, पारदर्शी और शांत वैदिक अनुष्ठान — बिना किसी डर, दबाव या छिपे शुल्क के।'
              : 'Reverent, transparent Vedic ceremonies performed by Vedic pandits for families in India and NRIs worldwide — calm, honest, and never fear-based.'}
          </p>

          {/* Currency Switcher */}
          <div
            role="group"
            aria-label={hi ? 'मुद्रा चुनें' : 'Select currency'}
            className="mt-5 inline-grid grid-cols-2 rounded-xl border border-[#F2CF7C]/50 bg-black/25 p-1"
          >
            <button
              type="button"
              onClick={() => setPujaCurrency('INR')}
              aria-pressed={pujaCurrency === 'INR'}
              className={`min-h-[44px] rounded-lg px-4 text-xs font-semibold transition-colors sm:text-sm ${
                pujaCurrency === 'INR'
                  ? 'bg-[#F5D383] text-[#1E0C09]'
                  : 'text-[#EFE1C6] hover:text-white'
              }`}
            >
              India · ₹7,999
            </button>
            <button
              type="button"
              onClick={() => setPujaCurrency('USD')}
              aria-pressed={pujaCurrency === 'USD'}
              className={`min-h-[44px] rounded-lg px-4 text-xs font-semibold transition-colors sm:text-sm ${
                pujaCurrency === 'USD'
                  ? 'bg-[#F5D383] text-[#1E0C09]'
                  : 'text-[#EFE1C6] hover:text-white'
              }`}
            >
              NRI · $99 USD
            </button>
          </div>
        </div>
      </section>

      {/* Two Core Pujas: Rudrabhishek & Satyanarayan */}
      <RevealSection>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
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
                        <h2 className="mt-0.5 text-2xl font-bold leading-snug">
                          {hi ? puja.hiTitle : puja.enTitle}
                        </h2>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-baseline gap-2 sm:block sm:text-right">
                      <p className="font-display text-2xl font-bold text-[var(--primary)] tabular-nums sm:text-3xl">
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

                  <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
                    {hi ? puja.hiDesc : puja.enDesc}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-[var(--border)] pt-3.5">
                    {includes.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[var(--text)]"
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

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
                  <span className="text-xs text-[var(--text-soft)]">
                    {hi
                      ? 'पहले तारीख और पंडित जी की पुष्टि, कोई अग्रिम शुल्क नहीं'
                      : 'Confirm date & pandit first — no upfront fee'}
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
      </RevealSection>

      <MarigoldDivider />

      {/* 3-Step Transparent Process */}
      <RevealSection>
        <div className="space-y-4">
          <div>
            <p className="text-xs font-semibold text-[var(--accent)]">
              ॐ · {hi ? 'सरल और पारदर्शी प्रक्रिया' : 'Simple & Transparent Process'}
            </p>
            <h2 className="mt-0.5 text-2xl font-bold sm:text-3xl">
              {hi ? 'ऑनलाइन संकल्प पूजा कैसे होती है?' : 'How Your Online Puja Works'}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {steps.map((s) => (
              <ManuscriptCard key={s.num}>
                <p className="font-display text-2xl font-bold text-[var(--gold)] tabular-nums">
                  {s.num}.
                </p>
                <h3 className="mt-1 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{s.body}</p>
              </ManuscriptCard>
            ))}
          </div>
        </div>
      </RevealSection>

      <LotusVineDivider />

      {/* Direct Email Inquiry + Zero-Fear Promise + WhatsApp Community */}
      <RevealSection>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <ManuscriptCard className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--tulsi)]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{hi ? 'पंचदीप का विश्वास' : 'Our Zero-Fear Puja Promise'}</span>
              </div>
              <h2 className="mt-1 text-2xl font-bold">
                {hi ? 'केवल शुद्ध भक्ति — कोई दोष भय नहीं' : 'Pure Devotion — Never Fear-Based'}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {hi
                  ? 'हम कभी किसी ग्रह-दोष का डर दिखाकर पूजा या रत्न नहीं बेचते। आप अपनी श्रद्धा, कृतज्ञता या परिवार के शुभ अवसर के लिए स्वयं पूजा चुनते हैं।'
                  : 'We never use dosha fear, alarming countdowns, or surprise upsells to sell rituals. Families book Rudrabhishek or Satyanarayan Puja out of gratitude, milestones, and peace of mind.'}
              </p>
            </div>

            <div className="mt-4 border-t border-[var(--border)] pt-3.5">
              <p className="text-xs text-[var(--text-soft)]">
                {hi ? 'किसी भी प्रश्न या विशेष पूजा पूछताछ हेतु ईमेल:' : 'Questions or custom family puja inquiry:'}
              </p>
              <a
                href={`mailto:${PUJA_INQUIRY_EMAIL}?subject=${encodeURIComponent(
                  'Panchdeep Online Puja Inquiry'
                )}`}
                onClick={() => trackEvent('puja_email_clicked', { puja: 'general', currency: pujaCurrency })}
                className="mt-1.5 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[var(--primary)] hover:underline"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{PUJA_INQUIRY_EMAIL}</span>
              </a>
            </div>
          </ManuscriptCard>

          <div className="flex flex-col justify-between rounded-2xl border border-[var(--gold)]/85 bg-gradient-to-br from-[#1A3B2B] via-[#214B37] to-[#153023] p-5 text-[#F6FBF8] shadow-[0_10px_28px_-14px_rgba(20,54,39,0.5)] sm:p-6 lg:col-span-7">
            <div className="flex items-start gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#F2CF7C]/55 bg-black/20">
                <MessageCircle className="h-6 w-6 text-[#F5D383]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#F5D383]">
                  {hi ? 'पंचदीप WhatsApp परिवार' : 'Panchdeep WhatsApp Community'}
                </p>
                <h2 className="mt-0.5 font-display text-2xl font-bold text-white">
                  {hi
                    ? 'रोज़ का पंचांग और व्रत की याद WhatsApp पर'
                    : 'Daily Panchang & Fast Reminders on WhatsApp'}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#D8EBE1]">
                  {hi
                    ? 'सुबह का पंचांग और एकादशी की याद के लिए समूह से जुड़ें। यह सबका साझा समूह है, इसलिए पूजा बुकिंग का नाम, गोत्र या फोन नंबर यहाँ न लिखें।'
                    : 'Join for morning Tithi and Ekadashi reminders. This is a shared group, so please send puja details with the request form and not here.'}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={WHATSAPP_COMMUNITY_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_community_clicked')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#F5D383] px-5 py-2.5 text-sm font-bold text-[#1A0D0A] transition-colors hover:bg-[#FCE2A4] active:scale-[0.98] whitespace-nowrap"
              >
                <span>{hi ? 'WhatsApp समूह से जुड़ें' : 'Join WhatsApp Community'}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${PUJA_INQUIRY_EMAIL}?subject=${encodeURIComponent(
                  'Panchdeep Online Puja Inquiry'
                )}`}
                onClick={() => trackEvent('puja_email_clicked', { puja: 'general', currency: pujaCurrency })}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#F5D383]/50 bg-black/20 px-4 py-2.5 text-sm font-semibold text-[#FFF8EA] transition-colors hover:bg-black/35 active:scale-[0.98] whitespace-nowrap"
              >
                <Mail className="h-4 w-4 text-[#F5D383]" aria-hidden="true" />
                <span>{hi ? 'ईमेल भेजें' : 'Email Inquiry'}</span>
              </a>
            </div>
          </div>
        </div>
      </RevealSection>

      <TraditionNote lang={state.lang} tradition={state.tradition} />
    </div>
  );
}
