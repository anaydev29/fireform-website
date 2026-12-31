import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';
import { ProductRelated, type RelatedLinkItem } from '../../components/ProductRelated';

interface WorkflowTab {
  id: string;
  label: string;
  src: string;
  alt: string;
  caption: string;
  status: string;
}

interface OutputRow {
  label: string;
  value: string;
  mono: boolean;
}

export function FormFillingPage() {
  const { t } = useTranslation('products');
  const tabs = t('formFilling.tabs', { returnObjects: true }) as WorkflowTab[];
  const outputRows = t('formFilling.outputRows', { returnObjects: true }) as OutputRow[];
  const related = t('formFilling.related', { returnObjects: true }) as RelatedLinkItem[];
  const [activeTab, setActiveTab] = useState(tabs[0]?.id ?? 'step1');

  return (
    <>
      <section className="product-hero">
        <div className="wrap" style={{ textAlign: 'center' }}>
          <nav className="breadcrumb" style={{ justifyContent: 'center' }} aria-label={t('common.breadcrumbAria', { ns: 'translation' })}>
            <Link to="/">{t('common.home')}</Link>
            <span>/</span>
            <Link to="/products/">{t('common.products')}</Link>
            <span>/</span>
            <span>{t('formFilling.crumb')}</span>
          </nav>
          <span className="product-eyebrow">{t('formFilling.eyebrow')}</span>
          <h1 style={{ maxWidth: '18ch', margin: '0 auto 14px' }}>{t('formFilling.title')}</h1>
          <p className="product-lead" style={{ margin: '0 auto 24px' }}>
            {t('formFilling.lead')}
          </p>
          <div className="product-cta" style={{ justifyContent: 'center', marginBottom: 34 }}>
            <Link className="btn gold" to="/download/">
              {t('common.downloadCta')}
            </Link>
            <Link className="btn" to="/download/#tutorial">
              {t('common.tutorialCta')}
            </Link>
            <Link className="btn" to="/products/template-studio/">
              {t('formFilling.secondaryCta')}
            </Link>
          </div>

          <div data-tab-group style={{ maxWidth: 980, margin: '0 auto', textAlign: 'left' }}>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div className="prod-tabs" role="tablist" aria-label={t('formFilling.tablistAria')}>
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className="prod-tab"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    data-tab-target={tab.id}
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
                className="prod-shot-frame"
                data-tab-panel={tab.id}
                hidden={activeTab !== tab.id}
              >
                <img src={tab.src} alt={tab.alt} />
                <div className="prod-shot-caption">
                  <span>{tab.caption}</span>
                  <strong>{tab.status}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="product-section">
        <div className="wrap">
          <div className="sectiontitle">
            <span className="over">{t('formFilling.over')}</span>
            <h2>{t('formFilling.heading')}</h2>
          </div>
          <div className="prod-split-2" style={{ marginTop: 24 }}>
            <div className="prod-window">
              <div className="prod-winbar">
                <span>{t('formFilling.inputTitle')}</span>
                <span className="prod-pill">{t('formFilling.inputBadge')}</span>
              </div>
              <div style={{ padding: 18, fontSize: 14, lineHeight: 1.7, color: 'var(--muted)' }}>
                <Trans
                  t={t}
                  i18nKey="formFilling.inputText"
                  components={{ hi: <strong style={{ color: 'var(--black)' }} /> }}
                />
              </div>
            </div>
            <div className="prod-window">
              <div className="prod-winbar">
                <span>{t('formFilling.outputTitle')}</span>
                <span className="prod-pill ok">{t('formFilling.outputBadge')}</span>
              </div>
              <div className="prod-rows">
                {outputRows.map((row) => (
                  <div key={row.label} className="prod-row">
                    <span style={{ color: 'var(--muted)' }}>{row.label}</span>
                    <strong className={row.mono ? 'prod-mono' : undefined}>{row.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProductRelated items={related} />
    </>
  );
}
