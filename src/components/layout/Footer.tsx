import { ArrowUp } from 'lucide-react';
import { ALL_SECTION_IDS } from '../../data/sections';
import { useLanguage } from '../../i18n/LanguageContext';
import { SectionId } from '../../types/portfolio';
import { CelestialMotif } from '../ui/CelestialMotif';
import { LanguageSwitcher } from './LanguageSwitcher';

interface FooterProps {
  onNavigate: (sectionId: SectionId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();

  return (
    <footer className="relative z-10 bg-deep-blue/70 backdrop-blur-sm border-t border-starlight-gold/30 mt-20 sm:mt-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-block font-serif text-2xl font-semibold text-warm-cream hover:text-starlight-gold transition-colors duration-150"
            >
              {t.header.brand}
            </a>
            <p className="text-sm leading-[1.7] text-moonlight-mist max-w-sm">
              {t.footer.brandNote}
            </p>
            <CelestialMotif
              variant="star-divider"
              className="w-28 h-4 text-starlight-gold pt-1"
            />
          </div>

          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-starlight-gold mb-4">
              {t.footer.sectionsHeading}
            </h2>
            <nav
              aria-label={t.meta.footerNavLabel}
              className="grid grid-cols-2 gap-x-6 gap-y-2.5"
            >
              {ALL_SECTION_IDS.map((sectionId) => {
                const section = t.sections[sectionId];
                return (
                  <a
                    key={sectionId}
                    href={`#${sectionId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(sectionId);
                    }}
                    className="inline-flex items-baseline gap-2 text-sm text-moonlight-mist hover:text-starlight-gold transition-colors duration-150 py-0.5"
                  >
                    <span className="text-xs tabular-nums text-starlight-gold/85">
                      {section.number}
                    </span>
                    <span>{section.title}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between gap-6">
            <div className="space-y-3 md:text-right">
              <h2 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-starlight-gold">
                {t.footer.languagesHeading}
              </h2>
              <LanguageSwitcher />
            </div>

            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-midnight-navy px-4 py-2.5 rounded-xl bg-starlight-gold hover:bg-starlight-gold-hover border border-warm-cream/40 shadow-[0_6px_18px_-6px_rgba(3,10,26,0.65)] transition-all duration-150 cursor-pointer min-h-[44px]"
            >
              <span>{t.meta.backToTop}</span>
              <ArrowUp className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-10 max-w-3xl space-y-2">
          <h2 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-starlight-gold">
            {t.footer.privacyHeading}
          </h2>
          <p className="text-sm leading-[1.7] text-moonlight-mist">{t.footer.privacyText}</p>
        </div>

        <div className="mt-12 pt-6 border-t border-starlight-gold/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-moonlight-mist">
          <p>{t.footer.copyright}</p>
          <p className="font-serif italic text-sm text-peach-clouds">ҚАЗ · РУС · ENG</p>
        </div>
      </div>
    </footer>
  );
}
