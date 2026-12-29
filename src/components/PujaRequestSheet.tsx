import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import { toIsoDate } from '../lib/panchang';
import type { Language } from '../lib/storage';
import { BottomSheet } from './BottomSheet';

export type PujaServiceId = 'rudrabhishek' | 'satyanarayan';
export type PujaCurrency = 'INR' | 'USD';

export const WHATSAPP_COMMUNITY_URL = 'https://chat.whatsapp.com/CV2kGMxksqBJJeQb8eDrSS';

/**
 * WhatsApp number that receives puja requests: country code + number, digits only,
 * for example '919876543210'. While it is empty, requests go by email. Do not use the
 * community group link for bookings: names and gotras would be visible to the whole group.
 */
export const PUJA_WHATSAPP_NUMBER: string = '';

export const PUJA_INQUIRY_EMAIL = 'piyush12ab@gmail.com';

export const PUJA_CATALOG: Record<
  PujaServiceId,
  {
    enTitle: string;
    hiTitle: string;
    enDeity: string;
    hiDeity: string;
    enDesc: string;
    hiDesc: string;
    enIncludes: string[];
    hiIncludes: string[];
    inrPrice: string;
    usdPrice: string;
  }
> = {
  rudrabhishek: {
    enTitle: 'Vedic Rudrabhishek Puja',
    hiTitle: 'वैदिक रुद्राभिषेक पूजा',
    enDeity: 'Lord Shiva · Peace, Clarity & Family Well-being',
    hiDeity: 'भगवान शिव · शांति, स्पष्टता और पारिवारिक कल्याण',
    enDesc:
      'Performed by Vedic pandits with Rudram chanting and sacred abhishek in your family’s name and gotra—calm, transparent, and never fear-based.',
    hiDesc:
      'वैदिक पंडितों द्वारा आपके परिवार के नाम और गोत्र से संकल्प लेकर रुद्राष्टाध्यायी पाठ व अभिषेक — पूरी पारदर्शिता और सरल विधि के साथ।',
    enIncludes: [
      'Personal family Sankalp (Name & Gotra)',
      'Full recorded Sankalp & Puja video',
      'Simple English & Hindi guide to the mantras chanted',
    ],
    hiIncludes: [
      'आपके परिवार के नाम और गोत्र से व्यक्तिगत संकल्प',
      'संकल्प और पूजा का संपूर्ण वीडियो',
      'पाठ किए गए मंत्रों का सरल हिंदी व अंग्रेज़ी अर्थ',
    ],
    inrPrice: '₹7,999',
    usdPrice: '$99 USD',
  },
  satyanarayan: {
    enTitle: 'Shri Satyanarayan Katha & Puja',
    hiTitle: 'श्री सत्यनारायण कथा एवं पूजा',
    enDeity: 'Lord Vishnu · Gratitude, New Beginnings & Purnima',
    hiDeity: 'भगवान विष्णु · कृतज्ञता, शुभ आरम्भ और पूर्णिमा',
    enDesc:
      'Ideal for Purnima, Griha Pravesh, birthdays, anniversaries, or family milestones. Performed with complete traditional Katha and clear explanation for all ages.',
    hiDesc:
      'पूर्णिमा, गृह प्रवेश, जन्मदिन, वर्षगाँठ या परिवार के शुभ अवसरों के लिए उपयुक्त — पारंपरिक कथा पाठ और स्पष्ट मार्गदर्शन के साथ।',
    enIncludes: [
      'Family Sankalp & traditional 5-chapter Katha',
      'Recorded Sankalp & Aarti video for family viewing',
      'Plain-language summary for elders, children & NRIs',
    ],
    hiIncludes: [
      'परिवार का संकल्प और पारंपरिक पाँच अध्याय कथा',
      'परिवार के साथ देखने हेतु संकल्प व आरती वीडियो',
      'बड़ों, बच्चों और प्रवासी परिवारों हेतु सरल विवरण',
    ],
    inrPrice: '₹7,999',
    usdPrice: '$99 USD',
  },
};

interface PujaRequestSheetProps {
  pujaId: PujaServiceId | null;
  initialCurrency: PujaCurrency;
  defaultName: string;
  lang: Language;
  onClose: () => void;
  onToast: (msg: string) => void;
}

export function PujaRequestSheet({
  pujaId,
  initialCurrency,
  defaultName,
  lang,
  onClose,
  onToast,
}: PujaRequestSheetProps) {
  const hi = lang === 'hi';
  const [currency, setCurrency] = useState<PujaCurrency>(initialCurrency);
  const [devoteeName, setDevoteeName] = useState(defaultName);
  const [gotra, setGotra] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (pujaId) {
      setCurrency(initialCurrency);
      setDevoteeName(defaultName);
      setGotra('');
      setPreferredDate('');
      setNotes('');
      setCopied(false);
    }
  }, [pujaId, initialCurrency, defaultName]);

  const item = pujaId ? PUJA_CATALOG[pujaId] : null;
  const priceLabel = item ? (currency === 'INR' ? item.inrPrice : item.usdPrice) : '';

  const buildRequestText = () => {
    if (!item) return '';
    return [
      `Om · Panchdeep Sankalp Puja Request`,
      `Puja: ${item.enTitle} (${item.hiTitle})`,
      `Dakshina / Fee: ${priceLabel} (${currency === 'USD' ? 'NRI / Global' : 'India'})`,
      `Devotee / Family Name: ${devoteeName.trim() || '(to be shared)'}`,
      `Gotra: ${gotra.trim() || '(not specified)'}`,
      `Preferred Date / Occasion: ${preferredDate || '(flexible / next auspicious date)'}`,
      notes.trim() ? `Notes: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleCopySummary = async () => {
    const summary = buildRequestText();
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      trackEvent('puja_inquiry_copied', { puja: pujaId ?? '', currency });
      onToast(hi ? 'संकल्प विवरण कॉपी हो गया' : 'Sankalp details copied');
    } catch {
      setCopied(false);
      onToast(
        hi
          ? `कॉपी नहीं हो सका — कृपया ${PUJA_INQUIRY_EMAIL} पर लिखें`
          : `Could not copy. Please write to ${PUJA_INQUIRY_EMAIL}`
      );
    }
  };

  const buildMailtoHref = () => {
    if (!item) return `mailto:${PUJA_INQUIRY_EMAIL}`;
    const subject = `Panchdeep Puja Inquiry: ${item.enTitle} (${priceLabel})`;
    const body = buildRequestText();
    return `mailto:${PUJA_INQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <BottomSheet
      open={Boolean(pujaId)}
      title={item ? (hi ? item.hiTitle : item.enTitle) : ''}
      onClose={onClose}
    >
      {item && (
        <div className="space-y-4">
          <div className="rounded-xl border border-[var(--gold)]/70 bg-[var(--gold-soft)] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[var(--primary)]">
                {hi ? item.hiDeity : item.enDeity}
              </p>
              <span className="font-display text-xl font-bold text-[var(--primary)] tabular-nums">
                {priceLabel}
              </span>
            </div>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {hi
                ? 'यहाँ कोई भुगतान नहीं होता। विवरण भेजें, फिर हम तारीख, समय और पंडित जी की जानकारी की पुष्टि करेंगे।'
                : 'No payment is taken here. Send your details and we will confirm the date, timing, and pandit with you first.'}
            </p>
          </div>

          {/* Currency Switch */}
          <div>
            <span className="mb-1.5 block text-sm font-medium">
              {hi ? 'स्थान / शुल्क चुनें' : 'Select Region & Dakshina'}
            </span>
            <div
              role="group"
              aria-label="Currency"
              className="grid grid-cols-2 gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-1"
            >
              <button
                type="button"
                onClick={() => setCurrency('INR')}
                aria-pressed={currency === 'INR'}
                className={`min-h-[44px] rounded-lg px-3 text-sm font-semibold transition-colors ${
                  currency === 'INR'
                    ? 'bg-[var(--primary)] text-white'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                India · {item.inrPrice}
              </button>
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                aria-pressed={currency === 'USD'}
                className={`min-h-[44px] rounded-lg px-3 text-sm font-semibold transition-colors ${
                  currency === 'USD'
                    ? 'bg-[var(--primary)] text-white'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                NRI · {item.usdPrice}
              </button>
            </div>
          </div>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium">
              {hi ? 'यजमान / परिवार का नाम' : 'Devotee / Family Name'}
            </span>
            <input
              type="text"
              value={devoteeName}
              onChange={(e) => setDevoteeName(e.target.value)}
              placeholder={hi ? 'जैसे: राजेश एवं सुनीता शर्मा' : 'e.g. Rajesh & Sunita Sharma'}
              className="min-h-[46px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 text-base text-[var(--text)] sm:text-sm"
            />
          </label>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium">
                {hi ? 'गोत्र (वैकल्पिक)' : 'Gotra (Optional)'}
              </span>
              <input
                type="text"
                value={gotra}
                onChange={(e) => setGotra(e.target.value)}
                placeholder={hi ? 'जैसे: भारद्वाज / कश्यप' : 'e.g. Bharadwaj / Kashyap'}
                className="min-h-[46px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 text-base text-[var(--text)] sm:text-sm"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm font-medium">
                {hi ? 'संभावित तारीख (वैकल्पिक)' : 'Preferred Date (Optional)'}
              </span>
              <input
                type="date"
                min={toIsoDate(new Date())}
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="min-h-[46px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 text-base text-[var(--text)] sm:text-sm"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium">
              {hi ? 'विशेष अवसर या संदेश (वैकल्पिक)' : 'Occasion or Note (Optional)'}
            </span>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                hi
                  ? 'जैसे: पूर्णिमा, जन्मदिन, गृह प्रवेश या समय क्षेत्र (EST/GMT/IST)'
                  : 'e.g. Purnima, birthday, Griha Pravesh, or your timezone (EST/GMT/IST)'
              }
              className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-3 text-base text-[var(--text)] sm:text-sm"
            />
          </label>

          {/* The form details travel with the message, whichever way it is sent */}
          <div className="space-y-2.5 pt-1">
            {PUJA_WHATSAPP_NUMBER && (
              <a
                href={`https://wa.me/${PUJA_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  buildRequestText()
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('puja_whatsapp_clicked', { puja: pujaId ?? '', currency })}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#2C6E4C] px-4 text-base font-semibold text-white active:scale-[0.98]"
              >
                <span>{hi ? 'WhatsApp पर अनुरोध भेजें' : 'Send request on WhatsApp'}</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            )}

            <a
              href={buildMailtoHref()}
              onClick={() => trackEvent('puja_email_clicked', { puja: pujaId ?? '', currency })}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-4 text-base font-semibold text-white transition-colors hover:bg-[var(--primary-hover)] active:scale-[0.98]"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{hi ? 'ईमेल से अनुरोध भेजें' : 'Send request by email'}</span>
            </a>

            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-4 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--gold)] active:scale-[0.98]"
            >
              {copied ? (
                <Check className="h-4 w-4 text-[var(--good)]" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span>
                {copied
                  ? hi
                    ? 'संकल्प विवरण कॉपी हो गया'
                    : 'Sankalp Details Copied'
                  : hi
                    ? 'विवरण कॉपी करें'
                    : 'Copy details instead'}
              </span>
            </button>

            <p className="text-center text-xs text-[var(--text-soft)]">
              {hi ? 'सीधा ईमेल पता: ' : 'Direct inquiry email: '}
              <a
                href={buildMailtoHref()}
                className="font-semibold text-[var(--primary)] inline-flex min-h-[44px] items-center hover:underline"
              >
                {PUJA_INQUIRY_EMAIL}
              </a>
            </p>
          </div>
        </div>
      )}
    </BottomSheet>
  );
}
