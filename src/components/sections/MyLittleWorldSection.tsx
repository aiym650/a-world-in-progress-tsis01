import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Compass,
  Film,
  Headphones,
  Music,
  Palette,
  Sparkles,
  Trees,
  Utensils,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../../i18n/LanguageContext';
import {
  BeyondBasicsCategoryId,
  BeyondBasicsHobbyId,
  SectionId,
} from '../../types/portfolio';
import { CelestialMotif } from '../ui/CelestialMotif';
import { SectionHeading } from '../ui/SectionHeading';
import { MusicPlaylistPlayer } from './MusicPlaylistPlayer';

interface MyLittleWorldSectionProps {
  onNavigate: (sectionId: SectionId) => void;
}

const CATEGORY_ORDER: ReadonlyArray<BeyondBasicsCategoryId> = [
  'movies',
  'anime',
  'music',
  'hobbies',
];

const CATEGORY_ICONS: Record<BeyondBasicsCategoryId, typeof Film> = {
  movies: Film,
  anime: Sparkles,
  music: Music,
  hobbies: Compass,
};

const HOBBY_ICONS: Record<BeyondBasicsHobbyId, typeof Utensils> = {
  cooking: Utensils,
  drawing: Palette,
  'music-listening': Headphones,
  parks: Trees,
};

const MOVIE_POSTERS: Record<string, string> = {
  '01': '/assets/media/movie_harry_potter.jpg',
  '02': '/assets/media/movie_stranger_things.jpg',
  '03': '/assets/media/movie_the_avengers.jpg',
  '04': '/assets/media/movie_the_green_mile.jpg',
};

const ANIME_POSTERS: Record<string, string> = {
  '01': '/assets/media/anime_attack_on_titan.jpg',
  '02': '/assets/media/anime_naruto.jpg',
  '03': '/assets/media/anime_demon_slayer.jpg',
  '04': '/assets/media/anime_a_silent_voice.jpg',
};

const HOBBY_PHOTOS: Record<BeyondBasicsHobbyId, string> = {
  cooking: '/assets/media/hobby_cooking.jpg',
  drawing: '/assets/media/hobby_drawing.jpg',
  'music-listening': '/assets/media/hobby_music_listening.jpg',
  parks: '/assets/media/hobby_walking_parks.jpg',
};

interface MediaArtworkProps {
  src: string;
  alt: string;
  fallbackIcon: ReactNode;
  className?: string;
}

function MediaArtwork({ src, alt, fallbackIcon, className = '' }: MediaArtworkProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        className={`flex items-center justify-center bg-deep-blue/80 text-starlight-gold/65 ${className}`}
        aria-label={alt}
      >
        <span aria-hidden="true">{fallbackIcon}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}

export function MyLittleWorldSection({ onNavigate }: MyLittleWorldSectionProps) {
  const { t } = useLanguage();
  const content = t.beyondTheBasics;
  const [activeCategoryId, setActiveCategoryId] = useState<BeyondBasicsCategoryId | null>(null);
  const dialogPanelRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const cardButtonRefs = useRef<Partial<Record<BeyondBasicsCategoryId, HTMLButtonElement | null>>>({});
  const lastOpenedIdRef = useRef<BeyondBasicsCategoryId | null>(null);
  const lastTriggerElRef = useRef<HTMLElement | null>(null);

  const activeCategory = activeCategoryId ? content.categories[activeCategoryId] : null;

  const handleOpenCategory = (categoryId: BeyondBasicsCategoryId) => {
    lastOpenedIdRef.current = categoryId;
    lastTriggerElRef.current =
      cardButtonRefs.current[categoryId] ?? (document.activeElement as HTMLElement | null);
    setActiveCategoryId(categoryId);
  };

  const handleCloseModal = () => {
    const returnFocusId = lastOpenedIdRef.current;
    const returnTriggerEl = lastTriggerElRef.current;
    setActiveCategoryId(null);
    requestAnimationFrame(() => {
      if (returnFocusId && cardButtonRefs.current[returnFocusId]) {
        cardButtonRefs.current[returnFocusId]?.focus();
      } else {
        returnTriggerEl?.focus();
      }
    });
  };

  useEffect(() => {
    if (!activeCategoryId) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const FOCUSABLE_SELECTOR =
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleCloseModal();
        return;
      }

      if (event.key === 'Tab') {
        const dialogEl = dialogPanelRef.current;
        if (!dialogEl) return;

        const focusables = Array.from(
          dialogEl.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => el.getClientRects().length > 0);

        if (focusables.length === 0) {
          event.preventDefault();
          dialogEl.focus();
          return;
        }

        const firstEl = focusables[0];
        const lastEl = focusables[focusables.length - 1];
        const activeEl = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!activeEl || !dialogEl.contains(activeEl) || activeEl === firstEl) {
            event.preventDefault();
            lastEl.focus();
          }
        } else if (!activeEl || !dialogEl.contains(activeEl) || activeEl === lastEl) {
          event.preventDefault();
          firstEl.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeCategoryId]);

  return (
    <section
      id="little-world"
      aria-labelledby="little-world-heading"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 bg-deep-blue/40 border-t border-starlight-gold/25"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            headingId="little-world-heading"
            kicker={content.kicker}
            title={content.heading}
            description={content.description}
          />

          <CelestialMotif
            variant="star-divider"
            className="w-28 h-5 text-starlight-gold shrink-0 hidden sm:block"
          />
        </div>

        {/* Prominent My Favourites Collection Heading */}
        <div className="mt-10 pt-8 border-t border-starlight-gold/25 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="w-5 h-5 text-starlight-gold shrink-0"
            >
              <path
                d="M12 2L13.8 10.2L22 12L13.8 13.8L12 22L10.2 13.8L2 12L10.2 10.2L12 2Z"
                fill="currentColor"
              />
            </svg>
            <h3 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-medium tracking-tight text-warm-cream leading-tight">
              {content.favouritesHeading}
            </h3>
          </div>
        </div>

        {/* 4 Minimal Clickable Category Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CATEGORY_ORDER.map((categoryId) => {
            const category = content.categories[categoryId];
            const IconComponent = CATEGORY_ICONS[categoryId];

            return (
              <button
                key={category.id}
                ref={(el) => {
                  cardButtonRefs.current[category.id] = el;
                }}
                type="button"
                onClick={() => handleOpenCategory(category.id)}
                aria-haspopup="dialog"
                className="group relative text-left w-full min-h-[168px] sm:min-h-[192px] rounded-3xl bg-deep-blue/65 backdrop-blur-sm border border-starlight-gold/35 hover:border-starlight-gold/80 hover:bg-deep-blue/85 p-6 sm:p-8 flex flex-col justify-between gap-8 shadow-[0_18px_44px_-18px_rgba(3,10,26,0.75)] hover:shadow-[0_24px_54px_-16px_rgba(244,198,109,0.22)] hover:-translate-y-1 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-starlight-gold focus-visible:ring-offset-2 focus-visible:ring-offset-midnight-navy"
              >
                <div className="w-full flex items-center justify-between gap-4">
                  <div
                    aria-hidden="true"
                    className="w-11 h-11 rounded-xl border border-starlight-gold/40 bg-midnight-navy/75 text-starlight-gold flex items-center justify-center shrink-0 group-hover:bg-starlight-gold group-hover:text-midnight-navy group-hover:border-starlight-gold transition-colors duration-200"
                  >
                    <IconComponent className="w-5 h-5 stroke-[1.65]" />
                  </div>

                  <ArrowUpRight
                    className="w-5 h-5 stroke-[1.65] text-starlight-gold/65 group-hover:text-starlight-gold transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="font-serif text-2xl sm:text-[2rem] font-medium text-warm-cream group-hover:text-starlight-gold transition-colors duration-200 leading-snug">
                  {category.title}
                </h3>
              </button>
            );
          })}
        </div>

        <div className="mt-10 pt-6 border-t border-starlight-gold/25 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('achievements')}
            className="inline-flex items-center justify-center gap-2.5 max-w-full px-4 sm:px-6 py-3 rounded-xl bg-starlight-gold hover:bg-starlight-gold-hover text-midnight-navy border border-warm-cream/40 text-sm font-semibold text-left leading-snug shadow-[0_10px_28px_-8px_rgba(244,198,109,0.4)] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer min-h-[44px]"
          >
            <span>{content.nextChapterCta}</span>
            <ArrowDownRight className="w-4 h-4 stroke-[1.75] shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-deep-blue/80 hover:bg-deep-blue border border-starlight-gold/35 text-sm font-medium text-warm-cream transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
          >
            <ArrowUp className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            <span>{content.backToIndexCta}</span>
          </button>
        </div>
      </div>

      {/* Expanded Category Overlay Modal */}
      <AnimatePresence>
        {activeCategory && (
          <motion.div
            key="beyond-basics-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                handleCloseModal();
              }
            }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-midnight-navy/85 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="beyond-basics-modal-title"
          >
            <motion.div
              ref={dialogPanelRef}
              key={activeCategory.id}
              tabIndex={-1}
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-midnight-navy border border-starlight-gold/55 p-6 sm:p-8 lg:p-10 shadow-[0_32px_80px_-20px_rgba(3,10,26,0.95)] focus:outline-none"
            >
              {/* Top-right Close icon button */}
              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleCloseModal}
                aria-label={content.closeCardLabel}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 inline-flex items-center justify-center w-11 h-11 rounded-full border border-starlight-gold/40 bg-deep-blue/85 text-warm-cream hover:bg-starlight-gold hover:text-midnight-navy hover:border-starlight-gold transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-starlight-gold"
              >
                <X className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
              </button>

              {/* Modal Header */}
              <div className="pr-14 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs text-starlight-gold">
                  <span className="font-serif italic text-sm font-semibold tabular-nums">
                    {activeCategory.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="uppercase tracking-[0.14em] font-semibold">
                    {activeCategory.title}
                  </span>
                </div>

                <h3
                  id="beyond-basics-modal-title"
                  className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-warm-cream leading-[1.08]"
                >
                  {activeCategory.listHeading}
                </h3>
              </div>

              <div className="my-6 sm:my-7">
                <CelestialMotif
                  variant="star-divider"
                  className="w-28 h-4 text-starlight-gold/85"
                />
              </div>

              {/* Unified Editorial Personal Collection Presentation */}
              {(activeCategory.id === 'movies' || activeCategory.id === 'anime') && (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                  {(activeCategory.id === 'movies'
                    ? content.categories.movies.items
                    : content.categories.anime.items
                  ).map((item) => {
                    const isMovie = activeCategory.id === 'movies';
                    const ItemIcon = isMovie ? Film : Sparkles;
                    const posterSrc = isMovie
                      ? MOVIE_POSTERS[item.number]
                      : ANIME_POSTERS[item.number];

                    return (
                      <div
                        key={item.number}
                        className="group rounded-2xl border border-starlight-gold/30 hover:border-starlight-gold/75 bg-deep-blue/45 p-2.5 sm:p-3 flex flex-col gap-3 transition-all duration-300 hover:-translate-y-1 shadow-[0_14px_34px_-16px_rgba(3,10,26,0.85)]"
                      >
                        <div className="relative aspect-[2/3] w-full rounded-xl overflow-hidden border border-starlight-gold/25 bg-midnight-navy">
                          <MediaArtwork
                            src={posterSrc}
                            alt={item.title}
                            fallbackIcon={<ItemIcon className="w-7 h-7 stroke-[1.5]" />}
                            className="transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>

                        <div className="px-1 pb-1 flex items-baseline gap-2">
                          <span className="font-serif italic text-xs font-semibold tabular-nums text-starlight-gold shrink-0">
                            {item.number}
                          </span>
                          <p className="font-serif text-base sm:text-lg font-medium text-warm-cream leading-snug group-hover:text-starlight-gold transition-colors duration-200">
                            {item.title}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {activeCategory.id === 'music' && (
                <MusicPlaylistPlayer
                  tracks={content.categories.music.items}
                  copy={content.musicPlayer}
                />
              )}

              {activeCategory.id === 'hobbies' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {content.categories.hobbies.items.map((hobby) => {
                    const HobbyIcon = HOBBY_ICONS[hobby.id];
                    return (
                      <div
                        key={hobby.id}
                        className="group rounded-2xl border border-starlight-gold/30 hover:border-starlight-gold/75 bg-deep-blue/45 overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 shadow-[0_14px_34px_-16px_rgba(3,10,26,0.85)]"
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden border-b border-starlight-gold/25 bg-midnight-navy">
                          <MediaArtwork
                            src={HOBBY_PHOTOS[hobby.id]}
                            alt={hobby.title}
                            fallbackIcon={<HobbyIcon className="w-8 h-8 stroke-[1.5]" />}
                            className="transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>

                        <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-3">
                          <div className="flex items-center justify-between gap-3">
                            <span className="inline-flex items-center gap-2 text-starlight-gold">
                              <HobbyIcon className="w-4 h-4 stroke-[1.65]" aria-hidden="true" />
                              <span className="font-serif italic text-sm font-semibold tabular-nums">
                                {hobby.number}
                              </span>
                            </span>
                          </div>

                          <div className="space-y-1.5">
                            <h4 className="font-serif text-xl font-medium text-warm-cream leading-snug group-hover:text-starlight-gold transition-colors duration-200">
                              {hobby.title}
                            </h4>
                            <p className="text-sm leading-[1.65] text-moonlight-mist">
                              {hobby.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Bottom Close Button */}
              <div className="mt-8 pt-4 border-t border-starlight-gold/20 flex justify-end">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-deep-blue hover:bg-starlight-gold text-warm-cream hover:text-midnight-navy border border-starlight-gold/45 hover:border-starlight-gold text-sm font-medium transition-colors duration-150 cursor-pointer min-h-[44px]"
                >
                  <span>{content.closeCardLabel}</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
