export type Language = 'kk' | 'ru' | 'en';

export type SectionId =
  | 'home'
  | 'about'
  | 'education'
  | 'little-world'
  | 'achievements'
  | 'goals'
  | 'contact';

export interface SectionContent {
  id: SectionId;
  number: string;
  title: string;
  shortTitle: string;
}

export interface AboutPillar {
  number: string;
  heading: string;
  body: string;
}

export interface AboutSectionContent {
  kicker: string;
  heading: string;
  subtitle: string;
  paragraphs: string[];
  portraitLabel: string;
  subsectionHeading: string;
  pillars: AboutPillar[];
  nextChapterCta: string;
  backToIndexCta: string;
}

export interface EducationStage {
  number: string;
  stageLabel: string;
  statusText: string;
  institution: string;
  subtitle: string;
  highlights: Array<{
    label: string;
    value: string;
  }>;
  reflection: string;
}

export interface EducationSectionContent {
  courses: {
    heading: string;
    items: { title: string; description: string }[];
  };
  kicker: string;
  heading: string;
  description: string;
  school: EducationStage;
  altynBelgiLabel: string;
  altynBelgiDescription: string;
  university: EducationStage;
  nextChapterCta: string;
  backToIndexCta: string;
}

export type BeyondBasicsCategoryId = 'movies' | 'anime' | 'music' | 'hobbies';

export interface BeyondBasicsTitleItem {
  number: string;
  title: string;
}

export interface BeyondBasicsTrackItem {
  number: string;
  title: string;
  artist: string;
}

export type BeyondBasicsHobbyId = 'cooking' | 'drawing' | 'music-listening' | 'parks';

export interface BeyondBasicsHobbyItem {
  id: BeyondBasicsHobbyId;
  number: string;
  title: string;
  description: string;
}

export interface BeyondBasicsCategoryMeta {
  id: BeyondBasicsCategoryId;
  number: string;
  title: string;
  listHeading: string;
}

export interface BeyondBasicsMusicPlayerCopy {
  previewBadge: string;
  playTrackLabel: string;
  pauseTrackLabel: string;
  loadingLabel: string;
  playbackErrorLabel: string;
  previewUnavailableLabel: string;
  listenOnOfficialLabel: string;
  seekLabel: string;
}

export interface BeyondTheBasicsContent {
  kicker: string;
  heading: string;
  description: string;
  favouritesHeading: string;
  closeCardLabel: string;
  musicPlayer: BeyondBasicsMusicPlayerCopy;
  categories: {
    movies: BeyondBasicsCategoryMeta & { items: BeyondBasicsTitleItem[] };
    anime: BeyondBasicsCategoryMeta & { items: BeyondBasicsTitleItem[] };
    music: BeyondBasicsCategoryMeta & { items: BeyondBasicsTrackItem[] };
    hobbies: BeyondBasicsCategoryMeta & { items: BeyondBasicsHobbyItem[] };
  };
  nextChapterCta: string;
  backToIndexCta: string;
}

export interface AchievementSubEntry {
  heading: string;
  tag?: string;
  description: string;
}

export interface AchievementsSectionContent {
  teamProjects: {
    title: string;
    description: string;
    role: string;
    tech: string;
    link?: { href: string; label: string };
  }[];
  teamProjectLabel: string;
  project: {
    categoryLabel: string;
    title: string;
    description: string;
    tech: string;
    linkLabel: string;
  };
  kicker: string;
  heading: string;
  description: string;
  academic: {
    number: string;
    categoryLabel: string;
    title: string;
    description: string;
    institutionTag: string;
  };
  community: {
    number: string;
    title: string;
    intro: string;
    items: AchievementSubEntry[];
  };
  volunteering: {
    number: string;
    title: string;
    intro: string;
    items: AchievementSubEntry[];
  };
  sports: {
    number: string;
    title: string;
    intro: string;
    items: AchievementSubEntry[];
  };
  nextChapterCta: string;
  backToIndexCta: string;
}

export type FutureGoalId = 'professional' | 'learning' | 'personal' | 'world';

export interface FutureGoalItem {
  id: FutureGoalId;
  number: string;
  themeLabel: string;
  title: string;
  description: string;
}

export interface FutureGoalsSectionContent {
  kicker: string;
  heading: string;
  description: string;
  journalMarginHeading: string;
  journalMarginBody: string;
  journalMarginSignOff: string;
  items: FutureGoalItem[];
  nextChapterCta: string;
  backToIndexCta: string;
}

export type ContactChannelId = 'email' | 'github' | 'telegram';

export interface ContactChannelMeta {
  id: ContactChannelId;
  label: string;
  actionLabel: string;
}

export interface ContactSectionContent {
  kicker: string;
  heading: string;
  description: string;
  channels: ContactChannelMeta[];
  backToTopCta: string;
  backToIndexCta: string;
}

export interface TranslationDictionary {
  meta: {
    siteTitle: string;
    siteDescription: string;
    htmlLang: string;
    skipToContent: string;
    languageSwitcherLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    primaryNavLabel: string;
    footerNavLabel: string;
    backToTop: string;
  };
  header: {
    brand: string;
    menuHeading: string;
  };
  hero: {
    kicker: string;
    title: string;
    leadText: string;
    secondaryCta: string;
    stripItems: Array<{
      index: string;
      label: string;
      value: string;
    }>;
  };
  philosophy: {
    heading: string;
    body: string;
  };
  aboutSection: AboutSectionContent;
  educationSection: EducationSectionContent;
  beyondTheBasics: BeyondTheBasicsContent;
  achievementsSection: AchievementsSectionContent;
  futureGoalsSection: FutureGoalsSectionContent;
  contactSection: ContactSectionContent;
  footer: {
    privacyHeading: string;
    privacyText: string;
    brandNote: string;
    sectionsHeading: string;
    languagesHeading: string;
    copyright: string;
  };
  sections: Record<SectionId, SectionContent>;
}
