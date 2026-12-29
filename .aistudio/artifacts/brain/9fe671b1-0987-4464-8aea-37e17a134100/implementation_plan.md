# Dinman (दिनमान) — Family Panchang, Numerology & Muhurat Companion

**Dinman** is a daily-use Indian cultural calendar, numerology, and muhurat web application designed for Hindi and English-speaking families to check today's timings, remember loved ones' birthdays, explore transparent numerology, and shortlist auspicious dates—honestly and privately on their own device.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> The decisions below reflect your confirmed choices from our alignment questions and establish the baseline for implementation. Please review and approve to begin building.

- **Confirmed — Application Structure**: Built as a fast, lightweight React + TypeScript + Tailwind CSS application directly in this workspace with zero heavy runtime dependencies, keeping bundle size minimal for mid-range Android devices on slow mobile data.
- **Confirmed — Switchable Calendar Tradition**: Supports both **North Indian Purnimant** (month ends on Purnima) and **West/South Indian Amant** (month ends on Amavasya) via a profile/settings switch, with **Lahiri (Chitrapaksha) Ayanamsa** and **Drik Ganita** astronomy clearly stated on every screen.
- **Confirmed — Zero-Friction First Launch**: Opens directly to **Today's Panchang** (defaulting to New Delhi, easily switched inline) with a warm, non-intrusive card inviting users to personalize their profile—no mandatory onboarding wall or arrival popups. Returning users land straight on their personalized Today view.
- **Confirmed — Brand & Aesthetic**: **Dinman (दिनमान)** in a restrained, warm editorial palette of **ivory parchment, sindoor maroon, saffron, and antique gold**, paired with a matched sandalwood dark mode via CSS variables.

---

## 1. Overview & Core Concept

- **What It Does**: Combines an astronomical daily Panchang (Tithi, Nakshatra, Yoga, Karana, Sunrise/Sunset, Rahu Kaal, Abhijit window, upcoming festivals/vrats, and myth-vs-fact notes) with family profiles, birthday reminders, step-by-step numerology (Mulank, Bhagyank, Chaldean name value, interactive Lo Shu grid, 1–9 guide), a guided Muhurat Finder, and WhatsApp/Instagram share-card creation.
- **Target Audience**: Hindi and English-speaking adults in India (ages 25–55) managing family rituals, festival dates, and birthdays primarily on mid-range Android phones, while scaling cleanly to desktop browsers.
- **Key Value & Trust Promise**: Every number and timing explains *"How we calculated this"*, names the exact tradition used, marks playful features honestly (*"For fun · Not a traditional method"*), never uses fear-based predictions or remedy sales, and keeps all personal data strictly on the user's device.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **Daily Check-In (Today Screen)**:
   - User opens Dinman and immediately sees today's date, Hindu lunar month (Purnimant or Amant), Vikram Samvat, sunrise-based **Udaya Tithi**, **Nakshatra**, **Yoga**, **Karana** (each with exact IST end time), **Sunrise/Sunset**, and **Rahu Kaal / Abhijit** window for their chosen city.
   - Users can step backward/forward by day, switch city inline, expand *"How we calculated this"* to inspect sidereal longitudes and Lahiri Ayanamsa, generate a share card, or tap *"Report an error"*.
   - Right beside/below the Panchang: **Upcoming Family Birthday** alert (if within 14 days), **Your Personal Day Number** with one-line grounded guidance (or an inline prompt to set up a profile), **"One thing to know today"** (today's festival/vrat or a rotating Myth-vs-Fact card), and **Next Upcoming Fast/Festival** with a plain-language explainer.
2. **Saved Profile & Privacy Control**:
   - Accessible from the header/profile drawer: Name, Date of Birth, City (28 major Indian cities), Language (English / हिन्दी), Calendar Tradition (Purnimant / Amant), and Light/Dark theme.
   - Validated inline (English or Devanagari letters/spaces only; dates not in the future and ≥ 1900). Includes a concise privacy note and a two-step inline **"Delete all my data"** confirmation (zero browser `alert`/`confirm`/`prompt` dialogs).
3. **Family Profiles & Playful Pair View**:
   - Add, edit, or remove family members (Parent, Spouse, Child, Sibling, Family/Friend) with inline delete confirmations.
   - Displays upcoming birthday countdown cards (*"Mom's birthday in 5 days"*) and per-person cards with Mulank, Bhagyank, Chaldean Name Number, Personal Year, and a mini 3×3 Lo Shu preview.
   - **Pair View** lets users compare any two people (including themselves) with a transparent score breakdown clearly labelled **"For fun · Not a traditional Vedic method"**.
4. **Numerology Module**:
   - Segmented switch between **Full Chart** (select yourself, a family member, or try any custom name/date) and **Numbers 1–9 Guide**.
   - Full Chart displays expandable step-by-step reduction math, phonetic transliteration notice when Devanagari names are entered for Chaldean lookup, and an **Interactive 3×3 Lo Shu Grid** where tapping any digit (1–9) reveals its domain meaning and grounded everyday habits for missing numbers (never superstitious remedies).
   - Numbers 1–9 Guide offers a tap-to-explore layout showing traits, ruling planet (Graha), colour, favourable day, and practical habit.
5. **Muhurat Finder (Guided Flow)**:
   - Step 1: Choose occasion (**Wedding**, **Griha Pravesh**, **Vehicle Purchase**, **Naming**, **Travel**).
   - Step 2: Choose month (12-month horizon) and city.
   - Prominent advisory banner right above the calendar: **"A pandit should confirm every date"**, explicitly listing checks **NOT** included (Chaturmas, Adhik Maas, eclipses/Sutak, Guru/Shukra Tara Asta, personal Kundli, Tara Bala, Chandra Bala).
   - Interactive monthly calendar where every day is coded by both **color tint and explicit symbol/text label** (Favourable, Moderate, Avoid—never color alone), paired with a selected-day breakdown and a curated monthly shortlist with reasons.
6. **Share Card Studio**:
   - Triggered from Today's Panchang, Personal/Full Numerology Chart, or Family Pair View.
   - Renders high-resolution PNG cards on HTML5 Canvas in **WhatsApp Status / Story (9:16)** or **Square Post / Chat (1:1)** formats, featuring the Dinman brand mark, calendar tradition, and an opt-in toggle to include or omit personal names. Supports instant PNG download and native Web Share API on Android phones.
7. **How This Works & Error Reporting**:
   - Dedicated Guide screen transparently explaining Meeus/NOAA equations, Lahiri Ayanamsa, Purnimant vs. Amant differences, numerology formulas, playful feature labels, and device-only privacy.
   - Every major result includes a **"Report an error"** trigger opening a clean sheet that captures exact screen context (city, date, calculated values), lets the user add a note, and copies/saves the report locally without transmitting personal data to any server.

### Visual Identity & Theme

- **Aesthetic Direction**: Warm Indian editorial almanac—calm, respectful, and authoritative like a thoughtfully typeset modern Panchang, free of generic SaaS clutter, purple gradients, clip-art clichés, or promotional popups.
- **Color Palette (60-30-10 Discipline & Dual-Theme CSS Variables)**:
  - *Light Mode (Warm Ivory Parchment)*: Dominant canvas `#FAF6F0` (`--bg`), elevated paper surface `#FFFFFF` (`--surface`), hairline warm borders `#E5D9C8` (`--border`), deep charcoal ink `#1F1915` (`--text`), muted stone `#5E5248`, primary **Sindoor Maroon** `#7C2323` (`--primary`), **Deep Saffron** `#B85412` (`--accent`), and **Antique Gold** `#9A6F24` (`--gold`).
  - *Dark Mode (Warm Sandalwood)*: Canvas `#15110E`, surface `#211A16`, border `#382E27`, warm parchment text `#F4EDE4` with slight optical tracking compensation, softened sindoor `#DE7366`, saffron `#E68F48`, and gold `#D9AE5F`. Configured with Tailwind v4 `@custom-variant dark` so theme toggling stays 100% contrast-safe across every surface.
- **Typography & Hierarchy**:
  - *Display / Headings*: `Fraunces` paired with `Tiro Devanagari Hindi` (warm, dignified editorial serif for dates, titles, and large numerals, with `text-wrap: balance`).
  - *Body & Controls*: `Plus Jakarta Sans` paired with `Noto Sans Devanagari` and native Android/iOS Devanagari fallbacks (`Kohinoor Devanagari`, `Nirmala UI`), minimum `16px` body size for comfortable reading.
  - *Timings & Numerals*: `tabular-nums` applied to all Panchang times, dates, calendar days, and calculation steps for crisp alignment.
- **Layout, Ergonomics & Anti-Slop Restraint**:
  - **Mobile-First Thumb Ergonomics (360px+)**: Compact `52px` sticky header + fixed `64px` 5-tab bottom navigation bar (`Today`, `Family`, `Numbers`, `Muhurat`, `Guide`), staying strictly within the 15% aggregate sticky height budget, with all tap targets ≥ `44×44px` and bottom-sheet modals.
  - **Desktop Expansion (1024px–1440px)**: Clean 3-zone top bar contract (`Dinman` wordmark · 5 single-line text nav links · primary `Profile` action; bottom bar hidden on desktop) expanding into a balanced `max-w-6xl` two-column layout so desktop users never see a narrow mobile strip in an empty void.
  - **Zero-Pill & Clean Surface Discipline**: Static metadata (tradition, dates, Vikrama Samvat, Paksha) rendered as quiet unboxed typography separated by `·` rather than pill-badge sandwiches; single-level card elevation separated by generous whitespace and hairline borders (no nested cards-within-cards, no thick left accent stripes, no pulsing status dots).
- **Interactive Feedback & States**: Smooth `<= 200ms` compositor-only transitions respecting `prefers-reduced-motion`, dedicated empty states (e.g., empty family list, unset profile), subtle calculation transition feedback, storage-fallback alert banner, and accessible inline toast notifications.

---

## 3. Key Product Decisions & Trade-Offs

- **Real Client-Side Astronomy Engine (Meeus + NOAA + Lahiri Ayanamsa)**
  - *Chosen Approach*: Compute Sun and Moon apparent longitudes (Meeus solar model + 24-term lunar periodic series), Lahiri Chitrapaksha Ayanamsa, NOAA sunrise/sunset for each Indian city's exact coordinates in IST (`+05:30`), and bisection root-finding for Tithi/Nakshatra/Yoga/Karana end times directly in TypeScript.
  - *Why*: Works instantaneously offline and on slow 3G/4G connections with zero API calls, zero server costs, and complete calculation transparency—while never hardcoding or inventing festival dates.
  - *Trade-Off*: Compact analytical series can differ by ~2–5 minutes from full JPL DE440 / Swiss Ephemeris printed regional panchangs near boundary transitions; we state this honestly in the Guide and on every calculation breakdown.

- **Device-Only Persistence (`localStorage` with Graceful Fallback)**
  - *Chosen Approach*: Persist profile, family list, language, tradition, and theme in `localStorage` wrapped in `try/catch`, automatically falling back to in-memory React state with an inline warning banner if storage is blocked or full.
  - *Why*: Honors the user's strict zero-server-transmission privacy requirement and ensures instant opening directly to the Today screen on return.
  - *Extension Point*: Storage operations are isolated behind a clean persistence interface so optional cloud sync or family sharing can be added cleanly in a future version.

- **Single Unified Bilingual Dictionary (`EN` + `HI`)**
  - *Chosen Approach*: Store every English and Hindi UI string, cultural note, myth-vs-fact entry, festival explainer, and number guide in one structured translation object written in natural, conversational Hindi rather than literal translations.
  - *Why*: Allows a native Hindi editor to review and refine every string in one place without hunting through UI components.

- **Pure HTML5 Canvas Share Cards**
  - *Chosen Approach*: Render 1080×1920 (9:16) and 1080×1080 (1:1) PNG cards directly via native Canvas 2D with warm parchment borders, sun emblem, and crisp Devanagari/Latin text.
  - *Why*: Avoids heavy DOM-to-image libraries (`html2canvas`), works offline on mid-range Android phones, and guarantees reliable image quality for WhatsApp Status and Instagram.

- **Out-of-Scope Boundaries & Clean Extension Points**
  - Payments, accounts, WhatsApp automation, Kundli charts, AI chat, and paid consultations are explicitly excluded, with a clearly marked `trackEvent(name, props)` analytics hook ready for future integration.

---

## 4. Technical Architecture & Data Strategy

### System & Component Architecture

```
┌──────────────────────────────────────────────────────────────────────────┐
│                       Local Device Storage Layer                         │
│   localStorage (try/catch + memory fallback)  ·  Analytics Event Hook    │
└────────────────────────────────────┬─────────────────────────────────────┘
                                     │
                                     ▼
┌──────────────────────────────────────────────────────────────────────────┐
│                    App Context & Domain Engines (Pure TS)                │
│  ┌────────────────────┐  ┌─────────────────────┐  ┌───────────────────┐  │
│  │ Panchang & Festival│  │ Numerology & Lo Shu │  │ Muhurat Evaluator │  │
│  │ Meeus + NOAA +     │  │ Mulank, Bhagyank,   │  │ Tithi, Nakshatra, │  │
│  │ Lahiri (Purnimant/ │  │ Chaldean, Playful   │  │ Vara + Explicit   │  │
│  │ Amant) + 28 Cities │  │ Pair Breakdown      │  │ Exclusion Rules   │  │
│  └────────────────────┘  └─────────────────────┘  └───────────────────┘  │
│  ┌────────────────────┐  ┌─────────────────────┐                         │
│  │ Unified i18n Store │  │ Canvas Share Engine │                         │
│  │ (EN / Natural HI)  │  │ 9:16 & 1:1 PNG Gen  │                         │
│  └────────────────────┘  └─────────────────────┘                         │
└────────────────────────────────────┬─────────────────────────────────────┘
                                     │
                                     ▼
┌──────────────────────────────────────────────────────────────────────────┐
│                   Responsive Shell & Navigation Chrome                   │
│  Desktop: 3-Zone Top Bar (Wordmark · 5 Text Nav Links · Profile CTA)     │
│  Mobile:  Compact Top Bar + Fixed 5-Tab Bottom Navigation (≤ 15% vh)     │
├───────────┬────────────┬──────────────┬───────────────┬──────────────────┤
│  Today    │  Family    │  Numerology  │   Muhurat     │  How This Works  │
│  Screen   │  Screen    │  Screen      │   Finder      │  & Privacy       │
└─────┬─────┴─────┬──────┴──────┬───────┴───────┬───────┴────────┬─────────┘
      └───────────┴─────────────┴───────────────┴────────────────┘
                                     │
                                     ▼
┌──────────────────────────────────────────────────────────────────────────┐
│                 Reusable Accessible Bottom-Sheet Modals                  │
│   Profile & Settings · Add/Edit Family · Share Card Studio · Error Note  │
└──────────────────────────────────────────────────────────────────────────┘
```

### Data Model & State

- **`AppPreferences`**: `{ lang: 'en' | 'hi', theme: 'light' | 'dark', tradition: 'purnimant' | 'amant', cityId: string }`
- **`UserProfile`** *(optional)*: `{ name: string, dob: string (YYYY-MM-DD), cityId: string }`
- **`FamilyMember`**: `{ id: string, name: string, dob: string (YYYY-MM-DD), relation: 'parent' | 'spouse' | 'child' | 'sibling' | 'other' }`
- **`PanchangDay`** *(computed & memoized per date+city+tradition)*: sunrise/sunset (IST minutes), Rahu Kaal, Abhijit window, Udaya Tithi + end time, Nakshatra + end time, Yoga + end time, Karana + end time, Paksha, Purnimant & Amant month names, Adhik Maas detection flag, Vikram Samvat, and exact sidereal longitudes for transparency.
- **`ErrorReport`** *(stored locally / copied to clipboard)*: `{ id, contextLabel, category, note, snapshot, createdAt }`

### Interactive Component & State Mapping

- **Today Screen**: Day shift (`-1` / `Today` / `+1`) updates `viewDate` and recomputes cached `PanchangDay`; inline city selector updates `cityId`; tradition switch updates month labeling immediately; expandable `<details>` reveals exact astronomical coordinates; share/report actions open respective sheets with live context.
- **Profile Sheet**: Controlled form with live validation on submit (`validatePersonInput`); updates `profile`, `cityId`, `lang`, and `tradition`, triggers `trackEvent('profile_saved')`; inline two-step confirmation resets all state and clears `localStorage`.
- **Family Screen**: Add/Edit sheet mutates `family[]` and emits `trackEvent('family_member_added')`; inline per-card confirmation deletes a member safely; tapping *"Full chart"* switches to Numerology pre-selected to that member; Pair View selectors dynamically compute playful compatibility and open Share Card Studio with pair payload.
- **Numerology Screen**: Segmented tab switches between `Full Chart` and `Numbers 1–9`; person selector supports self, any family member, or live custom input; tapping any Lo Shu cell updates the selected-digit detail panel with grounded habits; tapping any 1–9 button updates the number guide panel.
- **Muhurat Finder**: Event selector, 12-month dropdown, and city dropdown recompute the full month grid; clicking any date cell updates the selected-day detail card with reasons; shortlist panel stays synced to favourable days and scrolls smoothly when tapped.
- **Share Card Studio**: Format toggle (`9:16` / `1:1`) and *"Include name"* checkbox immediately re-render the live Canvas preview; Download exports a timestamped PNG and logs `trackEvent('share_card_created')`; Share uses `navigator.share({ files })` with graceful fallback to download.
- **Report Error Sheet**: Category selector + optional note builds a plain-text diagnostic summary, saves it locally, copies it to clipboard (with fallback selectable box if clipboard is restricted), and confirms via toast.

### Verification & Real-Phone Testing Notes (Included in Deliverable)

After implementation, we will verify TypeScript compilation and linting, and explicitly document:
- Any panchang aspects that cannot be verified against a printed regional panchang without external ephemeris cross-checks (e.g., Smarta vs. Vaishnava Ekadashi tie-breakers, regional Tithi Kshaya/Vriddhi edge cases, Adhik Maas naming nuances, and ±2–5 minute transition tolerance).
- A practical checklist for testing on a mid-range Android phone (360px viewport legibility, Devanagari font rendering, Web Share API to WhatsApp Status, offline reload behavior, and dark mode contrast outdoors).
