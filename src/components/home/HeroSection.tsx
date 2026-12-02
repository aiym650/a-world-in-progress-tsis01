import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../../i18n/LanguageContext';
import { SectionId } from '../../types/portfolio';

interface HeroSectionProps {
  onNavigate: (sectionId: SectionId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="pt-16 pb-16 sm:pt-24 sm:pb-24 lg:pt-32 lg:pb-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        {/* Centered typographic focal block with generous negative space for the starry sky */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center flex flex-col items-center"
        >
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-starlight-gold mb-6">
            {t.hero.kicker}
          </p>

          <h1
            id="hero-heading"
            className="font-serif text-[2.75rem] sm:text-6xl lg:text-[4.5rem] font-medium leading-[1.05] tracking-tight text-warm-cream"
          >
            {t.hero.title}
          </h1>

          <p className="mt-7 text-base sm:text-lg leading-[1.8] text-moonlight-mist max-w-[58ch]">
            {t.hero.leadText}
          </p>

          <div className="mt-9 flex items-center justify-center">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="group inline-flex items-center gap-2 py-2.5 px-1 text-sm font-medium text-warm-cream hover:text-starlight-gold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
            >
              <span className="border-b border-starlight-gold/65 group-hover:border-starlight-gold transition-colors duration-150">
                {t.hero.secondaryCta}
              </span>
              <ArrowRight
                className="w-4 h-4 stroke-[1.75] transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </motion.div>

        {/* Full-width 4-column identity & structure strip below the centered hero */}
        <div className="mt-20 sm:mt-24 pt-9 border-t border-starlight-gold/25 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {t.hero.stripItems.map((item) => (
            <div key={item.index} className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs text-starlight-gold">
                <span className="tabular-nums font-semibold">{item.index}</span>
                <span aria-hidden="true">·</span>
                <span className="uppercase tracking-[0.1em] font-medium">{item.label}</span>
              </div>
              <p className="text-sm sm:text-[15px] font-medium text-warm-cream">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
