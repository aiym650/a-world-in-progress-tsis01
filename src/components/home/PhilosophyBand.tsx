import { useLanguage } from '../../i18n/LanguageContext';
import { CelestialMotif } from '../ui/CelestialMotif';

export function PhilosophyBand() {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="philosophy-heading"
      className="border-t border-starlight-gold/25 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <CelestialMotif
            variant="star-divider"
            className="w-28 h-4 text-starlight-gold/85 mx-auto mb-6"
          />

          <h2
            id="philosophy-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-[3rem] font-medium leading-[1.12] tracking-tight text-warm-cream"
          >
            {t.philosophy.heading}
          </h2>

          <p className="mt-6 text-base sm:text-lg leading-[1.85] text-warm-cream/90 max-w-[54ch] mx-auto">
            {t.philosophy.body}
          </p>

          <div
            aria-hidden="true"
            className="mt-8 flex items-center justify-center gap-3 text-starlight-gold/70"
          >
            <span className="w-1 h-1 rounded-full bg-current" />
            <svg viewBox="0 0 18 18" fill="none" className="w-3 h-3">
              <path
                d="M9 1.5C9.7 5.7 12.3 8.3 16.5 9C12.3 9.7 9.7 12.3 9 16.5C8.3 12.3 5.7 9.7 1.5 9C5.7 8.3 8.3 5.7 9 1.5Z"
                fill="currentColor"
              />
            </svg>
            <span className="w-1 h-1 rounded-full bg-current" />
          </div>
        </div>
      </div>
    </section>
  );
}
