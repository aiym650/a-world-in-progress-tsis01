import { useLanguage } from '../../i18n/LanguageContext';
import { LANGUAGE_OPTIONS } from '../../i18n/translations';

interface LanguageSwitcherProps {
  compact?: boolean;
}

export function LanguageSwitcher({ compact = false }: LanguageSwitcherProps) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.meta.languageSwitcherLabel}
      className="inline-flex items-center gap-0.5 rounded-xl bg-deep-blue/85 p-1 border border-starlight-gold/35 shadow-[0_2px_10px_rgba(3,10,26,0.35)] shrink-0"
    >
      {LANGUAGE_OPTIONS.map((option) => {
        const isActive = language === option.code;
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLanguage(option.code)}
            aria-pressed={isActive}
            aria-label={option.nativeName}
            className={`whitespace-nowrap shrink-0 rounded-lg font-medium transition-all duration-150 cursor-pointer ${
              compact
                ? 'px-2 sm:px-2.5 py-1.5 text-[11px] sm:text-xs min-h-[44px] xl:min-h-[36px]'
                : 'px-3 py-1.5 text-xs min-h-[44px] xl:min-h-[36px]'
            } ${
              isActive
                ? 'bg-starlight-gold text-midnight-navy font-semibold shadow-xs'
                : 'text-warm-cream/90 hover:text-warm-cream hover:bg-midnight-navy/60'
            }`}
          >
            {option.shortLabel}
          </button>
        );
      })}
    </div>
  );
}
