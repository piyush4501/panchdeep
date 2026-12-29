import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, Mail, Share2, Trash2 } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import { toIsoDate } from '../lib/panchang';
import { validatePersonInput } from '../lib/numerology';
import {
  renderShareCardToCanvas,
  type ShareCardPayload,
  type ShareFormat,
} from '../lib/shareCard';
import type {
  AppState,
  CalendarTradition,
  FamilyMember,
  FamilyRelation,
  Language,
  ThemeMode,
} from '../lib/storage';
import { getDict } from '../lib/translations';
import { BottomSheet } from './BottomSheet';
import { CityPicker } from './CityPicker';
import { PUJA_INQUIRY_EMAIL } from './PujaRequestSheet';

/* =========================================================================
 * 1. PROFILE & SETTINGS SHEET
 * ========================================================================= */
interface ProfileSheetProps {
  open: boolean;
  state: AppState;
  onClose: () => void;
  onSave: (payload: {
    name: string;
    dob: string;
    cityId: string;
    lang: Language;
    tradition: CalendarTradition;
    theme: ThemeMode;
  }) => void;
  onDeleteAll: () => void;
}

export function ProfileSheet({
  open,
  state,
  onClose,
  onSave,
  onDeleteAll,
}: ProfileSheetProps) {
  const dict = getDict(state.lang);
  const [name, setName] = useState(state.profile?.name ?? '');
  const [dob, setDob] = useState(state.profile?.dob ?? '');
  const [cityId, setCityId] = useState(state.profile?.cityId ?? state.cityId);
  const [lang, setLang] = useState<Language>(state.lang);
  const [tradition, setTradition] = useState<CalendarTradition>(state.tradition);
  const [theme, setTheme] = useState<ThemeMode>(state.theme);
  const [errors, setErrors] = useState<{ name?: string; dob?: string }>({});
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (open) {
      setName(state.profile?.name ?? '');
      setDob(state.profile?.dob ?? '');
      setCityId(state.profile?.cityId ?? state.cityId);
      setLang(state.lang);
      setTradition(state.tradition);
      setTheme(state.theme);
      setErrors({});
      setConfirmDelete(false);
    }
  }, [open, state]);

  const todayIso = toIsoDate(new Date());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validatePersonInput(name, dob, state.lang);
    setErrors(errs);
    if (errs.name || errs.dob) return;
    onSave({ name: name.trim(), dob, cityId, lang, tradition, theme });
    onClose();
  };

  return (
    <BottomSheet open={open} title={dict.profileTitle} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">{dict.nameLabel}</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={dict.namePlaceholder}
            className="min-h-[44px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 text-base text-[var(--text)]"
          />
          {errors.name && (
            <span className="mt-1 block text-xs font-semibold text-[var(--avoid)]">
              {errors.name}
            </span>
          )}
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">{dict.dobLabel}</span>
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            max={todayIso}
            min="1900-01-01"
            className="min-h-[44px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 text-base text-[var(--text)]"
          />
          {errors.dob && (
            <span className="mt-1 block text-xs font-semibold text-[var(--avoid)]">
              {errors.dob}
            </span>
          )}
        </label>

        <div className="block">
          <span className="mb-1.5 block text-sm font-medium">{dict.cityLabel}</span>
          <CityPicker
            value={cityId}
            lang={state.lang}
            onChange={setCityId}
            ariaLabel={dict.cityLabel}
            fullWidth
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium">{dict.traditionLabel}</span>
            <select
              value={tradition}
              onChange={(e) => setTradition(e.target.value as CalendarTradition)}
              className="min-h-[46px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 text-base text-[var(--text)] sm:text-sm"
            >
              <option value="purnimant">{dict.traditionPurnimant}</option>
              <option value="amant">{dict.traditionAmant}</option>
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium">{dict.langLabel}</span>
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as Language)}
              className="min-h-[46px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 text-base text-[var(--text)] sm:text-sm"
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी (Hindi)</option>
            </select>
          </label>
        </div>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">{dict.themeLabel}</span>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value as ThemeMode)}
            className="min-h-[46px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 text-base text-[var(--text)] sm:text-sm"
          >
            <option value="light">{dict.themeLight}</option>
            <option value="dark">{dict.themeDark}</option>
          </select>
        </label>

        <p className="text-xs text-[var(--text-soft)]">{dict.privacyShort}</p>

        <button
          type="submit"
          className="min-h-[48px] w-full rounded-xl bg-[var(--primary)] px-4 text-base font-semibold text-white transition-colors hover:bg-[var(--primary-hover)]"
        >
          {dict.saveProfile}
        </button>
      </form>

      {(state.profile || state.family.length > 0) && (
        <div className="mt-5 border-t border-[var(--border)] pt-4">
          {!confirmDelete ? (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--avoid-bg)] px-4 text-sm font-semibold text-[var(--avoid)]"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>{dict.deleteDataBtn}</span>
            </button>
          ) : (
            <div
              role="alert"
              className="rounded-xl border border-[var(--avoid)] bg-[var(--avoid-bg)] p-4"
            >
              <p className="text-sm font-bold text-[var(--text)]">{dict.deleteConfirmTitle}</p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">{dict.deleteConfirmDesc}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onDeleteAll();
                    onClose();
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
        </div>
      )}
    </BottomSheet>
  );
}

/* =========================================================================
 * 2. FAMILY MEMBER ADD / EDIT SHEET
 * ========================================================================= */
interface FamilyMemberSheetProps {
  open: boolean;
  lang: Language;
  editingMember: FamilyMember | null;
  onClose: () => void;
  onSave: (member: { id?: string; name: string; dob: string; relation: FamilyRelation }) => void;
}

export function FamilyMemberSheet({
  open,
  lang,
  editingMember,
  onClose,
  onSave,
}: FamilyMemberSheetProps) {
  const dict = getDict(lang);
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [relation, setRelation] = useState<FamilyRelation>('parent');
  const [errors, setErrors] = useState<{ name?: string; dob?: string }>({});

  useEffect(() => {
    if (open) {
      setName(editingMember?.name ?? '');
      setDob(editingMember?.dob ?? '');
      setRelation(editingMember?.relation ?? 'parent');
      setErrors({});
    }
  }, [open, editingMember]);

  const todayIso = toIsoDate(new Date());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validatePersonInput(name, dob, lang);
    setErrors(errs);
    if (errs.name || errs.dob) return;
    onSave({
      id: editingMember?.id,
      name: name.trim(),
      dob,
      relation,
    });
    onClose();
  };

  return (
    <BottomSheet
      open={open}
      title={editingMember ? `${dict.editMember} · ${editingMember.name}` : dict.addMemberBtn}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">{dict.nameLabel}</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={dict.namePlaceholder}
            className="min-h-[44px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 text-base text-[var(--text)]"
          />
          {errors.name && (
            <span className="mt-1 block text-xs font-semibold text-[var(--avoid)]">
              {errors.name}
            </span>
          )}
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">{dict.relationLabel}</span>
          <select
            value={relation}
            onChange={(e) => setRelation(e.target.value as FamilyRelation)}
            className="min-h-[44px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 text-base text-[var(--text)]"
          >
            {(Object.entries(dict.relations) as [FamilyRelation, string][]).map(([k, lbl]) => (
              <option key={k} value={k}>
                {lbl}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">{dict.dobLabel}</span>
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            max={todayIso}
            min="1900-01-01"
            className="min-h-[44px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 text-base text-[var(--text)]"
          />
          {errors.dob && (
            <span className="mt-1 block text-xs font-semibold text-[var(--avoid)]">
              {errors.dob}
            </span>
          )}
        </label>

        <button
          type="submit"
          className="min-h-[48px] w-full rounded-xl bg-[var(--primary)] px-4 text-base font-semibold text-white transition-colors hover:bg-[var(--primary-hover)]"
        >
          {dict.saveProfile}
        </button>
      </form>
    </BottomSheet>
  );
}

/* =========================================================================
 * 3. SHARE CARD STUDIO SHEET
 * ========================================================================= */
interface ShareCardSheetProps {
  payload: ShareCardPayload | null;
  lang: Language;
  tradition: CalendarTradition;
  onClose: () => void;
  onToast: (msg: string) => void;
}

export function ShareCardSheet({
  payload,
  lang,
  tradition,
  onClose,
  onToast,
}: ShareCardSheetProps) {
  const dict = getDict(lang);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [format, setFormat] = useState<ShareFormat>('status');
  const [includeName, setIncludeName] = useState<boolean>(false);

  useEffect(() => {
    if (payload) {
      setFormat('status');
      setIncludeName(false);
    }
  }, [payload]);

  useEffect(() => {
    if (!payload || !canvasRef.current) return;
    renderShareCardToCanvas(canvasRef.current, payload, format, includeName, lang, tradition);
  }, [payload, format, includeName, lang, tradition]);

  const handleDownload = () => {
    if (!canvasRef.current || !payload) return;
    const link = document.createElement('a');
    link.download = `panchdeep-${payload.kind}-${format}.png`;
    link.href = canvasRef.current.toDataURL('image/png');
    link.click();
    trackEvent('share_card_created', { kind: payload.kind, format, method: 'download' });
    onToast(dict.shareReadyToast);
  };

  const handleNativeShare = async () => {
    if (!canvasRef.current || !payload) return;
    canvasRef.current.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], `panchdeep-${payload.kind}.png`, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            files: [file],
            title: `${dict.brand} · ${payload.eyebrow}`,
            text: payload.title,
          });
          trackEvent('share_card_created', { kind: payload.kind, format, method: 'web_share' });
        } catch {
          // User cancelled share sheet
        }
      } else {
        handleDownload();
      }
    }, 'image/png');
  };

  const supportsFileShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  return (
    <BottomSheet open={Boolean(payload)} title={dict.shareTitle} onClose={onClose}>
      {payload && (
        <div className="space-y-4">
          <div className="flex justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-3">
            <canvas
              ref={canvasRef}
              className="max-h-[340px] w-auto max-w-full rounded-xl shadow-md"
            />
          </div>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium">{dict.shareFormat}</span>
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value as ShareFormat)}
              className="min-h-[46px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 text-base text-[var(--text)] sm:text-sm"
            >
              <option value="status">{dict.formatStatus}</option>
              <option value="square">{dict.formatSquare}</option>
            </select>
          </label>

          {payload.canToggleName && (
            <label className="flex min-h-[44px] cursor-pointer items-center gap-3 text-sm font-medium text-[var(--text)]">
              <input
                type="checkbox"
                checked={includeName}
                onChange={(e) => setIncludeName(e.target.checked)}
                className="h-5 w-5 accent-[var(--primary)]"
              />
              <span>{dict.includeNameToggle}</span>
            </label>
          )}

          <p className="text-xs text-[var(--text-soft)]">{dict.sharePrivacyHint}</p>

          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-4 text-sm font-semibold text-white transition-colors hover:bg-[var(--primary-hover)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{dict.downloadPng}</span>
            </button>
            {supportsFileShare && (
              <button
                type="button"
                onClick={handleNativeShare}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-4 text-sm font-semibold text-[var(--text)]"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
                <span>{dict.shareNative}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </BottomSheet>
  );
}

/* =========================================================================
 * 4. REPORT AN ERROR SHEET
 * ========================================================================= */
interface ReportErrorSheetProps {
  contextLabel: string | null;
  lang: Language;
  onClose: () => void;
  onSubmitReport: (report: { contextLabel: string; category: string; note: string }) => void;
}

export function ReportErrorSheet({
  contextLabel,
  lang,
  onClose,
  onSubmitReport,
}: ReportErrorSheetProps) {
  const dict = getDict(lang);
  const [category, setCategory] = useState<string>('panchang');
  const [note, setNote] = useState('');
  const [submittedText, setSubmittedText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (contextLabel) {
      setCategory('panchang');
      setNote('');
      setSubmittedText(null);
      setCopied(false);
    }
  }, [contextLabel]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contextLabel) return;

    const summary = [
      `Panchdeep Error Report`,
      `Screen/Result: ${contextLabel}`,
      `Category: ${category}`,
      `Note: ${note.trim() || '(none)'}`,
      `Date: ${new Date().toISOString()}`,
    ].join('\n');

    onSubmitReport({ contextLabel, category, note: note.trim() });
    setSubmittedText(summary);

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(summary);
        setCopied(true);
      }
    } catch {
      setCopied(false);
    }
  };

  return (
    <BottomSheet open={Boolean(contextLabel)} title={dict.reportTitle} onClose={onClose}>
      {contextLabel && !submittedText && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-sm text-[var(--text-muted)]">{dict.reportIntro}</p>

          <p className="rounded-xl bg-[var(--bg-subtle)] px-3.5 py-2.5 text-xs font-medium text-[var(--text)]">
            {contextLabel}
          </p>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium">{dict.reportType}</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="min-h-[44px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 text-base text-[var(--text)]"
            >
              {Object.entries(dict.reportTypes).map(([k, lbl]) => (
                <option key={k} value={k}>
                  {lbl}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium">{dict.reportDetails}</span>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={dict.reportPlaceholder}
              rows={3}
              className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-3 text-base text-[var(--text)]"
            />
          </label>

          <button
            type="submit"
            className="min-h-[48px] w-full rounded-xl bg-[var(--primary)] px-4 text-sm font-semibold text-white transition-colors hover:bg-[var(--primary-hover)]"
          >
            {dict.reportSubmit}
          </button>
        </form>
      )}

      {submittedText && (
        <div className="space-y-4">
          <div className="flex items-start gap-2.5 rounded-xl border border-[var(--good)] bg-[var(--good-bg)] p-4 text-sm text-[var(--text)]">
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-[var(--good)]" aria-hidden="true" />
            <span>{dict.reportSavedMsg}</span>
          </div>

          {!copied && <p className="text-xs text-[var(--text-muted)]">{dict.reportCopyFallback}</p>}

          <pre className="whitespace-pre-wrap break-words rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-3 text-xs text-[var(--text)]">
            {submittedText}
          </pre>

          <a
            href={`mailto:${PUJA_INQUIRY_EMAIL}?subject=${encodeURIComponent(
              'Panchdeep Error Report'
            )}&body=${encodeURIComponent(submittedText)}`}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-4 text-sm font-semibold text-white"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{dict.reportEmail}</span>
          </a>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(submittedText);
                  setCopied(true);
                } catch {
                  // ignored
                }
              }}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-4 text-sm font-medium text-[var(--text)]"
            >
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>{copied ? dict.copied : dict.copy}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] flex-1 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-sm font-semibold text-[var(--text)]"
            >
              {dict.done}
            </button>
          </div>
        </div>
      )}
    </BottomSheet>
  );
}
