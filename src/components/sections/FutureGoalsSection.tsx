import { ArrowDownRight, ArrowUp, BookOpen, Compass, Feather, Globe } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { FutureGoalId, SectionId } from '../../types/portfolio';
import { CelestialMotif } from '../ui/CelestialMotif';
import { SectionHeading } from '../ui/SectionHeading';

interface FutureGoalsSectionProps {
  onNavigate: (sectionId: SectionId) => void;
}

const GOAL_ICONS: Record<FutureGoalId, typeof Compass> = {
  professional: Compass,
  learning: BookOpen,
  personal: Feather,
  world: Globe,
};

export function FutureGoalsSection({ onNavigate }: FutureGoalsSectionProps) {
  const { t } = useLanguage();
  const goals = t.futureGoalsSection;

  return (
    <section
      id="goals"
      aria-labelledby="goals-heading"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 bg-deep-blue/40 border-t border-starlight-gold/25"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            headingId="goals-heading"
            kicker={goals.kicker}
            title={goals.heading}
            description={goals.description}
          />

          <CelestialMotif
            variant="star-divider"
            className="w-28 h-5 text-starlight-gold shrink-0 hidden sm:block"
          />
        </div>

        {/* Open Warm Cream Storybook Journal Spread */}
        <div className="relative mt-12 bg-warm-cream rounded-3xl border border-starlight-gold/70 p-6 sm:p-10 lg:p-12 shadow-[0_24px_56px_-20px_rgba(3,10,26,0.85)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Margin Column: Personal Reflection Note */}
            <aside className="lg:col-span-4 space-y-6 lg:pr-6 lg:border-r lg:border-deep-blue/15">
              <div className="space-y-3">
                <CelestialMotif
                  variant="landscape-horizon"
                  className="w-36 h-14"
                />
                <h3 className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-midnight-navy">
                  {goals.journalMarginHeading}
                </h3>
                <p className="text-[15px] leading-[1.78] text-deep-blue">
                  {goals.journalMarginBody}
                </p>
              </div>

              <div className="pt-5 border-t border-deep-blue/15">
                <p className="font-serif italic text-lg leading-[1.55] text-deep-blue">
                  {goals.journalMarginSignOff}
                </p>
              </div>
            </aside>

            {/* Right Ruled Journal Entries Column */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-7">
              {goals.items.map((item) => {
                const IconComponent = GOAL_ICONS[item.id];

                return (
                  <article
                    key={item.id}
                    className="rounded-2xl bg-warm-cream-soft border border-deep-blue/15 p-5 sm:p-6 flex flex-col justify-between transition-colors duration-200 hover:border-deep-blue/35"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-deep-blue/15">
                        <div className="flex items-center gap-2 text-xs text-deep-blue">
                          <span className="font-serif italic text-sm font-semibold tabular-nums">
                            {item.number}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="uppercase tracking-[0.09em] font-semibold">
                            {item.themeLabel}
                          </span>
                        </div>

                        <IconComponent
                          className="w-4 h-4 text-deep-blue stroke-[1.75] shrink-0"
                          aria-hidden="true"
                        />
                      </div>

                      <h4 className="mt-4 font-serif text-2xl font-semibold text-midnight-navy">
                        {item.title}
                      </h4>

                      <p className="mt-2.5 text-sm sm:text-[15px] leading-[1.72] text-deep-blue">
                        {item.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Clean localized navigation actions */}
        <div className="mt-10 pt-2 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center justify-center gap-2.5 max-w-full px-4 sm:px-6 py-3 rounded-xl bg-starlight-gold hover:bg-starlight-gold-hover text-midnight-navy border border-warm-cream/40 text-sm font-semibold text-left leading-snug shadow-[0_10px_28px_-8px_rgba(244,198,109,0.4)] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer min-h-[44px]"
          >
            <span>{goals.nextChapterCta}</span>
            <ArrowDownRight className="w-4 h-4 stroke-[1.75] shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-deep-blue/80 hover:bg-deep-blue border border-starlight-gold/35 text-sm font-medium text-warm-cream transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
          >
            <ArrowUp className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            <span>{goals.backToIndexCta}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
