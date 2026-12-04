import {
  ArrowDownRight,
  ArrowUp,
  HeartHandshake,
  Trophy,
  Users,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { AchievementSubEntry, SectionId } from '../../types/portfolio';
import { CelestialMotif } from '../ui/CelestialMotif';
import { SectionHeading } from '../ui/SectionHeading';

interface AchievementsSectionProps {
  onNavigate: (sectionId: SectionId) => void;
}

interface StructuredBlockProps {
  number: string;
  title: string;
  intro: string;
  items: AchievementSubEntry[];
  icon: typeof Users;
}

function StructuredAchievementBlock({
  number,
  title,
  intro,
  items,
  icon: IconComponent,
}: StructuredBlockProps) {
  return (
    <article className="relative rounded-2xl bg-deep-blue/60 backdrop-blur-sm border border-starlight-gold/35 hover:border-starlight-gold/60 p-6 sm:p-8 flex flex-col justify-between shadow-[0_18px_42px_-18px_rgba(3,10,26,0.8)] transition-colors duration-200">
      <div>
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-starlight-gold/20">
          <div className="flex items-center gap-2.5 text-starlight-gold">
            <span className="font-serif italic text-base font-semibold tabular-nums">
              {number}
            </span>
            <span className="h-px w-6 bg-starlight-gold/45" aria-hidden="true" />
          </div>

          <div
            aria-hidden="true"
            className="w-9 h-9 rounded-xl border border-starlight-gold/35 bg-midnight-navy/75 text-starlight-gold flex items-center justify-center shrink-0"
          >
            <IconComponent className="w-4 h-4 stroke-[1.65]" />
          </div>
        </div>

        <h3 className="mt-5 font-serif text-2xl sm:text-[1.75rem] font-medium text-warm-cream leading-snug">
          {title}
        </h3>

        <p className="mt-3 text-[15px] leading-[1.75] text-moonlight-mist">
          {intro}
        </p>
      </div>

      <div className="mt-6 space-y-3.5">
        {items.map((item) => (
          <div
            key={item.heading}
            className="rounded-xl bg-midnight-navy/60 border border-starlight-gold/25 p-4 sm:p-5 space-y-2"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="font-serif text-lg sm:text-[1.15rem] font-medium text-warm-cream leading-snug">
                {item.heading}
              </h4>
              {item.tag && (
                <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-starlight-gold">
                  {item.tag}
                </span>
              )}
            </div>

            <p className="text-sm leading-[1.7] text-moonlight-mist">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </article>
  );
}

export function AchievementsSection({ onNavigate }: AchievementsSectionProps) {
  const { t } = useLanguage();
  const section = t.achievementsSection;

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 border-t border-starlight-gold/25"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            headingId="achievements-heading"
            kicker={section.kicker}
            title={section.heading}
            description={section.description}
          />

          <CelestialMotif
            variant="star-divider"
            className="w-28 h-5 text-starlight-gold shrink-0 hidden sm:block"
          />
        </div>

        {/* Four Distinct Editorial Portfolio Blocks */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* 01. Academic Achievement — Clean Text-Based Typographic Block */}
          <article className="relative rounded-2xl bg-deep-blue/70 backdrop-blur-sm border border-starlight-gold/50 hover:border-starlight-gold/75 p-6 sm:p-8 flex flex-col justify-between shadow-[0_20px_46px_-18px_rgba(3,10,26,0.85)] transition-colors duration-200">
            <div>
              <div className="pb-4 border-b border-starlight-gold/25">
                <div className="flex items-center gap-2 text-xs text-starlight-gold">
                  <span className="font-serif italic text-base font-semibold tabular-nums">
                    {section.academic.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="uppercase tracking-[0.11em] font-semibold">
                    {section.academic.categoryLabel}
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-3.5 max-w-xl">
                <h3 className="font-serif text-3xl sm:text-[2.15rem] font-medium text-warm-cream leading-tight">
                  {section.academic.title}
                </h3>

                <p className="text-[15px] leading-[1.8] text-moonlight-mist">
                  {section.academic.description}
                </p>
              </div>
            </div>

            <div className="mt-8 pt-3.5 border-t border-starlight-gold/20">
              <p className="text-xs uppercase tracking-[0.12em] font-semibold text-starlight-gold">
                {section.academic.institutionTag}
              </p>
            </div>
          </article>

          {/* 02. Community & Engagement */}
          <StructuredAchievementBlock
            number={section.community.number}
            title={section.community.title}
            intro={section.community.intro}
            items={section.community.items}
            icon={Users}
          />

          {/* 03. Volunteering Experience */}
          <StructuredAchievementBlock
            number={section.volunteering.number}
            title={section.volunteering.title}
            intro={section.volunteering.intro}
            items={section.volunteering.items}
            icon={HeartHandshake}
          />

          {/* 04. Sports & Teamwork */}
          <StructuredAchievementBlock
            number={section.sports.number}
            title={section.sports.title}
            intro={section.sports.intro}
            items={section.sports.items}
            icon={Trophy}
          />
        </div>

        <article
          aria-labelledby="project-heading"
          className="mt-8 rounded-2xl bg-deep-blue/80 border border-starlight-gold/40 p-6 sm:p-8 space-y-3"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-starlight-gold">
            {section.project.categoryLabel}
          </p>
          <h3 id="project-heading" className="font-serif text-2xl font-semibold text-warm-cream">
            {section.project.title}
          </h3>
          <p className="text-[15px] leading-[1.7] text-moonlight-mist max-w-2xl">
            {section.project.description}
          </p>
          <p className="text-sm text-peach-clouds">{section.project.tech}</p>
          <a
            href="https://github.com/aiym650/a-world-in-progress-tsis01"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] text-sm font-semibold text-starlight-gold underline underline-offset-4"
          >
            {section.project.linkLabel}
          </a>
        </article>

        <ul id="team-projects" className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          {section.teamProjects.map((project) => (
            <li
              key={project.title}
              className="rounded-2xl bg-deep-blue/80 border border-starlight-gold/40 p-6 sm:p-8 space-y-3"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-starlight-gold">
                {section.teamProjectLabel}
              </p>
              <h3 className="font-serif text-2xl font-semibold text-warm-cream">{project.title}</h3>
              <p className="text-[15px] leading-[1.7] text-moonlight-mist">{project.description}</p>
              <p className="text-[15px] leading-[1.7] text-warm-cream">{project.role}</p>
              <p className="text-sm text-peach-clouds">{project.tech}</p>
              {project.link && (
                <a
                  href={project.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] text-sm font-semibold text-starlight-gold underline underline-offset-4"
                >
                  {project.link.label}
                </a>
              )}
            </li>
          ))}
        </ul>

        {/* Clean localized navigation actions */}
        <div className="mt-10 pt-4 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('goals')}
            className="inline-flex items-center justify-center gap-2.5 max-w-full px-4 sm:px-6 py-3 rounded-xl bg-starlight-gold hover:bg-starlight-gold-hover text-midnight-navy border border-warm-cream/40 text-sm font-semibold text-left leading-snug shadow-[0_10px_28px_-8px_rgba(244,198,109,0.4)] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer min-h-[44px]"
          >
            <span>{section.nextChapterCta}</span>
            <ArrowDownRight className="w-4 h-4 stroke-[1.75] shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-deep-blue/80 hover:bg-deep-blue border border-starlight-gold/35 text-sm font-medium text-warm-cream transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
          >
            <ArrowUp className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            <span>{section.backToIndexCta}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
