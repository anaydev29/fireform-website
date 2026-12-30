import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ProductRelated, type RelatedLinkItem } from '../../components/ProductRelated';

interface LangTab {
  id: string;
  label: string;
  badge: string;
  heading: string;
  description: string;
  cta: string;
}

interface StepItem {
  num: string;
  title: string;
  description: string;
}

export function LanguagesPage() {
  const { t } = useTranslation('products');
  const tabs = t('languages.tabs', { returnObjects: true }) as LangTab[];
  const steps = t('languages.steps', { returnObjects: true }) as StepItem[];
  const related = t('languages.related', { returnObjects: true }) as RelatedLinkItem[];
  const [activeTab, setActiveTab] = useState(tabs[0]?.id ?? 'en');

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
              <span>{t('languages.crumb')}</span>
            </nav>
            <span className="product-eyebrow">{t('languages.eyebrow')}</span>
            <h1>{t('languages.title')}</h1>
            <p className="product-lead">{t('languages.lead')}</p>
            <div className="product-cta">
              <Link className="btn gold" to="/download/">
                {t('common.downloadCta')}
              </Link>
              <Link className="btn" to="/download/#tutorial">
                {t('common.tutorialCta')}
              </Link>
              <Link className="btn" to="/products/voice-recognition/">
                {t('languages.secondaryCta')}
              </Link>
            </div>
          </div>

          <div className="prod-window" data-tab-group aria-label={t('languages.previewAria')}>
            <div className="prod-winbar">
              <span>{t('languages.winTitle')}</span>
              <div className="prod-tabs" role="tablist" style={{ margin: 0, padding: 3 }}>
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className="prod-tab"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    data-tab-target={tab.id}
                    style={{ padding: '4px 10px', fontSize: 12 }}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
            {tabs.map((tab) => (
              <div
                key={tab.id}
                style={{ padding: 20 }}
                data-tab-panel={tab.id}
                hidden={activeTab !== tab.id}
              >
                <span className="prod-pill ok" style={{ marginBottom: 10 }}>
                  {tab.badge}
                </span>
                <h3 style={{ fontSize: 17, margin: '0 0 6px' }}>{tab.heading}</h3>
                <p style={{ fontSize: '13.5px', color: 'var(--muted)', margin: '0 0 14px' }}>
                  {tab.description}
                </p>
                <span
                  className="btn gold"
                  style={{ pointerEvents: 'none', fontSize: 13, padding: '8px 14px' }}
                >
                  {tab.cta}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="product-section">
        <div className="wrap">
          <div className="sectiontitle">
            <span className="over">{t('languages.over')}</span>
            <h2>{t('languages.heading')}</h2>
          </div>
          <div className="prod-timeline">
            {steps.map((step) => (
              <div key={step.num} className="prod-step">
                <span className="prod-step-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProductRelated items={related} />
    </>
  );
}
