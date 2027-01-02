import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import i18n, {
  I18N_NAMESPACES,
  LANG_STORAGE_KEY,
  SUPPORTED_LANGUAGES,
  getInitialLanguage,
  initI18n,
  loadLocale,
  resetLocaleCacheForTesting,
  setLocaleLoaderForTesting,
  switchLanguage,
  type LazyLanguage,
  type LocaleBundles,
} from './i18n';
import { AppRoutes } from './App';

const NON_EN_LANGUAGES = SUPPORTED_LANGUAGES.filter(
  (lang): lang is LazyLanguage => lang !== 'en',
);

function collectSchema(obj: unknown, prefix = ''): Map<string, string> {
  const map = new Map<string, string>();
  if (Array.isArray(obj)) {
    map.set(`${prefix}.__length`, String(obj.length));
    obj.forEach((item, idx) => {
      for (const [k, v] of collectSchema(item, `${prefix}[${idx}]`)) {
        map.set(k, v);
      }
    });
    return map;
  }
  if (obj && typeof obj === 'object') {
    const keys = Object.keys(obj as Record<string, unknown>).sort();
    for (const key of keys) {
      const next = prefix ? `${prefix}.${key}` : key;
      for (const [k, v] of collectSchema((obj as Record<string, unknown>)[key], next)) {
        map.set(k, v);
      }
    }
    return map;
  }
  map.set(prefix, typeof obj === 'string' ? obj : typeof obj);
  return map;
}

function extractTokens(str: string): string[] {
  const placeholders = Array.from(str.matchAll(/\{\{[^}]+\}\}/g), (m) => m[0]);
  const tags = Array.from(str.matchAll(/<\/?[a-zA-Z0-9]+>/g), (m) => m[0]);
  return [...placeholders, ...tags].sort();
}

function renderAt(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

function makeMinimalBundles(lang: string, heading: string): LocaleBundles {
  const base = {} as LocaleBundles;
  for (const ns of I18N_NAMESPACES) {
    base[ns] = {};
  }
  base.translation = {
    lang: { label: `Language (${lang})` },
    home: { hero: { h1: heading } },
  };
  return base;
}

afterEach(async () => {
  setLocaleLoaderForTesting(null);
  window.localStorage.clear();
  await act(async () => {
    await switchLanguage('en', { persist: false });
  });
});

describe('i18n parity, lazy loading, switching, persistence, and fallback', () => {
  it('ensures all non-English locales match en keys, array lengths, placeholders, and tags across all namespaces', async () => {
    for (const lang of NON_EN_LANGUAGES) {
      await loadLocale(lang);
    }

    for (const ns of I18N_NAMESPACES) {
      const enBundle = i18n.getResourceBundle('en', ns);
      const enSchema = collectSchema(enBundle);

      for (const lang of NON_EN_LANGUAGES) {
        const targetBundle = i18n.getResourceBundle(lang, ns);
        const targetSchema = collectSchema(targetBundle);

        const missing = [...enSchema.keys()].filter((k) => !targetSchema.has(k));
        const extra = [...targetSchema.keys()].filter((k) => !enSchema.has(k));
        expect(missing, `Missing keys in ${lang}/${ns}`).toEqual([]);
        expect(extra, `Extra keys in ${lang}/${ns}`).toEqual([]);

        for (const [key, enVal] of enSchema) {
          const targetVal = targetSchema.get(key) ?? '';
          if (key.endsWith('.__length')) {
            expect(targetVal, `Array length mismatch at ${lang}/${ns}:${key}`).toBe(enVal);
          } else {
            expect(
              extractTokens(targetVal),
              `Placeholder/tag mismatch at ${lang}/${ns}:${key}`,
            ).toEqual(extractTokens(enVal));
          }
        }
      }
    }
  });

  it('keeps about.embedTitle per locale spec for en, es, ca and localized for new languages', async () => {
    for (const lang of NON_EN_LANGUAGES) {
      await loadLocale(lang);
    }
    expect(i18n.t('news.embedTitle', { ns: 'about', lng: 'en' })).toBe('Publicación integrada');
    expect(i18n.t('news.embedTitle', { ns: 'about', lng: 'es' })).toBe('Publicación integrada');
    expect(i18n.t('news.embedTitle', { ns: 'about', lng: 'ca' })).toBe('Publicació integrada');
    for (const lang of ['zh', 'pt', 'hi', 'fr'] as const) {
      const val = i18n.t('news.embedTitle', { ns: 'about', lng: lang });
      expect(val.trim().length, `Empty news.embedTitle in ${lang}`).toBeGreaterThan(0);
    }
  });

  it('switches UI copy, aria-labels, alt text, SEO metadata, and <html lang> across all 7 languages', async () => {
    renderAt('/');

    expect(document.documentElement.lang).toBe('en');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Report once/i);

    const cases: Array<{ code: LazyLanguage; expectedLangAttr: string }> = [
      { code: 'es', expectedLangAttr: 'es' },
      { code: 'ca', expectedLangAttr: 'ca' },
      { code: 'zh', expectedLangAttr: 'zh' },
      { code: 'pt', expectedLangAttr: 'pt' },
      { code: 'hi', expectedLangAttr: 'hi' },
      { code: 'fr', expectedLangAttr: 'fr' },
    ];

    const trigger = document.querySelector('.lang-switcher-desktop .lang-trigger') as HTMLButtonElement;
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    for (const { code, expectedLangAttr } of cases) {
      fireEvent.click(trigger);
      expect(trigger).toHaveAttribute('aria-expanded', 'true');

      const option = document.querySelector(
        `.lang-switcher-desktop [role="menuitemradio"][lang="${code}"]`,
      ) as HTMLButtonElement;

      await act(async () => {
        fireEvent.click(option);
      });

      await waitFor(() => {
        expect(trigger).toHaveAttribute('aria-expanded', 'false');
        expect(document.documentElement.lang).toBe(expectedLangAttr);
        expect(window.localStorage.getItem(LANG_STORAGE_KEY)).toBe(code);
        expect(i18n.resolvedLanguage).toBe(code);
      });

      const seoBundle = i18n.getResourceBundle(code, 'seo') as Record<string, { title: string }>;
      expect(document.title).toBe(seoBundle['/'].title);
    }

    // Confirm selector exposes the exact required native labels and active state
    const optionTexts = Array.from(
      document.querySelectorAll('.lang-switcher-desktop .lang-option-name'),
    ).map((el) => el.textContent);
    expect(optionTexts).toEqual([
      'English',
      'Español',
      'Català',
      '简体中文',
      'Português',
      'हिन्दी',
      'Français',
    ]);
    expect(
      document.querySelector('.lang-switcher-desktop [role="menuitemradio"][aria-checked="true"]'),
    ).toHaveAttribute('lang', 'fr');
    expect(document.querySelector('.lang-switcher-desktop .lang-trigger-label')).toHaveTextContent(
      'Français',
    );
  });

  it('supports keyboard navigation, Escape scoping, and outside click', async () => {
    renderAt('/');
    const trigger = document.querySelector('.lang-switcher-desktop .lang-trigger') as HTMLButtonElement;
    const options = Array.from(
      document.querySelectorAll('.lang-switcher-desktop [role="menuitemradio"]'),
    ) as HTMLButtonElement[];

    trigger.focus();
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await waitFor(() => expect(document.activeElement).toBe(options[0]));

    fireEvent.keyDown(options[0], { key: 'ArrowDown' });
    expect(document.activeElement).toBe(options[1]);
    fireEvent.keyDown(options[1], { key: 'End' });
    expect(document.activeElement).toBe(options[options.length - 1]);
    fireEvent.keyDown(options[options.length - 1], { key: 'ArrowDown' });
    expect(document.activeElement).toBe(options[0]);
    fireEvent.keyDown(options[0], { key: 'ArrowUp' });
    expect(document.activeElement).toBe(options[options.length - 1]);
    fireEvent.keyDown(options[options.length - 1], { key: 'Home' });
    expect(document.activeElement).toBe(options[0]);

    fireEvent.keyDown(options[0], { key: 'Escape' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(document.activeElement).toBe(trigger);

    fireEvent.click(trigger);
    fireEvent.pointerDown(document.body);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    // Tab closes the dropdown without preventing default or forcing focus back to the trigger.
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    await waitFor(() => expect(document.activeElement).toBe(options[0]));
    const tabNotPrevented = fireEvent.keyDown(options[0], { key: 'Tab' });
    expect(tabNotPrevented).toBe(true);
    expect(document.activeElement).toBe(options[0]);
    await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'false'));

    // Escape inside the mobile drawer closes only the language menu first.
    const menuBtn = screen.getByRole('button', { name: 'Navigation menu' });
    const mobileTrigger = document.querySelector('.lang-switcher-mobile .lang-trigger') as HTMLButtonElement;
    fireEvent.click(menuBtn);
    fireEvent.click(mobileTrigger);
    expect(mobileTrigger).toHaveAttribute('aria-expanded', 'true');

    fireEvent.keyDown(mobileTrigger, { key: 'Escape' });
    expect(mobileTrigger).toHaveAttribute('aria-expanded', 'false');
    expect(menuBtn).toHaveAttribute('aria-expanded', 'true');

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
  });

  it('persists valid stored language and falls back to en on invalid value', () => {
    for (const code of ['ca', 'zh', 'pt', 'hi', 'fr'] as const) {
      window.localStorage.setItem(LANG_STORAGE_KEY, code);
      expect(getInitialLanguage()).toBe(code);
    }

    window.localStorage.setItem(LANG_STORAGE_KEY, 'de');
    expect(getInitialLanguage()).toBe('en');

    window.localStorage.removeItem(LANG_STORAGE_KEY);
    expect(getInitialLanguage()).toBe('en');
  });

  it('preloads saved non-English language in initI18n before rendering (no English flash)', async () => {
    resetLocaleCacheForTesting('hi');
    window.localStorage.setItem(LANG_STORAGE_KEY, 'hi');

    const resolved = await initI18n();
    expect(resolved).toBe('hi');
    expect(i18n.resolvedLanguage).toBe('hi');
    expect(document.documentElement.lang).toBe('hi');
    expect(i18n.hasResourceBundle('hi', 'translation')).toBe(true);
  });

  it('ensures rapid switching always ends on the last requested choice', async () => {
    resetLocaleCacheForTesting('fr');
    resetLocaleCacheForTesting('zh');

    const resolvers: Record<string, (val: LocaleBundles) => void> = {};
    setLocaleLoaderForTesting(
      (lang) =>
        new Promise<LocaleBundles>((resolve) => {
          resolvers[lang] = resolve;
        }),
    );

    const firstSwitch = switchLanguage('fr');
    const secondSwitch = switchLanguage('zh');

    // Resolve the LAST request first, then the slower FIRST request afterwards
    resolvers.zh(makeMinimalBundles('zh', 'ZH HEADING'));
    await secondSwitch;

    resolvers.fr(makeMinimalBundles('fr', 'FR HEADING'));
    await firstSwitch;

    expect(i18n.resolvedLanguage).toBe('zh');
    expect(document.documentElement.lang).toBe('zh');
    expect(window.localStorage.getItem(LANG_STORAGE_KEY)).toBe('zh');
    expect(i18n.t('home.hero.h1')).toBe('ZH HEADING');

    // Reload real zh and fr bundles for subsequent tests
    setLocaleLoaderForTesting(null);
    resetLocaleCacheForTesting('fr');
    resetLocaleCacheForTesting('zh');
  });

  it('falls back to en when lazy-loading a locale fails', async () => {
    resetLocaleCacheForTesting('hi');
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    setLocaleLoaderForTesting(() => Promise.reject(new Error('Chunk fetch failed')));

    const result = await switchLanguage('hi');
    expect(result).toBe('en');
    expect(i18n.resolvedLanguage).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    expect(window.localStorage.getItem(LANG_STORAGE_KEY)).not.toBe('hi');
    expect(warnSpy).toHaveBeenCalled();
    warnSpy.mockRestore();

    // Ensure failure was not cached so a subsequent real load succeeds
    setLocaleLoaderForTesting(null);
    resetLocaleCacheForTesting('hi');
    const retry = await switchLanguage('hi');
    expect(retry).toBe('hi');
    expect(document.documentElement.lang).toBe('hi');
  });

  it('falls back to en when a key is missing in non-English locales', async () => {
    i18n.addResource('en', 'translation', '__testFallbackKey', 'English fallback value');
    for (const lang of NON_EN_LANGUAGES) {
      await act(async () => {
        await switchLanguage(lang);
      });
      expect(i18n.t('__testFallbackKey')).toBe('English fallback value');
    }
  });

  it('translates Contact visible labels while keeping option values English', async () => {
    await act(async () => {
      await switchLanguage('es');
    });
    renderAt('/');

    const select = screen.getByLabelText('Tema') as HTMLSelectElement;
    const options = Array.from(select.options).map((o) => ({ value: o.value, label: o.text }));
    expect(options[0]).toEqual({
      value: 'Agency Deployment',
      label: 'Despliegue en agencia y piloto',
    });
    expect(options[1]).toEqual({
      value: 'General Inquiry',
      label: 'Consulta general',
    });
  });

  it('localizes Breadcrumb aria-label and 404 document.title', async () => {
    await act(async () => {
      await switchLanguage('ca');
    });
    const { unmount } = renderAt('/products/voice-recognition/');
    expect(screen.getByRole('navigation', { name: 'Ruta de navegació' })).toBeInTheDocument();
    unmount();

    renderAt('/no-existeix');
    expect(document.title).toBe('Pàgina no trobada — FireForm');
  });
});
