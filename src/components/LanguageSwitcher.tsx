import { useEffect, useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDownIcon, GlobeIcon } from './Icons';
import { SUPPORTED_LANGUAGES, type SupportedLanguage } from '../i18n';

interface LanguageSwitcherProps {
  variant: 'desktop' | 'mobile';
}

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
    void i18n.changeLanguage(event.target.value);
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
        <option value="en">{compact ? 'EN' : t('lang.en')}</option>
        <option value="es">{compact ? 'ES' : t('lang.es')}</option>
        <option value="ca">{compact ? 'CA' : t('lang.ca')}</option>
      </select>
      <ChevronDownIcon className="lang-chevron" />
    </div>
  );
}
