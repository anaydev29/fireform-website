import { useEffect, useId, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckIcon, ChevronDownIcon, GlobeIcon } from './Icons';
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
    return window.matchMedia('(max-width: 1200px)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(max-width: 1200px)');
    const onChange = (e: MediaQueryListEvent) => setCompact(e.matches);
    setCompact(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  return compact;
}

export function LanguageSwitcher({ variant }: LanguageSwitcherProps) {
  const { t, i18n } = useTranslation();
  const menuId = useId();
  const headingId = useId();
  const isCompactDesktop = useCompactDesktop();
  const compact = variant === 'desktop' && isCompactDesktop;

  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const focusIndexRef = useRef<number | null>(null);

  const currentLang: SupportedLanguage = SUPPORTED_LANGUAGES.includes(
    i18n.resolvedLanguage as SupportedLanguage,
  )
    ? (i18n.resolvedLanguage as SupportedLanguage)
    : 'en';
  const currentIndex = SUPPORTED_LANGUAGES.indexOf(currentLang);
  const currentName = t(`lang.${currentLang}`);
  const currentCode = COMPACT_LABELS[currentLang];

  const closeMenu = (restoreFocus = false) => {
    setOpen(false);
    focusIndexRef.current = null;
    if (restoreFocus) triggerRef.current?.focus();
  };

  const focusOption = (index: number) => {
    const options = containerRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]');
    if (!options?.length) return;
    options[((index % options.length) + options.length) % options.length]?.focus({
      preventScroll: true,
    });
  };

  useEffect(() => {
    if (!open || focusIndexRef.current === null) return;
    const nextIndex = focusIndexRef.current;
    focusIndexRef.current = null;
    const rafId = window.requestAnimationFrame(() => focusOption(nextIndex));
    return () => window.cancelAnimationFrame(rafId);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const container = containerRef.current;

    const onOutside = (event: Event) => {
      if (!(event.target instanceof Node) || !container?.contains(event.target)) {
        closeMenu();
      }
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      // Stop bubbling so Navbar's document Escape handler keeps the mobile drawer open.
      event.stopPropagation();
      closeMenu(true);
    };
    const onResize = () => {
      if ((window.innerWidth <= 760) === (variant === 'desktop')) closeMenu();
    };

    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    container?.addEventListener('keydown', onEscape);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
      container?.removeEventListener('keydown', onEscape);
      window.removeEventListener('resize', onResize);
    };
  }, [open, variant]);

  const handleSelect = (code: SupportedLanguage) => {
    closeMenu(true);
    if (code !== currentLang) void switchLanguage(code);
  };

  const handleTriggerClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (open) {
      closeMenu();
      return;
    }
    focusIndexRef.current = event.detail === 0 ? currentIndex : null;
    setOpen(true);
  };

  const handleTriggerKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    const lastIndex = SUPPORTED_LANGUAGES.length - 1;
    if (open) {
      focusOption(event.key === 'ArrowDown' ? currentIndex : lastIndex);
    } else {
      focusIndexRef.current = event.key === 'ArrowDown' ? 0 : lastIndex;
      setOpen(true);
    }
  };

  const handleMenuKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Tab') {
      // Let the browser perform natural Tab / Shift+Tab movement before marking the menu inert.
      window.setTimeout(() => closeMenu(), 0);
      return;
    }
    const options = Array.from(
      containerRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]') ?? [],
    );
    const activeIndex = options.findIndex((el) => el === document.activeElement);
    const keyTargets: Record<string, number> = {
      ArrowDown: activeIndex < 0 ? 0 : activeIndex + 1,
      ArrowUp: activeIndex < 0 ? options.length - 1 : activeIndex - 1,
      Home: 0,
      End: options.length - 1,
    };
    if (event.key in keyTargets) {
      event.preventDefault();
      focusOption(keyTargets[event.key]);
    }
  };

  const label = compact ? `${currentName} (${currentCode})` : currentName;

  return (
    <div
      ref={containerRef}
      className={
        variant === 'mobile'
          ? 'lang-switcher lang-switcher-mobile mobile-only'
          : 'lang-switcher lang-switcher-desktop'
      }
    >
      <button
        ref={triggerRef}
        type="button"
        className="lang-trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${t('lang.label')}: ${label}`}
        onClick={handleTriggerClick}
        onKeyDown={handleTriggerKeyDown}
      >
        <span className="lang-trigger-icon" aria-hidden="true">
          <GlobeIcon />
        </span>
        <span className="lang-trigger-label" lang={currentLang}>
          {compact ? currentCode : currentName}
        </span>
        <ChevronDownIcon className="lang-chevron" />
      </button>

      <div
        className="lang-dropdown-shell"
        data-open={open ? 'true' : 'false'}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="lang-dropdown-inner">
          <div className="lang-menu">
            <p id={headingId} className="lang-menu-header">
              {t('lang.label')}
            </p>
            <div
              id={menuId}
              className="lang-menu-list"
              role="menu"
              aria-labelledby={headingId}
              onKeyDown={handleMenuKeyDown}
            >
              {SUPPORTED_LANGUAGES.map((code) => {
                const isSelected = code === currentLang;
                return (
                  <button
                    key={code}
                    type="button"
                    role="menuitemradio"
                    aria-checked={isSelected}
                    tabIndex={-1}
                    className={isSelected ? 'lang-option is-active' : 'lang-option'}
                    lang={code}
                    onClick={() => handleSelect(code)}
                  >
                    <span className="lang-option-code" aria-hidden="true">
                      {COMPACT_LABELS[code]}
                    </span>
                    <span className="lang-option-name">{t(`lang.${code}`)}</span>
                    <span className="lang-option-check" aria-hidden="true">
                      {isSelected && <CheckIcon aria-hidden="true" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
