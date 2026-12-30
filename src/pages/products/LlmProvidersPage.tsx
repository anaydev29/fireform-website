import type { ComponentType, CSSProperties, SVGProps } from 'react';
import { Link } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';
import {
  AnthropicIcon,
  CpuIcon,
  GeminiIcon,
  OllamaIcon,
  OpenAIIcon,
  ServerIcon,
} from '../../components/Icons';
import { ProductRelated, type RelatedLinkItem } from '../../components/ProductRelated';

interface ProviderRow {
  key: string;
  name: string;
  sub: string;
  pill: string;
  pillClass: string;
}

interface ProviderCard {
  key: string;
  name: string;
  pill: string;
  pillClass: string;
  description: string;
}

const ROW_STYLES: Record<string, CSSProperties> = {
  llama: { background: '#1f2937', color: '#fbbf24' },
  ollama: { background: '#27272a', color: '#fafafa' },
  gemini: { background: '#1e293b', color: '#60a5fa' },
  openai: { background: '#064e3b', color: '#34d399' },
  anthropic: { background: '#431407', color: '#fb923c' },
  custom: { background: '#27272a', color: '#d4d4d8' },
};

const CARD_ICON_STYLES: Record<string, CSSProperties> = {
  llama: { margin: 0 },
  ollama: { margin: 0, background: '#f4f4f5', color: '#18181b' },
  gemini: { margin: 0, background: '#eff6ff', color: '#2563eb' },
  openai: { margin: 0, background: '#ecfdf5', color: '#059669' },
  anthropic: { margin: 0, background: '#fff7ed', color: '#ea580c' },
  custom: { margin: 0, background: '#f4f4f5', color: '#18181b' },
};

const PROVIDER_ICONS: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  llama: CpuIcon,
  ollama: OllamaIcon,
  gemini: GeminiIcon,
  openai: OpenAIIcon,
  anthropic: AnthropicIcon,
  custom: ServerIcon,
};

export function LlmProvidersPage() {
  const { t } = useTranslation('products');
  const rows = t('llmProviders.rows', { returnObjects: true }) as ProviderRow[];
  const cards = t('llmProviders.cards', { returnObjects: true }) as ProviderCard[];
  const related = t('llmProviders.related', { returnObjects: true }) as RelatedLinkItem[];

  return (
    <>
      <section className="product-hero">
        <div className="wrap product-hero-inner">
          <div>
            <nav className="breadcrumb" aria-label={t('common.breadcrumbAria', { ns: 'translation' })}>
              <Link to="/">{t('common.home')}</Link>
              <span>/</span>
              <Link to="/products/">{t('common.products')}</Link>
              <span>/</span>
              <span>{t('llmProviders.crumb')}</span>
            </nav>
            <span className="product-eyebrow">{t('llmProviders.eyebrow')}</span>
            <h1>{t('llmProviders.title')}</h1>
            <p className="product-lead">{t('llmProviders.lead')}</p>
            <div className="product-cta">
              <Link className="btn gold" to="/download/">
                {t('common.downloadCta')}
              </Link>
              <Link className="btn" to="/download/#tutorial">
                {t('common.tutorialCta')}
              </Link>
              <Link className="btn" to="/products/service-analyzer/">
                {t('llmProviders.secondaryCta')}
              </Link>
            </div>
          </div>

          <div className="prod-window dark" aria-label={t('llmProviders.previewAria')}>
            <div className="prod-winbar">
              <span className="prod-dots">
                <i />
                <i />
                <i />
                <span>{t('llmProviders.winTitle')}</span>
              </span>
              <span className="prod-pill ok">{t('llmProviders.winBadge')}</span>
            </div>
            <div className="prod-rows">
              {rows.map((row) => {
                const Icon = PROVIDER_ICONS[row.key];
                return (
                  <div key={row.key} className="prod-row">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: 8,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          ...ROW_STYLES[row.key],
                        }}
                      >
                        {Icon ? (
                          <Icon
                            width={18}
                            height={18}
                            {...(row.key === 'llama' ? { strokeWidth: 1.9 } : {})}
                          />
                        ) : null}
                      </span>
                      <div>
                        <strong>{row.name}</strong>
                        <div style={{ fontSize: '11.5px', color: '#a1a1aa' }}>{row.sub}</div>
                      </div>
                    </div>
                    <span className={row.pillClass}>{row.pill}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="product-section">
        <div className="wrap">
          <div className="sectiontitle">
            <span className="over">{t('llmProviders.over')}</span>
            <h2>{t('llmProviders.heading')}</h2>
          </div>
          <div className="product-directory-grid">
            {cards.map((card, idx) => {
              const Icon = PROVIDER_ICONS[card.key];
              return (
                <div key={card.key} className="product-dir-card">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                    }}
                  >
                    <span className="product-card-icon" style={CARD_ICON_STYLES[card.key]}>
                      {Icon ? <Icon /> : null}
                    </span>
                    <span className={card.pillClass}>{card.pill}</span>
                  </div>
                  <h3>{card.name}</h3>
                  <p>
                    <Trans
                      t={t}
                      i18nKey={`llmProviders.cards.${idx}.description`}
                      components={{ code: <code className="prod-mono" /> }}
                    />
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ProductRelated items={related} />
    </>
  );
}
