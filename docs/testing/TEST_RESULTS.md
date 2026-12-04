> **Status note (4 December 2026):** These results were recorded locally before deployment. Statements below about deployment or a second tester describe that earlier state. The site is now deployed at https://aworldinprogress.ct.ws; later checks are described in the project report.

# Functional Test Results — A World in Progress

**Course Context:** KBTU Software Engineering TSIS #01 — Task 6  
**Application:** *A World in Progress* (local production build in `dist/`)  
**Target URL:** `http://localhost:4173/` (`vite preview` serving the compiled production bundle)  
**Browser & Tooling:** Preinstalled headless Playwright Chromium (`node` + `@playwright/cli` runtime)

---

## Testing Scope & Limitations

- All executed tests (**MT-01** through **MT-13**) ran against the **locally built production bundle on `localhost:4173`** using **headless Playwright Chromium only**.
- **No second human tester**, **no physical mobile devices**, and **no Firefox, Safari/WebKit, or Microsoft Edge** testing were performed.
- **MT-14** (final deployed-site verification) was **not** executed because InfinityFree deployment has not occurred yet.
- Audio playback in **MT-08** used **simulated PCM WAV media** served via Playwright in-memory route interception (`page.route`), not live Apple CDN AAC audio streaming.

---

## Summary Traceability Matrix

| Test ID | Test Name | Environment / Viewport | Status | Playback Type | Screenshot Evidence |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **MT-01** | Desktop navigation | Chromium (`1440×900`) | **PASS** | N/A | None captured (verified via DOM & scroll metrics) |
| **MT-02** | Scroll Spy | Chromium (`1440×900`) | **PASS** | N/A | None captured (verified via DOM scroll pass) |
| **MT-03** | Language switching | Chromium (`1440×900`) | **PASS** | N/A | None captured (verified via DOM & `<html lang>`) |
| **MT-04** | Language persistence | Chromium (`1440×900`) | **PASS** | N/A | None captured (verified via `localStorage` & reload) |
| **MT-05** | Desktop and tablet layout | Chromium (`1440×900`, `1280×800`, `768×1024`) | **PASS** | N/A | `evidence/mt05_1440.png`, `evidence/mt05_1280.png`, `evidence/mt05_768.png` |
| **MT-06** | Narrow mobile layout (`kk` & `ru`) | Chromium (`320×568`, `375×667`) | **PASS** | N/A | `evidence/mt06_320_kk_top.png`, `evidence/mt06_320_kk_music.png`, `evidence/mt06_320_ru_top.png`, `evidence/mt06_320_ru_music.png`, `evidence/mt06_375_kk_top.png`, `evidence/mt06_375_kk_music.png`, `evidence/mt06_375_ru_top.png`, `evidence/mt06_375_ru_music.png` |
| **MT-07** | Contact links | Chromium (`1280×800`) | **PASS** | N/A | None captured (verified via DOM link attributes) |
| **MT-08** | Music player controls & close cleanup | Chromium (`1280×800`) | **PASS** | **Simulated** (mocked PCM WAV via `page.route`) | `evidence/mt08_music_playing.png` |
| **MT-09** | Modal keyboard accessibility | Chromium (`1280×800`) | **PASS** | N/A | None captured (verified via keyboard focus tracking) |
| **MT-10** | Keyboard navigation & mobile drawer focus | Chromium (`375×667`) | **PASS** | N/A | `evidence/mt10_skip_focus.png` |
| **MT-11** | Image and font fallback | Chromium (`1280×800`) | **PASS** | N/A | `evidence/mt11_font_fallback.png`, `evidence/mt11_broken_poster.png`, `evidence/mt11_broken_cover.png` |
| **MT-12** | Reduced motion (retested after fix) | Chromium (`1440×900`, `reducedMotion: 'reduce'` & `'no-preference'`) | **PASS** | N/A | `evidence/mt12_reduced_motion.png` *(captured in initial run prior to `src/App.tsx` fix; retest verified programmatically)* |
| **MT-13** | External service failure | Chromium (`1280×800`) | **PASS** | Mocked HTTP `500` / aborted audio CDN | `evidence/mt13_external_failure.png` |
| **MT-14** | Final deployed-site verification | InfinityFree production host | **NOT TESTED** | N/A | None (deployment not yet performed) |

---

## Detailed Test Cases

### MT-01: Desktop Navigation
- **Environment & Viewport:** Playwright Chromium (`headless`), `1440×900`, `http://localhost:4173/` (`reducedMotion: 'no-preference'`).
- **Steps:** Load the page and click each of the 7 header `<nav>` links (`#home`, `#about`, `#education`, `#little-world`, `#achievements`, `#goals`, `#contact`) in order, waiting for smooth scroll settlement.
- **Expected Result:** Each click smoothly scrolls to the target section below the sticky header and sets `aria-current="location"` on the active nav link without console/page errors.
- **Actual Observed Result:** All 7 clicks navigated to their target sections (`#home` `top: 65px`; `#about` through `#contact` `top: 80px`), updated `aria-current="location"` to the target `#id`, and produced `0` console/page errors. (Also re-verified after the `src/App.tsx` MT-12 fix.)
- **Status:** **PASS**
- **Playback Type:** N/A
- **Evidence Screenshot:** None captured.

### MT-02: Scroll Spy
- **Environment & Viewport:** Playwright Chromium (`headless`), `1440×900`, `http://localhost:4173/`.
- **Steps:** Scroll down from `y = 0` to `maxScroll` in 8 equal increments (`12.5%` steps), then scroll back up to `y = 0` in 8 equal increments, reading `aria-current="location"` at each stop.
- **Expected Result:** Active navigation indicator updates sequentially downward (`#home` → `#contact`) and back upward (`#contact` → `#home`).
- **Actual Observed Result:** Downward sequence recorded `#home → #home → #about → #education → #little-world → #achievements → #achievements → #goals → #contact`; upward sequence reversed cleanly `#contact → #goals → #achievements → #achievements → #little-world → #education → #about → #home → #home`.
- **Status:** **PASS**
- **Playback Type:** N/A
- **Evidence Screenshot:** None captured.

### MT-03: Language Switching
- **Environment & Viewport:** Playwright Chromium (`headless`), `1440×900`, `http://localhost:4173/`.
- **Steps:** Click `Қазақша` (`kk`), `Русский` (`ru`), and `English` (`en`) using the header `LanguageSwitcher`, then repeat using the footer `LanguageSwitcher`.
- **Expected Result:** `document.documentElement.lang` and visible localized UI text update immediately from both controls.
- **Actual Observed Result:** Header switches updated `<html lang>` (`kk`, `ru`, `en`) and nav copy (`Мен туралы` / `Обо мне` / `About`). Footer switches likewise updated `<html lang>` (`kk`, `ru`, `en`) and localized UI labels across all three languages.
- **Status:** **PASS**
- **Playback Type:** N/A
- **Evidence Screenshot:** None captured.

### MT-04: Language Persistence
- **Environment & Viewport:** Playwright Chromium (`headless`), `1440×900`, `http://localhost:4173/`.
- **Steps:** For each language (`kk`, `ru`, `en`), select the language, verify `localStorage.getItem('awip-portfolio-language')`, call `page.reload()`, and inspect `<html lang>`, `localStorage`, and rendered UI copy.
- **Expected Result:** Selected language persists in `localStorage` and restores automatically after reload.
- **Actual Observed Result:** Reloading restored `kk` (`Мен туралы`), `ru` (`Обо мне`), and `en` (`About`) consistently in both `document.documentElement.lang` and `localStorage`.
- **Status:** **PASS**
- **Playback Type:** N/A
- **Evidence Screenshot:** None captured.

### MT-05: Desktop and Tablet Layout
- **Environment & Viewport:** Playwright Chromium (`headless`), `1440×900`, `1280×800`, and `768×1024`, `http://localhost:4173/`.
- **Steps:** Resize viewport across `1440px`, `1280px`, and `768px`, inspect `document.documentElement.scrollWidth` vs `window.innerWidth`, and verify responsive header navigation (`xl:1280px`).
- **Expected Result:** Zero horizontal overflow at all three widths; desktop nav visible at `1440px` and `1280px`, collapsing to the mobile menu button at `768px`.
- **Actual Observed Result:** `scrollWidth === innerWidth` (`0px` overflow) at `1440px`, `1280px`, and `768px`. Desktop nav was visible with menu button hidden at `1440px` and `1280px`; desktop nav was hidden with hamburger menu button visible at `768px`.
- **Status:** **PASS**
- **Playback Type:** N/A
- **Evidence Screenshots:** `evidence/mt05_1440.png`, `evidence/mt05_1280.png`, `evidence/mt05_768.png`.

### MT-06: Narrow Mobile Layout (`320px` and `375px` in `kk` and `ru`)
- **Environment & Viewport:** Playwright Chromium (`headless`), `320×568` and `375×667`, Kazakh (`kk`) and Russian (`ru`), `http://localhost:4173/`.
- **Steps:** Switch between `kk` and `ru` at `320px` and `375px` widths; verify document horizontal overflow, header control bounds (`LanguageSwitcher` and hamburger button), `nextChapterCta` button wrapping in `#education`, `#little-world`, `#achievements`, `#goals`, and Music modal title wrapping.
- **Expected Result:** Zero horizontal overflow, `>= 44px` touch targets on mobile header controls, wrapping CTA buttons without text clipping, and up-to-2-line wrapping on music track titles.
- **Actual Observed Result:** `overflowPx: 0` on both the main page and open Music modal in all 4 combinations (`320_kk`, `320_ru`, `375_kk`, `375_ru`). Language switcher buttons measured `44px` height and menu button measured `44×44px` (`right: 308px` at `320px`, `363px` at `375px`). All 4 `nextChapterCta` buttons had `overflowsViewport: false` and `clippedInside: false` (e.g., long Russian Education CTA wrapped cleanly to `288×65px` at `320px` and `343×65px` at `375px`). Music titles used `-webkit-line-clamp: 2`, wrapped cleanly (`28px` / `55px`), and stayed within dialog bounds (`overflowsDialog: false`). `0` console/page errors.
- **Status:** **PASS**
- **Playback Type:** N/A
- **Evidence Screenshots:**
  - `evidence/mt06_320_kk_top.png`, `evidence/mt06_320_kk_music.png`
  - `evidence/mt06_320_ru_top.png`, `evidence/mt06_320_ru_music.png`
  - `evidence/mt06_375_kk_top.png`, `evidence/mt06_375_kk_music.png`
  - `evidence/mt06_375_ru_top.png`, `evidence/mt06_375_ru_music.png`

### MT-07: Contact Links
- **Environment & Viewport:** Playwright Chromium (`headless`), `1280×800`, `http://localhost:4173/`.
- **Steps:** Inspect all anchor elements inside `#contact` without submitting or sending any message.
- **Expected Result:** Valid Email, GitHub, and Telegram `href` destinations, with `target="_blank"` and `rel="noopener noreferrer"` on external web links.
- **Actual Observed Result:**
  - Email: `href="mailto:aiymtalgat006@gmail.com"` (`target: null`, `rel: null`)
  - GitHub: `href="https://github.com/aiym650"` (`target="_blank"`, `rel="noopener noreferrer"`)
  - Telegram: `href="https://t.me/allym11"` (`target="_blank"`, `rel="noopener noreferrer"`)
- **Status:** **PASS**
- **Playback Type:** N/A
- **Evidence Screenshot:** None captured.

### MT-08: Music Player
- **Environment & Viewport:** Playwright Chromium (`headless`), `1280×800`, `http://localhost:4173/`.
- **Steps:** Intercept `https://itunes.apple.com/lookup*` and `https://audio-ssl.itunes.apple.com/*.wav` locally in browser memory with a generated 4-second silent PCM WAV buffer (`Accept-Ranges: bytes`, `Content-Length`). Open the **Music** modal, click Play on Track `01` (*Reflections*), click Pause on Track `01`, click Play on Track `02` (*Daddy Issues*), seek Track `02` using the range slider (`ArrowRight` keys), and close the modal via the `Close` button.
- **Expected Result:** Single-track playback works, controls switch Play/Pause states accurately, track switching stops the prior track, seeking updates `audio.currentTime`, and closing the modal releases `<audio>`.
- **Actual Observed Result:**
  - Play Track `01`: `paused: false`, `audio.src` set to mocked `https://...` WAV URL, button label changed to `"Pause preview: Reflections"`.
  - Pause Track `01`: `paused: true`, button label reverted to `"Play preview: Reflections"`.
  - Switch to Track `02`: `audio.src` changed to `mock-track-2.wav`, `paused: false`, Track `01` reverted to Play, Track `02` changed to `"Pause preview: Daddy Issues"`.
  - Seek Track `02` (with `Accept-Ranges: bytes`): `seekableEnd: 4`, `range.value: "1.6"`, `audio.currentTime: 1.619682`. *(An earlier mock lacking `Accept-Ranges: bytes` was treated as non-seekable by Chromium.)*
  - Close modal: `dialogCount: 0`, `audioCount: 0`. `0` console/page errors.
- **Status:** **PASS**
- **Playback Type:** **Simulated WAV playback** via Playwright `page.route` (not live Apple CDN AAC audio playback).
- **Evidence Screenshot:** `evidence/mt08_music_playing.png`.

### MT-09: Modal Keyboard Accessibility
- **Environment & Viewport:** Playwright Chromium (`headless`), `1280×800`, `http://localhost:4173/`.
- **Steps:** Focus the *Movies & Series* category card, open the modal via `Enter`, inspect `role="dialog"` and `aria-modal="true"`, press `Tab` 12 times and `Shift+Tab` 8 times, then press `Escape`.
- **Expected Result:** Focus moves inside the modal on open, `Tab` and `Shift+Tab` stay trapped inside `[role="dialog"]`, and `Escape` closes the modal and returns focus to the triggering card.
- **Actual Observed Result:** Modal opened with `role="dialog"`, `aria-modal="true"`, and `activeInsideOnOpen: true`. Neither `Tab` (`tabEscaped: false`) nor `Shift+Tab` (`shiftTabEscaped: false`) exited the dialog. Pressing `Escape` closed the dialog (`dialogOpen: 0`) and restored `document.activeElement` to the *Movies & Series* trigger button.
- **Status:** **PASS**
- **Playback Type:** N/A
- **Evidence Screenshot:** None captured.

### MT-10: Keyboard Navigation
- **Environment & Viewport:** Playwright Chromium (`headless`), `375×667`, `http://localhost:4173/`.
- **Steps:** Press `Tab` from initial page load to focus the skip link, press `Enter`, then focus and open `#mobile-navigation-drawer` via keyboard `Enter`, press `Tab` into the drawer, and press `Escape`.
- **Expected Result:** Skip link becomes visible on focus and moves focus to `<main id="main-content">`; mobile drawer opens, receives keyboard focus, closes on `Escape`, and returns focus to the hamburger toggle button.
- **Actual Observed Result:** First `Tab` focused `<a href="#main-content">Skip to main content</a>` (`173×40px` at `top: 12px`); `Enter` focused `MAIN#main-content`. Opening the menu toggle set `aria-expanded="true"`, `Tab` moved focus into `#mobile-navigation-drawer` (`activeInDrawer: true`), and `Escape` set `aria-expanded="false"` with `focusReturnedToMenuBtn: true`. Global `:focus-visible` styling (`2px solid #F4C66D`) is configured in `src/index.css`.
- **Status:** **PASS**
- **Playback Type:** N/A
- **Evidence Screenshot:** `evidence/mt10_skip_focus.png`.

### MT-11: Image and Font Fallback
- **Environment & Viewport:** Playwright Chromium (`headless`), `1280×800`, `http://localhost:4173/`.
- **Steps:** Abort `https://fonts.googleapis.com/**`, `https://fonts.gstatic.com/**`, `**/movie_harry_potter.jpg`, and `**/music_reflections.jpg` via `page.route`; inspect main page typography and open the *Movies & Series* and *Music* modals.
- **Expected Result:** Layout stays readable with system fallback fonts when Google Fonts fail; broken poster and album cover images render graceful fallbacks without JS errors.
- **Actual Observed Result:** Page rendered with system fallback font stacks (`overflowPx: 0`, `h1Visible: true`). Aborted poster and cover images rendered accessible `[role="img"]` fallback containers (`aria-label="Harry Potter"` and `"Reflections — The Neighbourhood"`). `0` page errors.
- **Status:** **PASS**
- **Playback Type:** N/A
- **Evidence Screenshots:** `evidence/mt11_font_fallback.png`, `evidence/mt11_broken_poster.png`, `evidence/mt11_broken_cover.png`.

### MT-12: Reduced Motion (Retested After `src/App.tsx` Fix)
- **Environment & Viewport:** Playwright Chromium (`headless`), `1440×900` (and `1280×800` in initial run), `http://localhost:4173/`, tested with both `reducedMotion: 'reduce'` and `reducedMotion: 'no-preference'`.
- **Steps:**
  1. *(Initial run)* Verified `prefers-reduced-motion: reduce` CSS behavior (star animations clamped to `0.01ms` / `1e-05s`, `html` `scroll-behavior: auto`), which revealed a defect where JS `scrollToSection` in `src/App.tsx` still used `behavior: 'smooth'` (`scrollY` moved gradually: `89px` at `80ms`, `1241px` at `580ms`).
  2. *(Post-fix retest)* Updated `scrollToSection` in `src/App.tsx` to detect `window.matchMedia('(prefers-reduced-motion: reduce)').matches` and use `behavior: 'auto'` when enabled, then retested both `reducedMotion: 'reduce'` (`#about`, `#contact`, `#home`) and `reducedMotion: 'no-preference'` (`#about`, `#home`, and all 7 links).
- **Expected Result:** Under `prefers-reduced-motion: reduce`, CSS animations are minimized and clicking section links jumps immediately (`behavior: 'auto'`); under normal motion (`no-preference`), smooth scrolling remains active.
- **Actual Observed Result:**
  - Under `reducedMotion: 'reduce'` (`matchesReduce: true`): Clicking `#about` jumped immediately (`scrollY: 1241`, `top: 80` at `20ms`, unchanged at `500ms`); clicking `#contact` jumped immediately (`scrollY: 7919`, `top: 80` at `20ms`); clicking `#home` jumped immediately to `scrollY: 0` at `20ms` (`0` errors).
  - Under `reducedMotion: 'no-preference'` (`matchesNormalReduce: false`): Clicking `#about` scrolled smoothly (`scrollY: 89` at `80ms` → `1241` settled), clicking `#home` scrolled smoothly back (`scrollY: 1152` at `80ms` → `0` settled), and all 7 header links navigated cleanly (`0` errors).
- **Status:** **PASS**
- **Playback Type:** N/A
- **Evidence Screenshot:** `evidence/mt12_reduced_motion.png` *(captured during initial pre-fix run; post-fix behavior verified via automated Chromium assertions above)*.

### MT-13: External Service Failure
- **Environment & Viewport:** Playwright Chromium (`headless`), `1280×800`, `http://localhost:4173/`.
- **Steps:** Mock `https://itunes.apple.com/lookup*` to return HTTP `500` and abort `https://audio-ssl.itunes.apple.com/**` via `page.route`; open the **Music** modal and click Play on Track `01` (*Reflections*).
- **Expected Result:** Player catches lookup/playback failure gracefully, displays a localized status message, and preserves a safe `https:` Apple Music fallback link without unhandled errors.
- **Actual Observed Result:** Rendered `role="status"` containing `"Playback unavailable"` and `"Listen on Apple Music"` linking to `https://music.apple.com/us/album/reflections/1440532502?i=1440532773` with `target="_blank"` and `rel="noopener noreferrer"`. `0` page errors.
- **Status:** **PASS**
- **Playback Type:** Mocked HTTP `500` iTunes lookup + aborted audio CDN stream.
- **Evidence Screenshot:** `evidence/mt13_external_failure.png`.

### MT-14: Final Deployed-Site Verification
- **Environment & Viewport:** InfinityFree production hosting environment.
- **Steps / Expected:** Verify live deployed portfolio on InfinityFree across real devices/browsers once deployed.
- **Actual Observed Result:** Not executed; deployment to InfinityFree has not yet taken place.
- **Status:** **NOT TESTED**
- **Playback Type:** N/A
- **Evidence Screenshot:** None.
