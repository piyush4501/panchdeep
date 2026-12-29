import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  CalendarDays,
  Flame,
  Grid3x3,
  Languages,
  Moon,
  Sun,
  User,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { FamilyScreen } from './components/FamilyScreen';
import { GuideScreen } from './components/GuideScreen';
import { TempleBellIcon } from './components/HeritageArt';
import {
  FamilyMemberSheet,
  ProfileSheet,
  ReportErrorSheet,
  ShareCardSheet,
} from './components/Modals';
import { MuhuratScreen } from './components/MuhuratScreen';
import { NumerologyScreen } from './components/NumerologyScreen';
import { OpeningIntro } from './components/OpeningIntro';
import {
  PujaRequestSheet,
  type PujaCurrency,
  type PujaServiceId,
} from './components/PujaRequestSheet';
import { PujaScreen } from './components/PujaScreen';
import { TodayScreen } from './components/TodayScreen';
import { trackEvent } from './lib/analytics';
import { pushBackLayer } from './lib/backStack';
import type { ShareCardPayload } from './lib/shareCard';
import {
  clearAppStateStorage,
  DEFAULT_APP_STATE,
  loadAppState,
  saveAppState,
  type AppState,
  type CalendarTradition,
  type FamilyMember,
  type FamilyRelation,
  type Language,
  type ThemeMode,
} from './lib/storage';
import { playTempleBellChime } from './lib/templeBell';
import { getDict } from './lib/translations';

type ScreenId = 'today' | 'puja' | 'family' | 'numerology' | 'muhurat' | 'guide';

const INTRO_SESSION_KEY = 'panchdeep_intro_seen_v1';

function shouldShowOpeningIntro(): boolean {
  try {
    if (window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1') return false;
    if (
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export default function App() {
  const [initial] = useState(() => loadAppState());
  const [state, setState] = useState<AppState>(initial.state);
  const [storageAvailable, setStorageAvailable] = useState<boolean>(initial.storageAvailable);

  const [showIntro, setShowIntro] = useState<boolean>(() => shouldShowOpeningIntro());
  const [activeScreen, setActiveScreen] = useState<ScreenId>('today');
  const [viewDate, setViewDate] = useState<Date>(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  });
  const [numPersonId, setNumPersonId] = useState<string>(() =>
    initial.state.profile ? 'self' : initial.state.family[0]?.id ?? 'quick'
  );

  // Devotional Interactive States (Sound OFF by default!)
  const [bellEnabled, setBellEnabled] = useState<boolean>(false);
  const [aartiLit, setAartiLit] = useState<boolean>(false);

  // Modal states
  const [profileSheetOpen, setProfileSheetOpen] = useState(false);
  const [familySheetOpen, setFamilySheetOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<FamilyMember | null>(null);
  const [sharePayload, setSharePayload] = useState<ShareCardPayload | null>(null);
  const [reportContext, setReportContext] = useState<string | null>(null);
  const [activePujaRequest, setActivePujaRequest] = useState<{
    id: PujaServiceId;
    currency: PujaCurrency;
  } | null>(null);

  // Toast feedback
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const dict = getDict(state.lang);
  const hi = state.lang === 'hi';

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  // Sync <html> lang & .dark class with state
  useEffect(() => {
    document.documentElement.lang = state.lang;
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
  }, [state.lang, state.theme]);

  // Dynamically resolve canonical & og:url for whichever live domain hosts Panchdeep
  useEffect(() => {
    try {
      const currentUrl = window.location.origin + window.location.pathname;
      let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = currentUrl;

      let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
      if (!ogUrl) {
        ogUrl = document.createElement('meta');
        ogUrl.setAttribute('property', 'og:url');
        document.head.appendChild(ogUrl);
      }
      ogUrl.content = currentUrl;
    } catch {
      // ignore DOM metadata errors
    }
  }, []);

  const handleFinishIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setShowIntro(false);
  }, []);

  const commitState = useCallback((updater: (prev: AppState) => AppState) => {
    setState((prev) => {
      const next = updater(prev);
      const ok = saveAppState(next);
      setStorageAvailable(ok);
      return next;
    });
  }, []);

  const handleShiftDate = useCallback((delta: number | 'today') => {
    if (delta === 'today') {
      const now = new Date();
      setViewDate(new Date(now.getFullYear(), now.getMonth(), now.getDate()));
      return;
    }
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth(), prev.getDate() + delta));
  }, []);

  const handleQuickCityChange = useCallback(
    (cityId: string) => {
      commitState((prev) => ({
        ...prev,
        cityId,
        profile: prev.profile ? { ...prev.profile, cityId } : null,
      }));
    },
    [commitState]
  );

  const handleToggleLanguage = useCallback(() => {
    const nextLang: Language = state.lang === 'en' ? 'hi' : 'en';
    commitState((prev) => ({ ...prev, lang: nextLang }));
    trackEvent('language_switched', { lang: nextLang });
  }, [state.lang, commitState]);

  const handleToggleTheme = useCallback(() => {
    const nextTheme: ThemeMode = state.theme === 'light' ? 'dark' : 'light';
    commitState((prev) => ({ ...prev, theme: nextTheme }));
    trackEvent('theme_switched', { theme: nextTheme });
  }, [state.theme, commitState]);

  const handleChangeTradition = useCallback(
    (tradition: CalendarTradition) => {
      commitState((prev) => ({ ...prev, tradition }));
      trackEvent('tradition_switched', { tradition });
    },
    [commitState]
  );

  const handleToggleBell = useCallback(() => {
    setBellEnabled((prev) => {
      const next = !prev;
      if (next) {
        playTempleBellChime();
        showToast(hi ? 'मंदिर घंटी ध्वनि चालू है' : 'Temple bell chime enabled');
      } else {
        showToast(hi ? 'ध्वनि बंद (म्यूट)' : 'Temple bell muted');
      }
      return next;
    });
  }, [hi, showToast]);

  const handleRingBellOnce = useCallback(() => {
    if (!bellEnabled) setBellEnabled(true);
    playTempleBellChime();
  }, [bellEnabled]);

  const handleLightAartiDiya = useCallback(() => {
    setAartiLit(true);
    if (bellEnabled) {
      playTempleBellChime();
    }
    showToast(hi ? 'ॐ · शुभं भवतु — दीप प्रज्वलित हुआ' : 'Om · Shubham Bhavatu — Aarti Diya lit');
  }, [bellEnabled, hi, showToast]);

  const handleShareAppLink = useCallback(async () => {
    const shareUrl = window.location.origin + window.location.pathname;
    const shareTitle = hi ? 'पंचदीप • दैनिक पंचांग और अंक कैलेंडर' : 'Panchdeep • Family Panchang & Numerology';
    const shareText = hi
      ? 'आज का पंचांग, तिथि, राहु काल और परिवार के अंक देखें — पंचदीप पर:'
      : "Check today's Panchang, Tithi, Rahu Kaal, and honest Numerology on Panchdeep:";

    try {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        return;
      }
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
        showToast(hi ? 'पंचदीप का लिंक कॉपी हो गया' : 'Panchdeep link copied to share with family');
      }
    } catch {
      // User cancelled share dialog or clipboard unavailable
    }
  }, [hi, showToast]);

  const handleSaveProfile = useCallback(
    (payload: {
      name: string;
      dob: string;
      cityId: string;
      lang: Language;
      tradition: CalendarTradition;
      theme: ThemeMode;
    }) => {
      commitState((prev) => ({
        ...prev,
        lang: payload.lang,
        tradition: payload.tradition,
        theme: payload.theme,
        cityId: payload.cityId,
        profile: {
          name: payload.name,
          dob: payload.dob,
          cityId: payload.cityId,
        },
      }));
      setNumPersonId('self');
      trackEvent('profile_saved', {
        cityId: payload.cityId,
        lang: payload.lang,
        tradition: payload.tradition,
      });
      showToast(getDict(payload.lang).profileSavedToast);
    },
    [commitState, showToast]
  );

  const handleDeleteAllData = useCallback(() => {
    clearAppStateStorage();
    setState({
      ...DEFAULT_APP_STATE,
      lang: state.lang,
      theme: state.theme,
      family: [],
      errorReports: [],
    });
    setNumPersonId('quick');
    trackEvent('data_deleted');
    showToast(dict.dataDeletedToast);
  }, [state.lang, state.theme, dict.dataDeletedToast, showToast]);

  const handleSaveFamilyMember = useCallback(
    (member: { id?: string; name: string; dob: string; relation: FamilyRelation }) => {
      if (member.id) {
        commitState((prev) => ({
          ...prev,
          family: prev.family.map((f) =>
            f.id === member.id
              ? { ...f, name: member.name, dob: member.dob, relation: member.relation }
              : f
          ),
        }));
        trackEvent('family_member_updated', { relation: member.relation });
      } else {
        const newMember: FamilyMember = {
          id: `fam_${Date.now()}`,
          name: member.name,
          dob: member.dob,
          relation: member.relation,
        };
        commitState((prev) => ({
          ...prev,
          family: [...prev.family, newMember],
        }));
        trackEvent('family_member_added', {
          relation: member.relation,
          count: state.family.length + 1,
        });
      }
    },
    [commitState, state.family.length]
  );

  const handleDeleteFamilyMember = useCallback(
    (id: string) => {
      commitState((prev) => ({
        ...prev,
        family: prev.family.filter((f) => f.id !== id),
      }));
      if (numPersonId === id) {
        setNumPersonId(state.profile ? 'self' : 'quick');
      }
      trackEvent('family_member_removed');
    },
    [commitState, numPersonId, state.profile]
  );

  const handleSubmitErrorReport = useCallback(
    (report: { contextLabel: string; category: string; note: string }) => {
      commitState((prev) => ({
        ...prev,
        errorReports: [
          ...prev.errorReports,
          {
            id: `rep_${Date.now()}`,
            contextLabel: report.contextLabel,
            category: report.category,
            note: report.note,
            createdAt: new Date().toISOString(),
          },
        ],
      }));
      trackEvent('error_reported', { category: report.category });
    },
    [commitState]
  );

  const navItems: { id: ScreenId; label: string; icon: typeof Sun }[] = [
    { id: 'today', label: dict.navToday, icon: Sun },
    { id: 'puja', label: dict.navPuja, icon: Flame },
    { id: 'muhurat', label: dict.navMuhurat, icon: CalendarDays },
    { id: 'numerology', label: dict.navNumbers, icon: Grid3x3 },
    { id: 'family', label: dict.navFamily, icon: Users },
    { id: 'guide', label: dict.navGuide, icon: BookOpen },
  ];

  const handleNavigate = (screen: ScreenId) => {
    setActiveScreen(screen);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // From any other screen, the phone's Back button returns to Today
  const isAwayFromToday = activeScreen !== 'today';
  useEffect(() => {
    if (!isAwayFromToday) return;
    return pushBackLayer(() => {
      setActiveScreen('today');
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
  }, [isAwayFromToday]);

  // An app left open overnight should not keep showing yesterday as today
  const lastSeenDay = useRef(new Date().toDateString());
  useEffect(() => {
    const refreshDay = () => {
      if (document.visibilityState !== 'visible') return;
      const now = new Date();
      const previousDay = lastSeenDay.current;
      if (now.toDateString() === previousDay) return;
      lastSeenDay.current = now.toDateString();
      setViewDate((prev) =>
        prev.toDateString() === previousDay
          ? new Date(now.getFullYear(), now.getMonth(), now.getDate())
          : new Date(prev)
      );
    };
    document.addEventListener('visibilitychange', refreshDay);
    const timer = window.setInterval(refreshDay, 60000);
    return () => {
      document.removeEventListener('visibilitychange', refreshDay);
      window.clearInterval(timer);
    };
  }, []);

  return (
    <div className="heritage-jaali-bg pb-bottom-nav min-h-screen text-[var(--text)]">
      {showIntro && <OpeningIntro lang={state.lang} onFinish={handleFinishIntro} />}

      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main-content')?.focus();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-white"
      >
        {dict.skipToMain}
      </a>

      {/* Deep Kumkum Maroon / Midnight Indigo Top Bar — Strict 3-Zone Contract */}
      <header className="pt-safe sticky top-0 z-30 border-b border-[var(--gold)]/65 bg-[#6E141E]/95 text-[#FFF8EA] backdrop-blur-md dark:bg-[#11172E]/95">
        <div className="mx-auto flex h-[54px] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 md:h-16 md:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate('today')}
            className="font-display inline-flex min-h-[44px] items-center gap-2.5 text-2xl font-bold tracking-wide text-[#FFF8EA] whitespace-nowrap shrink-0"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#F2CF7C]/85 bg-[#520B13] shadow-[0_0_12px_rgba(242,207,124,0.3)]">
              <img
                src={`${import.meta.env.BASE_URL}icon-192.png`}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </span>
            <span>{dict.brand}</span>
          </button>

          {/* Zone 2: Single-Line Text Nav Links (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 md:flex lg:gap-7"
          >
            {navItems.map((item) => {
              const isActive = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-[44px] border-b-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'border-[#F2CF7C] font-semibold text-[#F5D383]'
                      : 'border-transparent text-[#EAD8BE] hover:text-[#FFF8EA]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <button
            type="button"
            onClick={() => setProfileSheetOpen(true)}
            aria-label={dict.profileTitle}
            className="inline-flex min-h-[44px] max-w-[136px] items-center gap-2 rounded-xl border border-[#F2CF7C]/50 bg-[#D96B14] px-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#E87B1E] active:scale-[0.98] whitespace-nowrap shrink-0 sm:max-w-none"
          >
            <User className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {state.profile ? state.profile.name.split(' ')[0] : dict.profileCta}
            </span>
          </button>
        </div>
      </header>

      {/* Main Content Container */}
      <main id="main-content" tabIndex={-1} className="mx-auto max-w-6xl px-3.5 pt-3.5 sm:px-6 sm:pt-6">
        {/* Non-Sticky Utility Toolbar */}
        <div className="no-scrollbar mb-3 flex items-center justify-between gap-1.5 overflow-x-auto border-b border-[var(--border)] pb-3 sm:mb-5">
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={handleToggleLanguage}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--gold)] active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              <Languages className="hidden h-4 w-4 min-[380px]:block text-[var(--accent)]" aria-hidden="true" />
              <span>{dict.langSwitchLabel}</span>
            </button>

            <div
              role="group"
              aria-label={dict.traditionLabel}
              className="inline-flex rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-0.5"
            >
              <button
                type="button"
                onClick={() => handleChangeTradition('purnimant')}
                aria-pressed={state.tradition === 'purnimant'}
                className={`min-h-[44px] rounded-lg px-2 text-xs sm:px-2.5 font-semibold transition-colors whitespace-nowrap ${
                  state.tradition === 'purnimant'
                    ? 'bg-[var(--primary)] text-white shadow-xs'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {hi ? 'पूर्णिमांत' : 'Purnimant'}
              </button>
              <button
                type="button"
                onClick={() => handleChangeTradition('amant')}
                aria-pressed={state.tradition === 'amant'}
                className={`min-h-[44px] rounded-lg px-2 text-xs sm:px-2.5 font-semibold transition-colors whitespace-nowrap ${
                  state.tradition === 'amant'
                    ? 'bg-[var(--primary)] text-white shadow-xs'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {hi ? 'अमांत' : 'Amant'}
              </button>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Optional Temple Bell Sound (Off by Default) */}
            <div className="inline-flex items-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface)]">
              <button
                type="button"
                onClick={handleRingBellOnce}
                aria-label={hi ? 'मंदिर घंटी बजाएं' : 'Ring temple bell'}
                className="hidden min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-l-xl px-2.5 text-xs font-semibold text-[var(--text)] transition-colors hover:bg-[var(--gold-soft)] active:scale-95 whitespace-nowrap sm:inline-flex"
              >
                <TempleBellIcon className="h-4 w-4 text-[var(--gold)]" />
                <span className="hidden sm:inline">{hi ? 'घंटी' : 'Bell'}</span>
              </button>
              <button
                type="button"
                onClick={handleToggleBell}
                aria-pressed={bellEnabled}
                aria-label={
                  bellEnabled
                    ? hi
                      ? 'घंटी ध्वनि म्यूट करें'
                      : 'Mute temple bell'
                    : hi
                      ? 'घंटी ध्वनि चालू करें'
                      : 'Enable temple bell'
                }
                className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-0.5 rounded-xl border-[var(--border)] px-2 transition-colors sm:rounded-l-none sm:border-l ${
                  bellEnabled
                    ? 'bg-[var(--gold-soft)] text-[var(--primary)]'
                    : 'text-[var(--text-soft)] hover:text-[var(--text)]'
                }`}
              >
                <TempleBellIcon className="h-4 w-4 sm:hidden" />
                {bellEnabled ? (
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label={state.theme === 'dark' ? dict.themeLight : dict.themeDark}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--gold)] active:scale-95 whitespace-nowrap shrink-0"
            >
              {state.theme === 'dark' ? (
                <Sun className="h-4 w-4 text-[var(--gold-bright)]" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {state.theme === 'dark' ? dict.themeLight : dict.themeDark}
              </span>
            </button>
          </div>
        </div>

        {/* Storage Fallback Warning */}
        {!storageAvailable && (
          <div
            role="status"
            className="mb-5 rounded-xl border border-[var(--warn)] bg-[var(--warn-bg)] px-4 py-3 text-sm text-[var(--text)]"
          >
            {dict.storageFallbackWarn}
          </div>
        )}

        {/* Active Screen */}
        {activeScreen === 'today' && (
          <TodayScreen
            state={state}
            viewDate={viewDate}
            onShiftDate={handleShiftDate}
            onQuickCityChange={handleQuickCityChange}
            onOpenProfile={() => setProfileSheetOpen(true)}
            onNavigate={(screen) => {
              if (screen === 'numerology' && state.profile) setNumPersonId('self');
              handleNavigate(screen);
            }}
            onOpenShare={(payload) => setSharePayload(payload)}
            onOpenReport={(ctx) => setReportContext(ctx)}
            onLightAartiDiya={handleLightAartiDiya}
            onShareAppLink={handleShareAppLink}
            onOpenPuja={(id, currency) => setActivePujaRequest({ id, currency })}
            aartiLit={aartiLit}
          />
        )}

        {activeScreen === 'puja' && (
          <PujaScreen
            state={state}
            onOpenPuja={(id, currency) => setActivePujaRequest({ id, currency })}
          />
        )}

        {activeScreen === 'family' && (
          <FamilyScreen
            state={state}
            onAddMember={() => {
              setEditingMember(null);
              setFamilySheetOpen(true);
            }}
            onEditMember={(member) => {
              setEditingMember(member);
              setFamilySheetOpen(true);
            }}
            onDeleteMember={handleDeleteFamilyMember}
            onViewChart={(memberId) => {
              setNumPersonId(memberId);
              handleNavigate('numerology');
            }}
            onOpenShare={(payload) => setSharePayload(payload)}
            onOpenReport={(ctx) => setReportContext(ctx)}
          />
        )}

        {activeScreen === 'numerology' && (
          <NumerologyScreen
            state={state}
            selectedPersonId={numPersonId}
            onSelectPersonId={setNumPersonId}
            onOpenShare={(payload) => setSharePayload(payload)}
            onOpenReport={(ctx) => setReportContext(ctx)}
          />
        )}

        {activeScreen === 'muhurat' && (
          <MuhuratScreen
            state={state}
            onOpenReport={(ctx) => setReportContext(ctx)}
          />
        )}

        {activeScreen === 'guide' && (
          <GuideScreen
            state={state}
            onChangeTradition={handleChangeTradition}
            onOpenProfile={() => setProfileSheetOpen(true)}
            onDeleteAllData={handleDeleteAllData}
          />
        )}
      </main>

      {/* Quiet Cultural & Educational Disclaimer Footer */}
      <footer className="mx-auto mt-10 max-w-6xl border-t border-[var(--border)] px-4 py-6 text-center text-xs text-[var(--text-soft)] sm:px-6">
        <p className="font-display text-sm font-semibold text-[var(--primary)]">
          ॐ · शुभं भवतु · {dict.brand}
        </p>
        <p className="mx-auto mt-1.5 max-w-2xl leading-relaxed">{dict.footerDisclaimer}</p>
        <div className="mt-2 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => handleNavigate('guide')}
            className="min-h-[44px] font-medium text-[var(--primary)] hover:underline"
          >
            {dict.guideTitle}
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => setProfileSheetOpen(true)}
            className="min-h-[44px] font-medium text-[var(--primary)] hover:underline"
          >
            {dict.profileTitle}
          </button>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Navigation (≤ 15% Aggregate Sticky Height) */}
      <nav
        aria-label="Mobile navigation"
        className="pb-safe fixed bottom-0 left-0 right-0 z-30 border-t border-[var(--gold)]/60 bg-[var(--surface)]/95 backdrop-blur-md md:hidden"
      >
        <div className="grid h-[60px] grid-cols-6 items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex h-full min-h-[48px] flex-col items-center justify-center gap-0.5 px-0.5 text-[11px] font-medium transition-transform active:scale-95 ${
                  isActive ? 'font-semibold text-[var(--primary)]' : 'text-[var(--text-muted)]'
                }`}
              >
                {isActive && (
                  <span
                    className="absolute top-0 h-0.5 w-8 rounded-full bg-[var(--gold)]"
                    aria-hidden="true"
                  />
                )}
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="max-w-full truncate leading-[1.5]">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Bottom-Sheet Modals */}
      <ProfileSheet
        open={profileSheetOpen}
        state={state}
        onClose={() => setProfileSheetOpen(false)}
        onSave={handleSaveProfile}
        onDeleteAll={handleDeleteAllData}
      />

      <FamilyMemberSheet
        open={familySheetOpen}
        lang={state.lang}
        editingMember={editingMember}
        onClose={() => {
          setFamilySheetOpen(false);
          setEditingMember(null);
        }}
        onSave={handleSaveFamilyMember}
      />

      <ShareCardSheet
        payload={sharePayload}
        lang={state.lang}
        tradition={state.tradition}
        onClose={() => setSharePayload(null)}
        onToast={showToast}
      />

      <ReportErrorSheet
        contextLabel={reportContext}
        lang={state.lang}
        onClose={() => setReportContext(null)}
        onSubmitReport={handleSubmitErrorReport}
      />

      <PujaRequestSheet
        pujaId={activePujaRequest?.id ?? null}
        initialCurrency={activePujaRequest?.currency ?? 'INR'}
        defaultName={state.profile?.name ?? ''}
        lang={state.lang}
        onClose={() => setActivePujaRequest(null)}
        onToast={showToast}
      />

      {/* Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="above-bottom-nav fixed left-1/2 z-50 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-xl border border-[var(--gold)] bg-[#4A0C14] px-4 py-2.5 text-center text-sm font-medium text-[#FFF8EA] shadow-lg dark:bg-[#1E294A]"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
