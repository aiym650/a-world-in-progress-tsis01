# A World in Progress

A personal and academic portfolio website built for **Aiym**, a third-year Information Systems student at KBTU in Almaty, Kazakhstan. Designed with a midnight-navy starry sky backdrop, warm cream surfaces, and gold editorial typography, the application presents personal background, education, curated interests, achievements, future goals, and verified contact channels in a single-page responsive layout.

**Live Website:** [https://a-world-in-progress.ai.studio](https://a-world-in-progress.ai.studio)

---

## Project Purpose and Objectives

**A World in Progress** serves as a structured, multilingual digital portfolio designed to document academic milestones, community involvement, and personal interests with clarity and restraint.

Key objectives of the project include:

- **Structured Storytelling:** Organizing personal, academic, and extracurricular milestones into seven sequential sections rather than a generic resume template.
- **Responsive Accessibility:** Providing consistent navigation and readability across desktop, tablet, and mobile viewports with keyboard-accessible controls, semantic landmarks, and reduced-motion support.
- **Multilingual Experience:** Delivering complete Kazakh, Russian, and English translations through a client-side internationalization context with browser persistence.
- **Interactive Media Exploration:** Offering category-based modal views for movies, anime, hobbies, and a custom HTML5 music preview player without external routing overhead.

---

## Website Sections and Functionality

The single-page layout (`src/App.tsx`) guides visitors through seven numbered chapters (`01.`–`07.`), supported by a sticky header, mobile dropdown drawer, and footer index:

1. **01. Home (`HeroSection` & `PhilosophyBand`)**
   - Introduces the portfolio owner, academic focus at KBTU, location, and supported languages through a centered hero block and a four-column summary strip, followed by a brief personal philosophy band.
2. **02. About Me (`AboutSection`)**
   - Combines a personal introduction essay, a portrait photograph, and three defining pillars (*Information Systems*, *Curiosity & Creativity*, and *Balanced Growth*).
3. **03. Education (`EducationSection`)**
   - Displays a two-stage vertical academic timeline covering graduation from **Naimanbai School** (including the **Altyn Belgi** distinction photograph) and ongoing undergraduate studies in **Information Systems** at **KBTU**.
4. **04. Beyond the Basics (`MyLittleWorldSection` & `MusicPlaylistPlayer`)**
   - Presents four minimal clickable category cards (**Movies & Series**, **Anime**, **Music**, and **Hobbies & Interests**) that open animated modal overlays:
     - **Movies & Series** and **Anime:** Vertical (`2:3`) poster layouts for each favorite title.
     - **Music:** An interactive five-track preview player (*Reflections*, *Daddy Issues*, *Pied Piper*, *ABUSE*, and *Is There Someone Else?*) featuring square cover art, Play/Pause controls, a scrubbable progress bar with duration display, single-track playback enforcement, dynamic 30-second preview lookup via the public iTunes Lookup API with strict `https:` validation for returned `previewUrl` and `trackViewUrl` links, loading/error states, and direct Apple Music links when previews are unavailable.
     - **Hobbies & Interests:** Photographic (`4:3`) cards with short descriptions.
5. **05. Achievements (`AchievementsSection`)**
   - Highlights four structured blocks: **Academic Achievement** (*Altyn Belgi* at *Naimanbai School*), **Community & Engagement** (*Қызғалдақ* school club and *Zhyly Zhurek* university organization), **Volunteering Experience** (*Almaty Marathon 2025* and *Almaty Open 2025*), and **Sports & Teamwork** (school volleyball/running and university football at *KBTU*).
6. **06. Future Goals (`FutureGoalsSection`)**
   - Uses a two-column editorial journal spread pairing a personal note with four thematic goal cards (*Professional Growth*, *Continuous Learning*, *Personal Development*, and *Global Perspective*).
7. **07. Contact (`ContactSection`)**
   - Provides three clickable contact cards configured in `src/data/contactConfig.ts`:
     - **Email** (`mailto:` link)
     - **GitHub** (direct profile link)
     - **Telegram** (direct profile link)

### Navigation and Scroll Spy

- **Sticky Header & Mobile Drawer (`Header`):** Displays single-line section links on wide screens (`xl` and above) and a compact, touch-friendly dropdown menu on tablet and mobile devices that closes automatically upon link selection, pressing `Escape` (restoring focus to the menu toggle button), or clicking outside.
- **Scroll Spy (`App.tsx`):** Combines `IntersectionObserver`, `requestAnimationFrame`-throttled scroll listeners, sticky header height measurement, and boundary hysteresis to keep the active navigation indicator synchronized when scrolling up or down without flickering during programmatic smooth scrolls.
- **Keyboard & Focus Accessibility (`Layout`, `MyLittleWorldSection`, `LanguageSwitcher`):** Includes a focusable main landmark (`<main id="main-content" tabIndex={-1}>`) for the skip-to-content link, a `Tab`/`Shift+Tab` focus trap with trigger focus restoration inside *Beyond the Basics* modals, and minimum `44px` touch targets on mobile navigation and language controls.

---

## Supported Languages

The application supports three languages managed via `LanguageProvider` (`src/i18n/LanguageContext.tsx`) and `translations` (`src/i18n/translations.ts`):

- **English (`en`)** — Default fallback language
- **Kazakh (`kk`)** — Қазақша
- **Russian (`ru`)** — Русский

Switching languages via `LanguageSwitcher` updates all section copy, navigation labels, modal controls, `<html lang>`, `<title>`, localized `<meta name="description">`, `og:title`, and `og:description`, while persisting the selected language in `localStorage` under the key `awip-portfolio-language`.

---

## Technologies and Tools Used

- **UI Framework:** React 19 (`react`, `react-dom` `^19.0.1` / `19.3.1` installed)
- **Language:** TypeScript 7 (`typescript` `^7.0.2`)
- **Build Tool & Dev Server:** Vite 8 (`vite` `^8.3.0` / `8.4.1` installed; `@vitejs/plugin-react` `^6.1.1`)
- **Styling:** Tailwind CSS v4 (`tailwindcss`, `@tailwindcss/vite` `^4.3.3` / `4.3.5` installed) with custom theme tokens and animations in `src/index.css`
- **Typography:** Google Fonts (*Cormorant Garamond* and *Manrope*, loaded in `index.html`)
- **Animations:** Motion (`motion/react` via `motion` `^12.23.24` / `12.43.0` installed)
- **Icons:** Lucide React (`lucide-react` `^0.546.0`)
- **Audio Previews:** Browser HTML5 `<audio>` API and the public Apple iTunes Lookup API (`https://itunes.apple.com/lookup`) for official 30-second AAC audio previews, validated for `https:` URLs before playback or linking

---

## Project Structure

```text
.
├── .env.example
├── AGENTS.md
├── bun.lock
├── index.html
├── metadata.json
├── package.json
├── README.md
├── tsconfig.json
├── vite.config.ts
├── public/
│   └── assets/
│       ├── aistudio/                  # Portrait, school, university, and Altyn Belgi photos
│       └── media/                     # Movie/anime posters, album covers, and hobby photos
└── src/
    ├── App.tsx                        # Main layout composition and Scroll Spy logic
    ├── index.css                      # Tailwind CSS import, theme palette, and star animations
    ├── main.tsx                       # React application entry point
    ├── assets/
    │   └── images/                    # Static image assets
    ├── components/
    │   ├── home/
    │   │   ├── HeroSection.tsx        # Opening hero section and identity strip
    │   │   └── PhilosophyBand.tsx     # Editorial philosophy statement
    │   ├── layout/
    │   │   ├── Footer.tsx             # Footer navigation, language switcher, and back-to-top CTA
    │   │   ├── Header.tsx             # Sticky desktop bar and responsive mobile dropdown
    │   │   ├── LanguageSwitcher.tsx   # Kazakh / Russian / English toggle
    │   │   ├── Layout.tsx             # Page shell, skip link, and starry background wrapper
    │   │   └── StarryBackground.tsx   # Animated starfield and constellation backdrop
    │   ├── sections/
    │   │   ├── AboutSection.tsx       # Biography essay, portrait, and core pillars
    │   │   ├── AchievementsSection.tsx# Academic, community, volunteering, and sports blocks
    │   │   ├── ContactSection.tsx     # Email, GitHub, and Telegram contact cards
    │   │   ├── EducationSection.tsx   # School and university timeline
    │   │   ├── FutureGoalsSection.tsx # Reflection spread and future aspirations
    │   │   ├── MusicPlaylistPlayer.tsx# Interactive 5-track preview audio player
    │   │   └── MyLittleWorldSection.tsx# "Beyond the Basics" cards and category modals
    │   └── ui/
    │       ├── CelestialMotif.tsx     # Decorative SVG dividers and motifs
    │       └── SectionHeading.tsx     # Reusable kicker, title, and description header
    ├── data/
    │   ├── contactConfig.ts           # Verified email, GitHub, and Telegram links
    │   └── sections.ts                # Ordered section IDs for header and footer navigation
    ├── i18n/
    │   ├── LanguageContext.tsx        # Language state provider and localStorage persistence
    │   └── translations.ts            # Full translations for en, kk, and ru
    └── types/
        └── portfolio.ts               # TypeScript interfaces for sections and translations
```

---

## Project Instructions and Architecture Documentation

- **Agent / Project Instruction File:** [`AGENTS.md`](./AGENTS.md) is present in the repository root and documents project scope, technology stack, verified development commands, coding conventions, acceptance criteria, and known limitations.
- **Editable UML Diagram Sources:** No editable UML diagram source files (such as `.puml`, `.mmd`, `.drawio`, or `.excalidraw`) currently exist in the repository.

---

## Local Development Setup

### Prerequisites

- **Node.js:** `^20.19.0` or `>=22.12.0` (required by the installed Vite `8.4.1` package; `package.json` itself does not declare an `engines` field, and the environment runs Node `v22.23.5`)
- **npm** (bundled with Node.js) or **Bun** (`bun.lock` is present in the repository root; `package-lock.json` is not present)

### Installation and Verified Scripts

All commands below match the `"scripts"` entries defined in `package.json`:

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the development server** (`vite --port=3000 --host=0.0.0.0`):

   ```bash
   npm run dev
   ```

   Starts the Vite dev server on port `3000`, accessible at `http://localhost:3000`.

3. **Build for production** (`vite build`):

   ```bash
   npm run build
   ```

   Bundles the React application into `dist/` and copies `src/assets` via the Vite plugin configured in `vite.config.ts`.

4. **Preview the production build locally** (`vite preview`):

   ```bash
   npm run preview
   ```

   Serves the built `dist/` bundle locally for verification.

5. **Type-check the codebase** (`tsc --noEmit`):

   ```bash
   npm run lint
   ```

   Runs the TypeScript compiler in no-emit mode to verify types (note: ESLint is not configured in `package.json`).

6. **Clean build artifacts** (`rm -rf dist server.js`):

   ```bash
   npm run clean
   ```

   Removes the generated `dist/` output directory and any `server.js` artifact.

---

## Project Limitations

- **External Audio Preview Dependency:** `MusicPlaylistPlayer.tsx` relies on the public Apple iTunes Lookup API (`https://itunes.apple.com/lookup`) and Apple audio CDN (`audio-ssl.itunes.apple.com`). Previews are capped at official 30-second AAC clips, depend on third-party uptime and regional availability, reject non-HTTPS `previewUrl`/`trackViewUrl` values, and fall back to verified HTTPS Apple Music links when available or display an unavailable/error state otherwise.
- **External Font Loading:** Typography depends on Google Fonts (`Cormorant Garamond` and *Manrope*) in `index.html`; offline environments or blocked requests fall back to local system serif and sans-serif fonts.
- **Static Client-Side Architecture:** The active application runs purely as a client-side SPA with no backend server, database, CMS, or interactive contact form. Contact actions open external clients/platforms (`mailto:`, GitHub, Telegram), and language selection is stored only in browser `localStorage`.
- **Code-Driven Content Updates:** All portfolio copy and translations live in TypeScript modules (`src/i18n/translations.ts`, `src/data/contactConfig.ts`), requiring a code edit and rebuild to publish updates.
- **No ESLint or Automated Test Suite:** `npm run lint` executes `tsc --noEmit` for TypeScript type checking only; no ESLint ruleset or automated unit, integration, or E2E test runner is configured in `package.json`.
- **Template & Lockfile Carryover:** `.env.example` retains unused starter environment placeholders (`GEMINI_API_KEY`, `APP_URL`), and `src/assets/images/` contains unreferenced image files copied to `dist/src/assets` during `vite build`. Additionally, dependencies are locked via `bun.lock` rather than `package-lock.json` (so `npm audit` exits with `ENOLOCK`, while `bun audit` inspects the dependency tree).

---

## Licenses and Attribution

- **Project License:** No `LICENSE` file is currently present in the repository root, and `package.json` sets `"private": true` without a `"license"` field. *(Needs verification if a formal open-source license is required for submission.)*
- **Software Dependencies & Icons (verified from `node_modules/*/package.json`):**
  - **React & React DOM** (`react`, `react-dom` `19.3.1`) — MIT License
  - **Vite** (`vite` `8.4.1`) — MIT License
  - **Tailwind CSS & Vite Plugin** (`tailwindcss`, `@tailwindcss/vite` `4.3.5`) — MIT License
  - **Motion** (`motion` `12.43.0`) — MIT License
  - **Lucide React** (`lucide-react` `0.546.0`) — ISC License
  - **TypeScript** (`typescript` `7.0.2`) — Apache-2.0 License
- **Fonts (`index.html`):**
  - **Cormorant Garamond** and **Manrope** served via Google Fonts. *(Exact font license terms—typically SIL Open Font License—and designer attribution should be verified against Google Fonts if required.)*
- **Custom UI Components:**
  - `StarryBackground.tsx`, `CelestialMotif.tsx`, and `SectionHeading.tsx` are custom-written React/SVG components authored within this project.
- **Media Assets (`public/assets/` & `src/assets/images/`):**
  - **Personal & Institutional Photographs (`public/assets/aistudio/`):** Owner portrait, Altyn Belgi photograph, Naimanbai School photo, and KBTU campus photo. *(Owner-provided/institutional image rights and photo credits need verification prior to public redistribution.)*
  - **Movie & Anime Posters (`public/assets/media/movie_*.jpg`, `anime_*.jpg`):** Promotional poster artwork for *Harry Potter*, *Stranger Things*, *The Avengers*, *The Green Mile*, *Attack on Titan*, *Naruto*, *Demon Slayer*, and *A Silent Voice*. *(Copyrighted promotional materials belonging to their respective studios and rights holders; exact source citations need verification.)*
  - **Music Cover Artwork & Audio Previews (`public/assets/media/music_*.jpg`, `MusicPlaylistPlayer.tsx`):** Official album/single artwork and 30-second previews retrieved via Apple's iTunes Search/Lookup API (`is1-ssl.mzstatic.com` / `audio-ssl.itunes.apple.com`) for *The Neighbourhood*, *BTS*, *Ninety One*, and *The Weeknd*, with direct attribution links to Apple Music.
  - **Hobby Photographs (`public/assets/media/hobby_*.jpg`) & Unused Images (`src/assets/images/`):** Locally stored visual assets. *(Original generation/source attribution and licensing metadata are not recorded in the repository and need verification.)*
