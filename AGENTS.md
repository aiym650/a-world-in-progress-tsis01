# AGENTS.md

Project instructions and engineering guidelines for **A World in Progress**. All details below are derived directly from the repository configuration and source files.

---

## 1. Project Scope

**A World in Progress** is a client-side, single-page personal and academic portfolio website for **Aiym**, a third-year Information Systems student at KBTU (Almaty, Kazakhstan).

### Existing Application Architecture

- **Entry & Shell:** `index.html` loads `/src/main.tsx`, which mounts `App` (`src/App.tsx`). `App` wraps `PortfolioPage` in `MotionConfig` (`reducedMotion="user"`) and `LanguageProvider` (`src/i18n/LanguageContext.tsx`), then renders `Layout` (`src/components/layout/Layout.tsx`) containing `StarryBackground`, sticky `Header`, `<main>`, and `Footer`.
- **Sections Rendered in Order (`src/App.tsx`):**
  1. `HeroSection` (`#home`) & `PhilosophyBand` (`src/components/home/`)
  2. `AboutSection` (`#about`)
  3. `EducationSection` (`#education`)
  4. `MyLittleWorldSection` (`#little-world`, titled *Beyond the Basics*, with modal views and `MusicPlaylistPlayer`)
  5. `AchievementsSection` (`#achievements`)
  6. `FutureGoalsSection` (`#goals`)
  7. `ContactSection` (`#contact`)
- **Navigation State:** `PortfolioPage` manages `activeSection` across `ALL_SECTION_IDS` (`src/data/sections.ts`) using smooth scroll handlers and a Scroll Spy (`IntersectionObserver` + `requestAnimationFrame`-throttled scroll listener with sticky-header offset calculation and boundary hysteresis).

### Scope Boundaries

- **In Scope:** Content updates across `en`, `kk`, and `ru`; UI refinements within existing sections; responsive layout and accessibility improvements; maintenance of navigation, Scroll Spy, category modals, and the music preview player.
- **Out of Scope (Unless Explicitly Requested):** Adding a backend server, database, authentication, CMS, contact form backend, AI/LLM features, or redesigning the site's visual identity.
- **Design & Behavior Preservation:** Preserve the midnight-navy starry sky aesthetic (`#081632` / `#203957`), warm cream (`#FFE2C0`), peach clouds (`#F3B98F`), starlight gold (`#F4C66D`), *Cormorant Garamond* + *Manrope* typography, sequential `01.`–`07.` section numbering, and all existing interactive behaviors unless explicitly asked to change them.

---

## 2. Technology Stack

Verified from `package.json`, `node_modules/*/package.json`, and `index.html`:

### Active Application Stack

| Layer | Package / Source | Declared (`package.json`) | Installed (`node_modules`) |
| --- | --- | --- | --- |
| UI Framework | `react` / `react-dom` | `^19.0.1` | `19.3.1` |
| Language | `typescript` | `^7.0.2` | `7.0.2` |
| Bundler & Dev Server | `vite` | `^8.3.0` | `8.4.1` |
| Vite React Plugin | `@vitejs/plugin-react` | `^6.1.1` | `6.3.1` |
| Styling | `tailwindcss` & `@tailwindcss/vite` | `^4.3.3` | `4.3.5` |
| Animations | `motion` (`motion/react`) | `^12.23.24` | `12.43.0` |
| Icons | `lucide-react` | `^0.546.0` | `0.546.0` |
| Fonts | Google Fonts (*Cormorant Garamond*, *Manrope*) | Loaded via `<link>` in `index.html` | External CDN |
| Music Previews | HTML5 `<audio>` + Apple iTunes Lookup API | `https://itunes.apple.com/lookup` | Runtime fetch |

### Dev Tooling & Runtime Requirements

- **Type Definitions & Tooling (`devDependencies`):** `@types/node` (`^22.14.0` / `22.20.7`), `@types/react` (`^19.3.0` / `19.3.3`), `@types/react-dom` (`^19.3.0` / `19.3.0`), `tailwindcss` (`^4.3.3` / `4.3.5`), `typescript` (`^7.0.2` / `7.0.2`).
- **Node.js & Lockfile:** Installed Vite `8.4.1` specifies `"engines": { "node": "^20.19.0 || >=22.12.0" }`. (`package.json` itself does not set an `"engines"` field; `bun.lock` is present in the repository root and no `package-lock.json` exists.)

---

## 3. Development Commands

All commands below correspond directly to `"scripts"` in `package.json`:

- **Install dependencies:**
  ```bash
  npm install
  ```
  Installs packages defined in `package.json`.
- **Start development server:**
  ```bash
  npm run dev
  ```
  Runs `vite --port=3000 --host=0.0.0.0`, serving the app locally at `http://localhost:3000`. Note: `vite.config.ts` disables HMR and file watching when `DISABLE_HMR === 'true'`.
- **Type-check:**
  ```bash
  npm run lint
  ```
  Runs `tsc --noEmit` to validate TypeScript types across the project. *(Note: ESLint is not configured in `package.json`; there is no automated test script.)*
- **Build for production:**
  ```bash
  npm run build
  ```
  Runs `vite build`, emitting the production bundle to `dist/` and running the custom `copy-unbundled-src-assets` plugin in `vite.config.ts` to copy `src/assets/` into `dist/src/assets`.
- **Preview production build:**
  ```bash
  npm run preview
  ```
  Runs `vite preview` to serve the compiled `dist/` bundle locally.
- **Clean build artifacts:**
  ```bash
  npm run clean
  ```
  Runs `rm -rf dist server.js` to remove build outputs.

---

## 4. Project Conventions

- **React & TypeScript Structure:**
  - Functional components with hooks (`useState`, `useEffect`, `useRef`, `useCallback`, `useMemo`).
  - Component props are declared via `interface <ComponentName>Props` directly above the component.
  - Components use named exports (e.g., `export function AboutSection(...)`); only `src/App.tsx` uses a default export (`export default function App()`).
  - `tsconfig.json` compiles with `"jsx": "react-jsx"`, `"moduleResolution": "bundler"`, `"isolatedModules": true`, and `"noEmit": true`. Existing files use relative imports (`../../types/portfolio`) rather than the `@/*` path alias.
- **File & Folder Organization:**
  - `src/components/home/` — Landing hero and philosophy sections.
  - `src/components/layout/` — `Header`, `Footer`, `LanguageSwitcher`, `Layout`, `StarryBackground`.
  - `src/components/sections/` — Main portfolio chapters (`AboutSection`, `EducationSection`, `MyLittleWorldSection`, `MusicPlaylistPlayer`, `AchievementsSection`, `FutureGoalsSection`, `ContactSection`).
  - `src/components/ui/` — Shared UI building blocks (`SectionHeading`, `CelestialMotif`).
  - `src/data/` — Static configuration (`sections.ts` for ordered section IDs, `contactConfig.ts` for verified links).
  - `src/i18n/` — `LanguageContext.tsx` and `translations.ts`.
  - `src/types/` — Shared domain and translation types (`portfolio.ts`).
- **Naming Conventions:**
  - `PascalCase.tsx` for React component files.
  - `camelCase.ts` for data, context, and type modules (`contactConfig.ts`, `portfolio.ts`).
  - `UPPER_SNAKE_CASE` for module-level constants (`ALL_SECTION_IDS`, `INITIAL_TRACK_SOURCES`, `CONTACT_LINKS`).
  - `kebab-case` for section DOM IDs (`little-world`) and CSS `@theme` tokens (`--color-midnight-navy`, `--color-starlight-gold`).
- **Styling Approach (Tailwind CSS v4):**
  - `src/index.css` imports Tailwind via `@import "tailwindcss";` and defines color and font tokens (`--color-midnight-navy`, `--color-deep-blue`, `--color-starlight-gold`, `--color-peach-clouds`, `--color-warm-cream`, `--color-moonlight-mist`, `--font-serif`, `--font-sans`) inside `@theme`.
  - Use Tailwind utility classes rather than external component CSS files. Keep `overflow-x: clip` (not `overflow-x: hidden`) on `body` so `position: sticky` on `<header>` continues working on mobile browsers.
- **Translation Management (`kk`, `ru`, `en`):**
  - All localized strings are strongly typed via `TranslationDictionary` (`src/types/portfolio.ts`) and stored in `src/i18n/translations.ts` for `en`, `kk`, and `ru`.
  - Components consume translations through `useLanguage()`, which updates `document.documentElement.lang`, `document.title`, `meta[name="description"]`, `meta[property="og:title"]`, `meta[property="og:description"]`, and `localStorage` (`awip-portfolio-language`).
  - Keep official names untranslated across all three languages (`Altyn Belgi`, `Naimanbai School`, `Қызғалдақ`, `Zhyly Zhurek`, `Almaty Marathon 2025`, `Almaty Open 2025`, `KBTU`, movie/anime titles, and music tracks/artists).
- **Reusable Components:**
  - Use `SectionHeading` for chapter kickers, `<h2>` titles, and intro copy, and `CelestialMotif` for star dividers and minimal celestial SVG accents.
- **Asset & Image Organization:**
  - Active photographs and media live in `public/assets/aistudio/` and `public/assets/media/` and are referenced from code via root-relative URLs (`/assets/aistudio/...`, `/assets/media/...`).
  - Preserve natural proportions (`w-full h-auto block` for original photos, `aspect-[2/3]` for posters, `aspect-square` for album covers, `aspect-[4/3]` for hobby photos) with `loading="lazy"` and error fallbacks where appropriate.
- **Accessibility & Responsive Design:**
  - Maintain skip-to-content link targeting `<main id="main-content" tabIndex={-1}>`, semantic landmarks (`header`, `main`, `section`, `footer`), `aria-labelledby`, `aria-current="location"`, accessible icon button labels, and `>= 44px` touch targets (including `LanguageSwitcher` below `xl`).
  - Modal overlays (`MyLittleWorldSection.tsx`) must preserve `role="dialog"`, `aria-modal="true"`, `Tab`/`Shift+Tab` keyboard focus trapping, `Escape` key dismissal, body scroll lock while open, and focus return to the trigger card.
  - Desktop nav (`hidden xl:flex`) and mobile/tablet overlay dropdown (`xl:hidden`, `absolute top-full`, restoring focus to the menu button on `Escape`) must remain responsive down to narrow (`320px+`) screens with wrapping `nextChapterCta` buttons and two-line clamped track metadata without layout shift or clipped controls.

---

## 5. Implementation Rules

1. **No Unnecessary Dependencies:** Do not install new npm packages when existing React, Tailwind CSS, `motion/react`, `lucide-react`, or browser APIs suffice.
2. **Respect Component Boundaries:** Modify only the files required by the user's request; do not refactor unrelated sections or alter `metadata.json` app naming.
3. **Preserve Existing Functionality:** Keep language switching, Scroll Spy active section detection, non-shifting mobile dropdown navigation, category modals, single-track non-autoplay music preview playback, and strict `https:` validation on `previewUrl`/`trackViewUrl` responses from iTunes Lookup working intact.
4. **Keep Translations Synchronized:** Any UI copy or structural content change must update `src/types/portfolio.ts` and all three locales (`en`, `kk`, `ru`) in `src/i18n/translations.ts` with natural translations.
5. **No Placeholder or Fabricated Personal Info:** Never reintroduce `[ Placeholder ... ]`, `"To be added"`, fake awards, invented dates, or synthetic personal photos/certificates.
6. **Protect Private Data & Secrets:** Never expose private phone numbers, unlisted personal details, API keys, or secrets in client-side code or `.env.example`.
7. **Always Verify Changes:** Run `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) after code changes before concluding work.

---

## 6. Acceptance Criteria

A change is ready to accept only when all of the following hold:

- `npm run lint` (`tsc --noEmit`) completes with zero TypeScript errors.
- `npm run build` (`vite build`) succeeds cleanly without broken imports or bundling errors.
- Existing interactive features operate correctly: language switcher (`kk` / `ru` / `en`), desktop & mobile navigation, Scroll Spy active highlighting in both scroll directions, Beyond the Basics modals, and Music Play/Pause/seek/single-track playback.
- All three language dictionaries (`en`, `kk`, `ru`) remain complete, consistent, and free of untranslated keys or broken formatting.
- Desktop (`>= 1280px`), tablet, and mobile (`320px+`) viewports render cleanly without horizontal overflow, clipped header controls, or obscured content.
- All referenced `/assets/...` media files exist under `public/assets/`, and external links (`mailto:aiymtalgat006@gmail.com`, GitHub, Telegram, Apple Music fallback) remain valid.
- No unrelated source files, `package.json`, or configuration files are modified unless explicitly requested.

---

## 7. Known Limitations

### Verified Limitations (Confirmed in Repository)

- **External Audio Preview Dependency:** `MusicPlaylistPlayer.tsx` fetches track preview URLs from Apple's public iTunes Lookup API (`https://itunes.apple.com/lookup`) and streams audio from `audio-ssl.itunes.apple.com`. Playback is limited to official 30-second AAC previews, depends on Apple service availability and regional licensing, rejects non-HTTPS `previewUrl`/`trackViewUrl` values, and falls back to verified HTTPS Apple Music links or an unavailable/error state.
- **External Font Dependency:** `index.html` loads *Cormorant Garamond* and *Manrope* from `fonts.googleapis.com`; offline or restricted environments fall back to system serif/sans-serif stacks in `src/index.css`.
- **Static Client-Only SPA:** There is no backend server, database, CMS, or in-page contact submission form; `ContactSection` links out via `mailto:`, GitHub, and Telegram, and language choice persists only in browser `localStorage`.
- **Code-Driven Content:** Portfolio text and translations are compiled directly from `src/i18n/translations.ts` and `src/data/contactConfig.ts`, requiring source edits and a rebuild to update content.
- **No ESLint or Automated Test Suite:** `package.json` defines `npm run lint` as `tsc --noEmit` and provides no unit, integration, or E2E test runner.
- **Remaining Starter Carryover & Lockfile:** `.env.example` retains unused template variables (`GEMINI_API_KEY`, `APP_URL`), and `src/assets/images/` contains unreferenced image files. Dependencies are tracked in `bun.lock` without a `package-lock.json` (`npm audit` returns `ENOLOCK`, while `bun audit` inspects the lockfile).
- **Missing Repository Artifacts:** No `.git` directory, `LICENSE` file, or editable UML diagram source files (`.puml`, `.mmd`, `.drawio`, `.excalidraw`) are currently present in the workspace.

### Items Requiring Further Investigation / Verification

- **Media Licensing & Attribution:** Exact source citations and redistribution rights for third-party movie/anime promotional posters (`public/assets/media/`), Google Fonts license documentation, institutional/hobby photos, and owner-uploaded images have not yet been formally documented in a `LICENSE` or attribution manifest.
- **Legacy Asset Cleanup Scope:** Whether unreferenced files in `src/assets/images/` and starter placeholders in `.env.example` should be removed prior to final grading/deployment requires confirmation.
- **Cross-Device Browser Verification:** While `App.tsx` pairs `scrollend` with a debounce/timeout fallback for smooth programmatic scrolling, real-device verification across older mobile WebKit/Chromium versions should be performed manually when testing changes.
