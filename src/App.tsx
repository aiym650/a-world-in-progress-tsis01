import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { HeroSection } from './components/home/HeroSection';
import { PhilosophyBand } from './components/home/PhilosophyBand';
import { Layout } from './components/layout/Layout';
import { AboutSection } from './components/sections/AboutSection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { ContactSection } from './components/sections/ContactSection';
import { EducationSection } from './components/sections/EducationSection';
import { FutureGoalsSection } from './components/sections/FutureGoalsSection';
import { MyLittleWorldSection } from './components/sections/MyLittleWorldSection';
import { ALL_SECTION_IDS } from './data/sections';
import { LanguageProvider } from './i18n/LanguageContext';
import { SectionId } from './types/portfolio';

const BOUNDARY_HYSTERESIS_PX = 14;
const PROGRAMMATIC_SCROLL_MAX_MS = 1500;
const SCROLL_SETTLE_DELAY_MS = 140;

function getHeaderHeight(): number {
  const header = document.querySelector('header');
  return header ? header.getBoundingClientRect().height : 64;
}

function resolveActiveSection(currentActive: SectionId): SectionId {
  const scrollY = window.scrollY;
  const viewportHeight = window.innerHeight;
  const docHeight = document.documentElement.scrollHeight;

  if (scrollY <= 24) {
    return 'home';
  }

  if (viewportHeight + scrollY >= docHeight - 24) {
    return ALL_SECTION_IDS[ALL_SECTION_IDS.length - 1];
  }

  const headerHeight = getHeaderHeight();
  const activationLine = headerHeight + Math.min(120, viewportHeight * 0.18);

  const currentIndex = ALL_SECTION_IDS.indexOf(currentActive);
  let candidate: SectionId = 'home';

  for (let i = 0; i < ALL_SECTION_IDS.length; i += 1) {
    const id = ALL_SECTION_IDS[i];
    const el = document.getElementById(id);
    if (!el) continue;

    const top = el.getBoundingClientRect().top;
    // Apply a small hysteresis deadband around section boundaries to avoid rapid switching
    const threshold =
      i > currentIndex
        ? activationLine - BOUNDARY_HYSTERESIS_PX / 2
        : i === currentIndex
          ? activationLine + BOUNDARY_HYSTERESIS_PX
          : activationLine;

    if (top <= threshold) {
      candidate = id;
    }
  }

  return candidate;
}

function PortfolioPage() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const activeSectionRef = useRef<SectionId>('home');
  const isProgrammaticScrollRef = useRef(false);
  const programmaticTimeoutRef = useRef<number | null>(null);
  const settleTimeoutRef = useRef<number | null>(null);
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  const clearProgrammaticLock = useCallback(() => {
    isProgrammaticScrollRef.current = false;
    if (programmaticTimeoutRef.current !== null) {
      window.clearTimeout(programmaticTimeoutRef.current);
      programmaticTimeoutRef.current = null;
    }
    if (settleTimeoutRef.current !== null) {
      window.clearTimeout(settleTimeoutRef.current);
      settleTimeoutRef.current = null;
    }
  }, []);

  const scrollToSection = useCallback(
    (sectionId: SectionId) => {
      clearProgrammaticLock();
      isProgrammaticScrollRef.current = true;
      activeSectionRef.current = sectionId;
      setActiveSection(sectionId);

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const scrollBehavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: scrollBehavior });
      } else {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: scrollBehavior, block: 'start' });
        }
      }

      programmaticTimeoutRef.current = window.setTimeout(() => {
        clearProgrammaticLock();
      }, PROGRAMMATIC_SCROLL_MAX_MS);
    },
    [clearProgrammaticLock],
  );

  useEffect(() => {
    const syncActiveSection = () => {
      rafIdRef.current = null;
      if (isProgrammaticScrollRef.current) return;

      const nextSection = resolveActiveSection(activeSectionRef.current);
      if (nextSection !== activeSectionRef.current) {
        activeSectionRef.current = nextSection;
        setActiveSection(nextSection);
      }
    };

    const scheduleSync = () => {
      if (rafIdRef.current !== null) return;
      rafIdRef.current = window.requestAnimationFrame(syncActiveSection);
    };

    const handleScroll = () => {
      if (isProgrammaticScrollRef.current) {
        if (settleTimeoutRef.current !== null) {
          window.clearTimeout(settleTimeoutRef.current);
        }
        settleTimeoutRef.current = window.setTimeout(() => {
          clearProgrammaticLock();
          scheduleSync();
        }, SCROLL_SETTLE_DELAY_MS);
        return;
      }
      scheduleSync();
    };

    const handleScrollEnd = () => {
      if (isProgrammaticScrollRef.current) {
        clearProgrammaticLock();
        scheduleSync();
      }
    };

    const handleUserInterrupt = () => {
      if (isProgrammaticScrollRef.current) {
        clearProgrammaticLock();
      }
    };

    const headerHeight = Math.round(getHeaderHeight());
    const observer = new IntersectionObserver(
      () => {
        scheduleSync();
      },
      {
        root: null,
        rootMargin: `-${headerHeight}px 0px -35% 0px`,
        threshold: [0, 0.15, 0.4],
      },
    );

    for (const id of ALL_SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('scrollend', handleScrollEnd, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });
    window.addEventListener('wheel', handleUserInterrupt, { passive: true });
    window.addEventListener('touchstart', handleUserInterrupt, { passive: true });

    // Initial hash navigation or top-of-page sync
    const hash = window.location.hash.replace('#', '') as SectionId;
    if (hash && hash !== 'home' && ALL_SECTION_IDS.includes(hash)) {
      scrollToSection(hash);
    } else {
      scheduleSync();
    }

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scrollend', handleScrollEnd);
      window.removeEventListener('resize', scheduleSync);
      window.removeEventListener('wheel', handleUserInterrupt);
      window.removeEventListener('touchstart', handleUserInterrupt);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
      clearProgrammaticLock();
    };
  }, [clearProgrammaticLock, scrollToSection]);

  return (
    <Layout activeSection={activeSection} onNavigate={scrollToSection}>
      <HeroSection onNavigate={scrollToSection} />
      <PhilosophyBand />
      <AboutSection onNavigate={scrollToSection} />
      <EducationSection onNavigate={scrollToSection} />
      <MyLittleWorldSection onNavigate={scrollToSection} />
      <AchievementsSection onNavigate={scrollToSection} />
      <FutureGoalsSection onNavigate={scrollToSection} />
      <ContactSection onNavigate={scrollToSection} />
    </Layout>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <PortfolioPage />
      </LanguageProvider>
    </MotionConfig>
  );
}
