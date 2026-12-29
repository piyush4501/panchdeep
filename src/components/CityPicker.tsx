import { useMemo, useState } from 'react';
import { Check, ChevronDown, MapPin, Search, X } from 'lucide-react';
import {
  CITIES,
  CITY_CATEGORIES,
  getCityById,
  type CityCategory,
  type IndianCity,
} from '../lib/cities';
import type { Language } from '../lib/storage';
import { BottomSheet } from './BottomSheet';
import { DiyaMiniIcon, LotusIcon } from './HeritageArt';

interface CityPickerProps {
  value: string;
  lang: Language;
  onChange: (cityId: string) => void;
  ariaLabel?: string;
  fullWidth?: boolean;
}

export function CityPicker({
  value,
  lang,
  onChange,
  ariaLabel,
  fullWidth = false,
}: CityPickerProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState<CityCategory | 'all'>('all');

  const hi = lang === 'hi';
  const selectedCity = getCityById(value);

  const handleOpen = () => {
    setQuery('');
    setActiveCat('all');
    setOpen(true);
  };

  const handlePick = (city: IndianCity) => {
    onChange(city.id);
    setOpen(false);
  };

  const groupedCities = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = CITIES.filter((c) => {
      if (activeCat !== 'all' && c.category !== activeCat) return false;
      if (!q) return true;
      return (
        c.en.toLowerCase().includes(q) ||
        c.hi.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q) ||
        c.stateHi.toLowerCase().includes(q)
      );
    });

    return CITY_CATEGORIES.map((cat) => ({
      ...cat,
      cities: filtered.filter((c) => c.category === cat.id),
    })).filter((g) => g.cities.length > 0);
  }, [query, activeCat]);

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        aria-label={ariaLabel || (hi ? 'शहर चुनें' : 'Select city')}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={`group inline-flex min-h-[46px] items-center justify-between gap-2.5 rounded-xl border border-[var(--gold)]/75 bg-[var(--surface)] px-3.5 py-2 text-left transition-colors hover:border-[var(--gold)] hover:bg-[var(--surface-elevated)] active:scale-[0.99] ${
          fullWidth ? 'w-full' : 'w-full sm:w-auto sm:min-w-[218px]'
        }`}
      >
        <span className="flex min-w-0 items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--gold-soft)] text-[var(--primary)]">
            <MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-semibold text-[var(--text)]">
              {hi ? selectedCity.hi : selectedCity.en}
            </span>
            <span className="block truncate text-xs text-[var(--text-soft)]">
              {hi ? selectedCity.stateHi : selectedCity.state}
            </span>
          </span>
        </span>
        <ChevronDown
          className="h-4 w-4 shrink-0 text-[var(--gold)] transition-transform group-hover:translate-y-0.5"
          aria-hidden="true"
        />
      </button>

      <BottomSheet
        open={open}
        elevated
        title={hi ? 'पंचांग हेतु नगर चुनें' : 'Select City for Sunrise & Panchang'}
        onClose={() => setOpen(false)}
      >
        <div className="space-y-4">
          <p className="text-xs leading-relaxed text-[var(--text-muted)]">
            {hi
              ? 'सूर्योदय, सूर्यास्त, राहु काल और उदया तिथि आपके चुने हुए नगर के अक्षांश-देशांतर (IST) के अनुसार निकाले जाते हैं।'
              : 'Sunrise, sunset, Rahu Kaal, and Udaya Tithi are calculated for your chosen city’s exact coordinates (IST).'}
          </p>

          {/* Search Input */}
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--gold)]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                hi
                  ? 'नगर या राज्य खोजें (जैसे: काशी, दिल्ली, उज्जैन...)'
                  : 'Search city or state (e.g. Varanasi, Mumbai, Ujjain...)'
              }
              className="min-h-[46px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] pl-10 pr-10 text-base text-[var(--text)] placeholder:text-[var(--text-soft)] sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={hi ? 'खोज साफ करें' : 'Clear search'}
                className="absolute right-0.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg text-[var(--text-soft)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Interactive Region Filter Bar */}
          <div
            role="group"
            aria-label={hi ? 'क्षेत्र के अनुसार फ़िल्टर करें' : 'Filter by region'}
            className="flex flex-wrap gap-1.5"
          >
            <button
              type="button"
              onClick={() => setActiveCat('all')}
              aria-pressed={activeCat === 'all'}
              className={`min-h-[44px] rounded-lg border px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                activeCat === 'all'
                  ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                  : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:border-[var(--gold)] hover:text-[var(--text)]'
              }`}
            >
              {hi ? 'सभी नगर' : 'All Cities'}
            </button>
            {CITY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCat(cat.id)}
                aria-pressed={activeCat === cat.id}
                className={`min-h-[44px] rounded-lg border px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeCat === cat.id
                    ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:border-[var(--gold)] hover:text-[var(--text)]'
                }`}
              >
                {hi ? cat.hi : cat.en}
              </button>
            ))}
          </div>

          {/* Organized City Groups */}
          {groupedCities.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)]/60 p-6 text-center">
              <p className="text-sm font-medium text-[var(--text)]">
                {hi ? 'कोई मिलता-जुलता नगर नहीं मिला।' : 'No matching city found.'}
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {hi
                  ? 'कृपया अपने निकटतम प्रमुख भारतीय नगर का चयन करें।'
                  : 'Please pick the nearest major Indian city for accurate IST sunrise.'}
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {groupedCities.map((group) => (
                <section key={group.id} className="space-y-2">
                  <div className="flex items-center gap-2 border-b border-[var(--gold)]/35 pb-1.5">
                    {group.id === 'sacred' ? (
                      <DiyaMiniIcon className="h-4 w-4 text-[var(--accent)]" />
                    ) : (
                      <LotusIcon className="h-4 w-4 text-[var(--gold)]" />
                    )}
                    <h3 className="font-display text-base font-bold text-[var(--primary)]">
                      {hi ? group.hi : group.en}
                    </h3>
                    <span className="text-xs text-[var(--text-soft)] tabular-nums">
                      · {group.cities.length}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {group.cities.map((c) => {
                      const isSelected = c.id === selectedCity.id;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => handlePick(c)}
                          aria-pressed={isSelected}
                          className={`flex min-h-[54px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition-all active:scale-[0.98] ${
                            isSelected
                              ? 'border-[var(--gold)] bg-[var(--gold-soft)] shadow-[0_4px_14px_-6px_var(--glow-gold)]'
                              : 'border-[var(--border)] bg-[var(--surface-elevated)] hover:border-[var(--gold)]/75 hover:bg-[var(--bg-subtle)]/60'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-[var(--text)]">
                              {hi ? c.hi : c.en}
                            </p>
                            <p className="truncate text-xs text-[var(--text-muted)]">
                              {hi ? c.stateHi : c.state} ·{' '}
                              <span className="tabular-nums text-[var(--text-soft)]">
                                {c.lat.toFixed(1)}°N, {c.lon.toFixed(1)}°E
                              </span>
                            </p>
                          </div>
                          {isSelected && (
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-white">
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </BottomSheet>
    </>
  );
}
