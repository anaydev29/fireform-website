import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import i18n, { LANG_STORAGE_KEY, getInitialLanguage } from './i18n';
import { AppRoutes } from './App';

const NAMESPACES = [
  'translation',
  'download',
  'dpg',
  'privacy',
  'terms',
  'about',
  'products',
  'seo',
] as const;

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

afterEach(async () => {
  window.localStorage.clear();
  await act(async () => {
    await i18n.changeLanguage('en');
  });
});

describe('i18n parity, switching, persistence, and fallback', () => {
  it('ensures es and ca match en keys, array lengths, placeholders, and tags across all namespaces', () => {
    for (const ns of NAMESPACES) {
      const enBundle = i18n.getResourceBundle('en', ns);
      const enSchema = collectSchema(enBundle);

      for (const lang of ['es', 'ca'] as const) {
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

  it('keeps about.embedTitle per locale spec', () => {
    expect(i18n.t('news.embedTitle', { ns: 'about', lng: 'en' })).toBe('Publicación integrada');
    expect(i18n.t('news.embedTitle', { ns: 'about', lng: 'es' })).toBe('Publicación integrada');
    expect(i18n.t('news.embedTitle', { ns: 'about', lng: 'ca' })).toBe('Publicació integrada');
  });

  it('switches UI copy, aria-labels, alt text, SEO metadata, and <html lang> across en -> es -> ca', async () => {
    renderAt('/');

    const select = screen.getAllByLabelText('Language')[0] as HTMLSelectElement;
    expect(document.documentElement.lang).toBe('en');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Report once/i);

    await act(async () => {
      fireEvent.change(select, { target: { value: 'es' } });
    });
    expect(document.documentElement.lang).toBe('es');
    expect(window.localStorage.getItem(LANG_STORAGE_KEY)).toBe('es');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Informa una vez/i);
    expect(document.title).toContain('Informa una vez, archiva en todas partes');
    expect(document.head.querySelector('meta[name="description"]')?.getAttribute('content')).toContain(
      'herramienta de IA gratuita',
    );
    expect(screen.getByAltText('Naciones Unidas')).toHaveClass('partner-logo-lg');

    await act(async () => {
      fireEvent.change(screen.getAllByLabelText('Idioma')[0], { target: { value: 'ca' } });
    });
    expect(document.documentElement.lang).toBe('ca');
    expect(window.localStorage.getItem(LANG_STORAGE_KEY)).toBe('ca');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Informa un cop/i);
    expect(document.title).toContain('Informa un cop, arxiva arreu');
    expect(screen.getByAltText('Nacions Unides')).toHaveClass('partner-logo-lg');
  });

  it('persists valid stored language and falls back to en on invalid value', () => {
    window.localStorage.setItem(LANG_STORAGE_KEY, 'ca');
    expect(getInitialLanguage()).toBe('ca');

    window.localStorage.setItem(LANG_STORAGE_KEY, 'fr');
    expect(getInitialLanguage()).toBe('en');

    window.localStorage.removeItem(LANG_STORAGE_KEY);
    expect(getInitialLanguage()).toBe('en');
  });

  it('falls back to en when a key is missing in es or ca', async () => {
    i18n.addResource('en', 'translation', '__testFallbackKey', 'English fallback value');
    await act(async () => {
      await i18n.changeLanguage('es');
    });
    expect(i18n.t('__testFallbackKey')).toBe('English fallback value');
    await act(async () => {
      await i18n.changeLanguage('ca');
    });
    expect(i18n.t('__testFallbackKey')).toBe('English fallback value');
  });

  it('translates Contact visible labels while keeping option values English', async () => {
    await act(async () => {
      await i18n.changeLanguage('es');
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
      await i18n.changeLanguage('ca');
    });
    const { unmount } = renderAt('/products/voice-recognition/');
    expect(screen.getByRole('navigation', { name: 'Ruta de navegació' })).toBeInTheDocument();
    unmount();

    renderAt('/no-existeix');
    expect(document.title).toBe('Pàgina no trobada — FireForm');
  });
});
