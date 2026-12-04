import { ArrowDownRight, ArrowUp, Award, GraduationCap } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { SectionId } from '../../types/portfolio';
import { CelestialMotif } from '../ui/CelestialMotif';
import { SectionHeading } from '../ui/SectionHeading';

interface EducationSectionProps {
  onNavigate: (sectionId: SectionId) => void;
}

const NAIMANBAI_SCHOOL_PHOTO =
  '/assets/aistudio/71146972_2377291692318534_8171226528189775872_n_af5d4822.jpg';
const ALTYN_BELGI_PHOTO =
  '/assets/aistudio/WhatsApp_Image_2026-12-01_at_13.34.53_75f923fd.jpeg';
const KBTU_UNIVERSITY_PHOTO = '/assets/aistudio/L_height_a7cdb528.webp';

export function EducationSection({ onNavigate }: EducationSectionProps) {
  const { t } = useLanguage();
  const edu = t.educationSection;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 border-t border-starlight-gold/25"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            headingId="education-heading"
            kicker={edu.kicker}
            title={edu.heading}
            description={edu.description}
          />

          <CelestialMotif
            variant="star-divider"
            className="w-28 h-5 text-starlight-gold shrink-0 hidden sm:block"
          />
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-12 sm:mt-14 pl-8 sm:pl-12">
          {/* Continuous starlight vertical timeline spine */}
          <div
            aria-hidden="true"
            className="absolute left-3 sm:left-4 top-3 bottom-3 w-px bg-gradient-to-b from-starlight-gold via-peach-clouds to-starlight-gold/30"
          />

          <ol className="space-y-10 sm:space-y-12">
            {/* Stage 01: School Education — Naimanbai School (Warm Cream Chapter Card) */}
            <li className="relative">
              <div
                aria-hidden="true"
                className="absolute -left-8 sm:-left-12 top-7 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-deep-blue border border-starlight-gold flex items-center justify-center shadow-[0_0_16px_rgba(244,198,109,0.3)]"
              >
                <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-starlight-gold stroke-[1.65]" />
              </div>

              {/* Subtle star decorations around Stage 01 card */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 right-6 w-5 h-5 text-starlight-gold z-10 drop-shadow-[0_0_6px_rgba(244,198,109,0.55)]"
              >
                <path
                  d="M12 2C12.8 7.6 16.4 11.2 22 12C16.4 12.8 12.8 16.4 12 22C11.2 16.4 7.6 12.8 2 12C7.6 11.2 11.2 7.6 12 2Z"
                  fill="currentColor"
                />
              </svg>
              <span
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute top-3 -right-3 w-1.5 h-1.5 rounded-full bg-starlight-gold/80"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -bottom-2 left-10 w-1.5 h-1.5 rounded-full bg-peach-clouds/85"
              />

              <article className="relative bg-warm-cream rounded-2xl border border-starlight-gold/70 p-6 sm:p-8 lg:p-9 shadow-[0_18px_42px_-18px_rgba(3,10,26,0.8)]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                  <div className="lg:col-span-5 space-y-5">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-deep-blue">
                        <span className="font-serif italic text-sm font-semibold">
                          {edu.school.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="uppercase tracking-[0.1em] font-semibold">
                          {edu.school.stageLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{edu.school.statusText}</span>
                      </div>

                      <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-midnight-navy">
                        {edu.school.institution}
                      </h3>

                      <p className="text-sm font-medium text-deep-blue">
                        {edu.school.subtitle}
                      </p>
                    </div>

                    <div className="rounded-2xl p-1.5 bg-warm-cream-soft border border-starlight-gold/80 shadow-[0_14px_30px_-14px_rgba(8,22,50,0.32)]">
                      <div className="overflow-hidden rounded-xl border border-starlight-gold/35">
                        <img
                          src={NAIMANBAI_SCHOOL_PHOTO}
                          alt={edu.school.institution}
                          loading="lazy"
                          className="w-full h-auto block"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-5">
                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {edu.school.highlights.map((item) => (
                        <div
                          key={item.label}
                          className="rounded-xl bg-warm-cream-soft border border-deep-blue/15 p-4 space-y-1.5"
                        >
                          <dt className="text-xs font-semibold tracking-[0.08em] uppercase text-deep-blue">
                            {item.label}
                          </dt>
                          <dd className="text-sm leading-[1.6] text-midnight-navy font-medium">
                            {item.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="rounded-xl bg-warm-cream-soft border border-starlight-gold/75 p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
                      <div className="w-28 sm:w-32 shrink-0 rounded-xl p-1 bg-midnight-navy border border-starlight-gold/80 shadow-[0_10px_24px_-10px_rgba(8,22,50,0.45)]">
                        <div className="overflow-hidden rounded-lg border border-starlight-gold/30">
                          <img
                            src={ALTYN_BELGI_PHOTO}
                            alt={edu.altynBelgiLabel}
                            loading="lazy"
                            className="w-full h-auto block"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-deep-blue">
                          <svg
                            viewBox="0 0 18 18"
                            fill="none"
                            aria-hidden="true"
                            className="w-3.5 h-3.5 text-starlight-gold shrink-0"
                          >
                            <path
                              d="M9 1.5C9.7 5.7 12.3 8.3 16.5 9C12.3 9.7 9.7 12.3 9 16.5C8.3 12.3 5.7 9.7 1.5 9C5.7 8.3 8.3 5.7 9 1.5Z"
                              fill="currentColor"
                            />
                          </svg>
                          <span>{edu.altynBelgiLabel}</span>
                        </p>

                        <p className="text-sm sm:text-[15px] leading-[1.6] text-midnight-navy font-medium">
                          {edu.altynBelgiDescription}
                        </p>
                      </div>
                    </div>

                    <p className="pt-3 border-t border-deep-blue/15 font-serif italic text-[17px] leading-[1.6] text-deep-blue">
                      {edu.school.reflection}
                    </p>
                  </div>
                </div>
              </article>
            </li>

            {/* Stage 02: University Education — KBTU (Deep Blue Starlit Chapter Card) */}
            <li className="relative">
              <div
                aria-hidden="true"
                className="absolute -left-8 sm:-left-12 top-7 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-starlight-gold border border-warm-cream flex items-center justify-center shadow-[0_0_20px_rgba(244,198,109,0.45)]"
              >
                <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-midnight-navy stroke-[1.75]" />
              </div>

              {/* Subtle star decorations around Stage 02 card */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 right-8 w-5 h-5 text-starlight-gold z-10 drop-shadow-[0_0_8px_rgba(244,198,109,0.65)]"
              >
                <path
                  d="M12 2C12.8 7.6 16.4 11.2 22 12C16.4 12.8 12.8 16.4 12 22C11.2 16.4 7.6 12.8 2 12C7.6 11.2 11.2 7.6 12 2Z"
                  fill="currentColor"
                />
              </svg>
              <svg
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -bottom-2 left-12 w-3.5 h-3.5 text-warm-cream/85 z-10"
              >
                <path
                  d="M9 1.5C9.7 5.7 12.3 8.3 16.5 9C12.3 9.7 9.7 12.3 9 16.5C8.3 12.3 5.7 9.7 1.5 9C5.7 8.3 8.3 5.7 9 1.5Z"
                  fill="currentColor"
                />
              </svg>
              <span
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute bottom-8 -right-3 w-1.5 h-1.5 rounded-full bg-starlight-gold/80"
              />

              <article className="relative rounded-2xl bg-deep-blue/75 backdrop-blur-sm border border-starlight-gold/55 p-6 sm:p-8 lg:p-9 shadow-[0_20px_46px_-18px_rgba(3,10,26,0.85)] overflow-hidden">
                <CelestialMotif
                  variant="crescent-constellation"
                  className="hidden sm:block absolute bottom-3 right-5 w-16 h-16 text-starlight-gold/30 pointer-events-none"
                />

                <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                  <div className="lg:col-span-5 space-y-5">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-starlight-gold">
                        <span className="font-serif italic text-sm font-semibold">
                          {edu.university.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="uppercase tracking-[0.1em] font-semibold">
                          {edu.university.stageLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-peach-clouds">{edu.university.statusText}</span>
                      </div>

                      <h3 className="font-serif text-2xl sm:text-3xl font-medium text-warm-cream">
                        {edu.university.institution}
                      </h3>

                      <p className="text-sm font-medium text-moonlight-mist">
                        {edu.university.subtitle}
                      </p>
                    </div>

                    <div className="rounded-2xl p-1.5 bg-midnight-navy/65 border border-starlight-gold/65 shadow-[0_16px_36px_-14px_rgba(3,10,26,0.75)]">
                      <div className="overflow-hidden rounded-xl border border-starlight-gold/25">
                        <img
                          src={KBTU_UNIVERSITY_PHOTO}
                          alt={edu.university.institution}
                          loading="lazy"
                          className="w-full h-auto block"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-5">
                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {edu.university.highlights.map((item) => (
                        <div
                          key={item.label}
                          className="rounded-xl bg-midnight-navy/55 border border-starlight-gold/30 p-4 space-y-1.5"
                        >
                          <dt className="text-xs font-semibold tracking-[0.08em] uppercase text-starlight-gold">
                            {item.label}
                          </dt>
                          <dd className="text-sm leading-[1.6] text-warm-cream font-medium">
                            {item.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <p className="pt-3 border-t border-starlight-gold/25 text-[15px] leading-[1.7] text-moonlight-mist max-w-2xl">
                      {edu.university.reflection}
                    </p>
                  </div>
                </div>
              </article>
            </li>
          </ol>
        </div>

        <div className="mt-10 space-y-5">
          <h3 className="font-serif text-2xl font-semibold text-warm-cream">
            {edu.courses.heading}
          </h3>
          <ul id="course-list" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {edu.courses.items.map((course) => (
              <li
                key={course.title}
                className="rounded-xl bg-deep-blue/80 border border-starlight-gold/35 p-5 space-y-1.5"
              >
                <h4 className="text-base font-semibold text-starlight-gold">{course.title}</h4>
                <p className="text-sm leading-[1.65] text-moonlight-mist">{course.description}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Clean localized navigation actions */}
        <div className="mt-10 pt-2 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('little-world')}
            className="inline-flex items-center justify-center gap-2.5 max-w-full px-4 sm:px-6 py-3 rounded-xl bg-starlight-gold hover:bg-starlight-gold-hover text-midnight-navy border border-warm-cream/40 text-sm font-semibold text-left leading-snug shadow-[0_10px_28px_-8px_rgba(244,198,109,0.4)] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer min-h-[44px]"
          >
            <span>{edu.nextChapterCta}</span>
            <ArrowDownRight className="w-4 h-4 stroke-[1.75] shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-deep-blue/80 hover:bg-deep-blue border border-starlight-gold/35 text-sm font-medium text-warm-cream transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
          >
            <ArrowUp className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            <span>{edu.backToIndexCta}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
