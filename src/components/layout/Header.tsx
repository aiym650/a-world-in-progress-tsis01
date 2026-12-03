import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ALL_SECTION_IDS, HEADER_NAV_IDS } from '../../data/sections';
import { useLanguage } from '../../i18n/LanguageContext';
import { SectionId } from '../../types/portfolio';
import { LanguageSwitcher } from './LanguageSwitcher';

interface HeaderProps {
  activeSection: SectionId;
  onNavigate: (sectionId: SectionId) => void;
}

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const { t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const menuToggleRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileMenuOpen(false);
        requestAnimationFrame(() => {
          menuToggleRef.current?.focus();
        });
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (sectionId: SectionId) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-midnight-navy/92 backdrop-blur-md border-b border-starlight-gold/25 shadow-[0_6px_24px_-12px_rgba(3,10,26,0.75)]"
    >
      <div className="mx-auto max-w-[1200px] px-3 sm:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Zone 1: Brand wordmark (truncates gracefully only on ultra-narrow screens so controls never clip) */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="inline-flex items-center gap-1.5 sm:gap-2 font-serif text-[17px] sm:text-2xl font-semibold tracking-tight text-warm-cream min-w-0 hover:text-starlight-gold transition-colors duration-150 py-1"
        >
          <svg
            viewBox="0 0 18 18"
            fill="none"
            aria-hidden="true"
            className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-starlight-gold shrink-0"
          >
            <path
              d="M9 1.5C9.8 5.8 12.2 8.2 16.5 9C12.2 9.8 9.8 12.2 9 16.5C8.2 12.2 5.8 9.8 1.5 9C5.8 8.2 8.2 5.8 9 1.5Z"
              fill="currentColor"
            />
          </svg>
          <span className="truncate">{t.header.brand}</span>
        </a>

        {/* Zone 2: Clean single-line desktop navigation */}
        <nav
          aria-label={t.meta.primaryNavLabel}
          className="hidden xl:flex items-center gap-4 2xl:gap-5"
        >
          {HEADER_NAV_IDS.map((sectionId) => {
            const section = t.sections[sectionId];
            const isActive = activeSection === sectionId;
            return (
              <a
                key={sectionId}
                href={`#${sectionId}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(sectionId);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`group relative py-2 text-[13px] 2xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-starlight-gold'
                    : 'text-moonlight-mist hover:text-warm-cream'
                }`}
              >
                {section.shortTitle}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-1 h-[1.5px] bg-starlight-gold transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <LanguageSwitcher compact />

          <button
            ref={menuToggleRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? t.meta.closeMenuLabel : t.meta.openMenuLabel}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-starlight-gold/40 bg-deep-blue/90 text-warm-cream hover:bg-deep-blue hover:border-starlight-gold/75 transition-colors duration-150 cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Overlay Mobile & Tablet Dropdown Menu (positioned below fixed 64px header so page layout never shifts) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="xl:hidden absolute top-full inset-x-0 z-40 border-b border-starlight-gold/30 bg-midnight-navy/97 backdrop-blur-lg shadow-[0_24px_48px_-12px_rgba(3,10,26,0.92)] max-h-[calc(100dvh-4.25rem)] overflow-y-auto"
          >
            <div className="mx-auto max-w-[1200px] px-4 sm:px-8 py-5 sm:py-6">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-starlight-gold mb-3.5">
                {t.header.menuHeading}
              </p>
              <nav aria-label={t.meta.footerNavLabel} className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {ALL_SECTION_IDS.map((sectionId) => {
                  const section = t.sections[sectionId];
                  const isActive = activeSection === sectionId;
                  return (
                    <a
                      key={sectionId}
                      href={`#${sectionId}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(sectionId);
                      }}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl min-h-[48px] transition-colors duration-150 ${
                        isActive
                          ? 'bg-deep-blue text-starlight-gold font-medium border border-starlight-gold/55 shadow-[0_6px_18px_-8px_rgba(244,198,109,0.35)]'
                          : 'text-moonlight-mist hover:text-warm-cream hover:bg-deep-blue/60 border border-transparent'
                      }`}
                    >
                      <span className="flex items-baseline gap-3 min-w-0">
                        <span className="text-xs font-medium tabular-nums text-starlight-gold shrink-0">
                          {section.number}
                        </span>
                        <span className="text-[15px] truncate">{section.title}</span>
                      </span>

                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-starlight-gold shrink-0"
                        />
                      )}
                    </a>
                  );
                })}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
