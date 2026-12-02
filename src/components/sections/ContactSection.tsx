import { ArrowUp, ArrowUpRight, Github, Mail, Send } from 'lucide-react';
import { CONTACT_LINKS } from '../../data/contactConfig';
import { useLanguage } from '../../i18n/LanguageContext';
import { ContactChannelId, SectionId } from '../../types/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

interface ContactSectionProps {
  onNavigate: (sectionId: SectionId) => void;
}

const CHANNEL_ICONS: Record<ContactChannelId, typeof Mail> = {
  email: Mail,
  github: Github,
  telegram: Send,
};

function getChannelLink(id: ContactChannelId): {
  href: string;
  detail: string | null;
  isExternal: boolean;
} {
  if (id === 'email') {
    return {
      href: `mailto:${CONTACT_LINKS.email}`,
      detail: CONTACT_LINKS.email,
      isExternal: false,
    };
  }
  if (id === 'github') {
    return {
      href: CONTACT_LINKS.githubUrl,
      detail: null,
      isExternal: true,
    };
  }
  return {
    href: CONTACT_LINKS.telegramUrl,
    detail: CONTACT_LINKS.telegramHandle,
    isExternal: true,
  };
}

export function ContactSection({ onNavigate }: ContactSectionProps) {
  const { t } = useLanguage();
  const contact = t.contactSection;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 border-t border-starlight-gold/25"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <SectionHeading
          headingId="contact-heading"
          kicker={contact.kicker}
          title={contact.heading}
          description={contact.description}
        />

        {/* Three Balanced Clickable Contact Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {contact.channels.map((channel) => {
            const IconComponent = CHANNEL_ICONS[channel.id];
            const { href, detail, isExternal } = getChannelLink(channel.id);

            return (
              <a
                key={channel.id}
                href={href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className="group rounded-2xl bg-warm-cream border border-starlight-gold/65 hover:bg-warm-cream-soft hover:border-starlight-gold p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-[0_16px_38px_-18px_rgba(3,10,26,0.8)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-starlight-gold focus-visible:ring-offset-2 focus-visible:ring-offset-midnight-navy"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <div
                      aria-hidden="true"
                      className="w-11 h-11 rounded-xl bg-deep-blue border border-starlight-gold/45 flex items-center justify-center text-starlight-gold shrink-0 group-hover:bg-midnight-navy transition-colors duration-200"
                    >
                      <IconComponent className="w-5 h-5 stroke-[1.65]" />
                    </div>

                    <ArrowUpRight
                      className="w-5 h-5 stroke-[1.75] text-deep-blue/75 group-hover:text-midnight-navy transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-serif text-2xl sm:text-[1.65rem] font-semibold text-midnight-navy leading-snug">
                      {channel.label}
                    </h3>

                    {detail && (
                      <p className="text-[15px] font-medium text-deep-blue break-all">
                        {detail}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-3.5 border-t border-deep-blue/15 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.1em] text-midnight-navy group-hover:underline underline-offset-4">
                    {channel.actionLabel}
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        {/* Bottom navigation actions */}
        <div className="mt-10 pt-2 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-starlight-gold hover:bg-starlight-gold-hover text-midnight-navy border border-warm-cream/40 text-sm font-semibold shadow-[0_10px_28px_-8px_rgba(244,198,109,0.4)] hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
          >
            <ArrowUp className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            <span>{contact.backToTopCta}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-deep-blue/80 hover:bg-deep-blue border border-starlight-gold/35 text-sm font-medium text-warm-cream transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
          >
            <span>{contact.backToIndexCta}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
