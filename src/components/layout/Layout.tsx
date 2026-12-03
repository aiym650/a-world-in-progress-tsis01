import React from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { SectionId } from '../../types/portfolio';
import { Footer } from './Footer';
import { Header } from './Header';
import { StarryBackground } from './StarryBackground';

interface LayoutProps {
  activeSection: SectionId;
  onNavigate: (sectionId: SectionId) => void;
  children: React.ReactNode;
}

export function Layout({ activeSection, onNavigate, children }: LayoutProps) {
  const { t } = useLanguage();

  return (
    <div className="relative min-h-screen flex flex-col bg-midnight-navy text-warm-cream">
      <StarryBackground />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-starlight-gold focus:text-midnight-navy focus:text-sm focus:font-semibold focus:shadow-md"
      >
        {t.meta.skipToContent}
      </a>

      <Header activeSection={activeSection} onNavigate={onNavigate} />

      <main id="main-content" tabIndex={-1} className="relative z-10 flex-1 focus:outline-none">
        {children}
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
