import { ArrowDownRight, ArrowUp } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { SectionId } from '../../types/portfolio';

interface AboutSectionProps {
  onNavigate: (sectionId: SectionId) => void;
}

const PORTRAIT_IMAGE_URL =
  '/assets/aistudio/WhatsApp_Image_2026-12-01_at_13.10.23_160eca12.jpeg';

export function AboutSection({ onNavigate }: AboutSectionProps) {
  const { t } = useLanguage();
  const about = t.aboutSection;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 py-20 sm:py-24 lg:py-28 border-t border-starlight-gold/25"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        {/* Editorial Profile Header */}
        <header className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-starlight-gold mb-4">
            {about.kicker}
          </p>

          <h2
            id="about-heading"
            className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] font-medium leading-[1.08] tracking-tight text-warm-cream"
          >
            {about.heading}
          </h2>

          <p className="mt-4 text-base sm:text-lg leading-[1.7] text-peach-clouds">
            {about.subtitle}
          </p>
        </header>

        {/* Personal Introduction Essay + Personal Portrait */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-8 space-y-6 max-w-[64ch]">
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base sm:text-[17px] leading-[1.85] text-warm-cream"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="lg:col-span-4 lg:justify-self-end lg:-mt-12 w-full max-w-[300px] sm:max-w-[320px] lg:max-w-[340px] mx-auto lg:mx-0">
            <figure className="relative rounded-2xl border border-starlight-gold/55 bg-deep-blue/45 backdrop-blur-xs p-2.5 shadow-[0_22px_50px_-20px_rgba(3,10,26,0.85)]">
              <div className="overflow-hidden rounded-xl border border-starlight-gold/25">
                <img
                  src={PORTRAIT_IMAGE_URL}
                  alt={about.portraitLabel}
                  loading="lazy"
                  className="w-full h-auto block"
                />
              </div>
            </figure>
          </div>
        </div>

        {/* Subsection: A Few Things That Define My World */}
        <div className="mt-16 sm:mt-20 pt-14 border-t border-starlight-gold/25">
          <h3 className="font-serif text-2xl sm:text-3xl lg:text-[2.125rem] font-medium leading-[1.2] text-warm-cream">
            {about.subsectionHeading}
          </h3>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {about.pillars.map((pillar) => (
              <article
                key={pillar.number}
                className="pt-6 border-t border-starlight-gold/45 space-y-3"
              >
                <p className="text-xs font-semibold tracking-[0.14em] tabular-nums text-starlight-gold">
                  {pillar.number}
                </p>

                <h4 className="font-serif text-2xl font-medium leading-snug text-warm-cream">
                  {pillar.heading}
                </h4>

                <p className="text-[15px] leading-[1.8] text-warm-cream/90">
                  {pillar.body}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Clean localized navigation actions */}
        <div className="mt-14 pt-6 border-t border-starlight-gold/20 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('education')}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-starlight-gold hover:bg-starlight-gold-hover text-midnight-navy border border-warm-cream/40 text-sm font-semibold shadow-[0_10px_28px_-8px_rgba(244,198,109,0.4)] hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
          >
            <span>{about.nextChapterCta}</span>
            <ArrowDownRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-deep-blue/80 hover:bg-deep-blue border border-starlight-gold/35 text-sm font-medium text-warm-cream transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
          >
            <ArrowUp className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            <span>{about.backToIndexCta}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
