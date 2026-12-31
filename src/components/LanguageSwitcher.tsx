import { useEffect, useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDownIcon, GlobeIcon } from './Icons';
import { SUPPORTED_LANGUAGES, switchLanguage, type SupportedLanguage } from '../i18n';

interface LanguageSwitcherProps {
  variant: 'desktop' | 'mobile';
}

const COMPACT_LABELS: Record<SupportedLanguage, string> = {
  en: 'EN',
  es: 'ES',
  ca: 'CA',
  zh: 'ZH',
  pt: 'PT',
  hi: 'HI',
  fr: 'FR',
};

function useCompactDesktop(): boolean {
  const [compact, setCompact] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(max-width: 1120px)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(max-width: 1120px)');
    const onChange = (e: MediaQueryListEvent) => setCompact(e.matches);
    setCompact(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  return compact;
}

export function LanguageSwitcher({ variant }: LanguageSwitcherProps) {
  const { t, i18n } = useTranslation();
  const selectId = useId();
  const isCompactDesktop = useCompactDesktop();
  const compact = variant === 'desktop' && isCompactDesktop;

  const currentLang: SupportedLanguage = SUPPORTED_LANGUAGES.includes(
    i18n.resolvedLanguage as SupportedLanguage,
  )
    ? (i18n.resolvedLanguage as SupportedLanguage)
    : 'en';

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    void switchLanguage(event.target.value);
  };

  return (
    <div
      className={
        variant === 'mobile'
          ? 'lang-switcher lang-switcher-mobile mobile-only'
          : 'lang-switcher lang-switcher-desktop'
      }
    >
      <label className="sr-only" htmlFor={selectId}>
        {t('lang.label')}
      </label>
      <GlobeIcon className="lang-icon" />
      <select
        id={selectId}
        className="lang-select"
        value={currentLang}
        onChange={handleChange}
      >
        {SUPPORTED_LANGUAGES.map((code) => (
          <option key={code} value={code}>
            {compact ? COMPACT_LABELS[code] : t(`lang.${code}`)}
          </option>
        ))}
      </select>
      <ChevronDownIcon className="lang-chevron" />
    </div>
  );
}
