export type Language = 'en' | 'hi';
export type ThemeMode = 'light' | 'dark';
export type CalendarTradition = 'purnimant' | 'amant';
export type FamilyRelation = 'parent' | 'spouse' | 'child' | 'sibling' | 'other';

export interface UserProfile {
  name: string;
  dob: string; // YYYY-MM-DD
  cityId: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  dob: string; // YYYY-MM-DD
  relation: FamilyRelation;
}

export interface ErrorReportItem {
  id: string;
  contextLabel: string;
  category: string;
  note: string;
  createdAt: string;
}

export interface AppState {
  lang: Language;
  theme: ThemeMode;
  tradition: CalendarTradition;
  cityId: string;
  profile: UserProfile | null;
  family: FamilyMember[];
  errorReports: ErrorReportItem[];
}

export const DEFAULT_APP_STATE: AppState = {
  lang: 'en',
  theme: 'light',
  tradition: 'purnimant',
  cityId: 'delhi',
  profile: null,
  family: [],
  errorReports: [],
};

const STORAGE_KEY = 'dinman_family_state_v1';

export interface StorageLoadResult {
  state: AppState;
  storageAvailable: boolean;
}

/**
 * Loads user state from device localStorage with graceful fallback.
 * Extension point: swap or wrap with an optional cloud sync adapter in a future version.
 */
export function loadAppState(): StorageLoadResult {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { state: { ...DEFAULT_APP_STATE, family: [], errorReports: [] }, storageAvailable: true };
    }
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const lang: Language = parsed.lang === 'hi' ? 'hi' : 'en';
    const theme: ThemeMode = parsed.theme === 'dark' ? 'dark' : 'light';
    const tradition: CalendarTradition = parsed.tradition === 'amant' ? 'amant' : 'purnimant';
    const cityId = typeof parsed.cityId === 'string' && parsed.cityId ? parsed.cityId : 'delhi';
    const profile =
      parsed.profile &&
      typeof parsed.profile.name === 'string' &&
      typeof parsed.profile.dob === 'string'
        ? {
            name: parsed.profile.name,
            dob: parsed.profile.dob,
            cityId: parsed.profile.cityId || cityId,
          }
        : null;
    const family = Array.isArray(parsed.family) ? parsed.family : [];
    const errorReports = Array.isArray(parsed.errorReports) ? parsed.errorReports : [];

    return {
      state: { lang, theme, tradition, cityId, profile, family, errorReports },
      storageAvailable: true,
    };
  } catch {
    return {
      state: { ...DEFAULT_APP_STATE, family: [], errorReports: [] },
      storageAvailable: false,
    };
  }
}

export function saveAppState(next: AppState): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    return true;
  } catch {
    return false;
  }
}

export function clearAppStateStorage(): boolean {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}
