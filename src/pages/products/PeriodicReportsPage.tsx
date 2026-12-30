import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';
import { ProductRelated, type RelatedLinkItem } from '../../components/ProductRelated';

interface InfoCard {
  over: string;
  title: string;
  description: string;
}

const SAMPLE_JSON = `{
  "period": "2026-Q4",
  "total_submissions": 42,
  "total_forms": 68,
  "signed_ratio": 0.94,
  "templates": { "ICS_201": 24, "NFIRS_1": 19 }
}`;

export function PeriodicReportsPage() {
  const { t } = useTranslation('products');
  const cards = t('periodicReports.cards', { returnObjects: true }) as InfoCard[];
  const related = t('periodicReports.related', { returnObjects: true }) as RelatedLinkItem[];
  const [activeTab, setActiveTab] = useState<'pdf' | 'json'>('pdf');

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
              <span>{t('periodicReports.crumb')}</span>
            </nav>
            <span className="product-eyebrow">{t('periodicReports.eyebrow')}</span>
            <h1>{t('periodicReports.title')}</h1>
            <p className="product-lead">{t('periodicReports.lead')}</p>
            <div className="product-cta">
              <Link className="btn gold" to="/download/">
                {t('common.downloadCta')}
              </Link>
              <Link className="btn" to="/download/#tutorial">
                {t('common.tutorialCta')}
              </Link>
              <Link className="btn" to="/products/submissions-analytics/">
                {t('periodicReports.secondaryCta')}
              </Link>
            </div>
          </div>

          <div
            className="prod-window"
            data-tab-group
            aria-label={t('periodicReports.previewAria')}
          >
            <div className="prod-winbar">
              <span>{t('periodicReports.winTitle')}</span>
              <div className="prod-tabs" role="tablist" style={{ margin: 0, padding: 3 }}>
                <button
                  type="button"
                  className="prod-tab"
                  role="tab"
                  aria-selected={activeTab === 'pdf'}
                  data-tab-target="pdf"
                  style={{ padding: '4px 10px', fontSize: 12 }}
                  onClick={() => setActiveTab('pdf')}
                >
                  {t('periodicReports.tabPdf')}
                </button>
                <button
                  type="button"
                  className="prod-tab"
                  role="tab"
                  aria-selected={activeTab === 'json'}
                  data-tab-target="json"
                  style={{ padding: '4px 10px', fontSize: 12 }}
                  onClick={() => setActiveTab('json')}
                >
                  {t('periodicReports.tabJson')}
                </button>
              </div>
            </div>
            <div style={{ padding: 18 }} data-tab-panel="pdf" hidden={activeTab !== 'pdf'}>
              <div
                style={{
                  border: '1px solid var(--line)',
                  borderRadius: 10,
                  padding: 16,
                  background: 'var(--pale)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 10,
                  }}
                >
                  <strong style={{ fontSize: 14 }}>{t('periodicReports.pdfTitle')}</strong>
                  <span className="prod-pill ok">{t('periodicReports.pdfBadge')}</span>
                </div>
                <div style={{ fontSize: '12.5px', color: 'var(--muted)', lineHeight: 1.6 }}>
                  <Trans
                    t={t}
                    i18nKey="periodicReports.pdfLine1"
                    components={{ strong: <strong style={{ color: 'var(--black)' }} /> }}
                  />
                  <br />
                  {t('periodicReports.pdfLine2')}
                  <br />
                  <Trans
                    t={t}
                    i18nKey="periodicReports.pdfLine3"
                    components={{ strong: <strong style={{ color: 'var(--black)' }} /> }}
                  />
                </div>
              </div>
            </div>
            <div style={{ padding: 18 }} data-tab-panel="json" hidden={activeTab !== 'json'}>
              <pre
                className="prod-mono"
                style={{
                  margin: 0,
                  padding: 14,
                  borderRadius: 10,
                  background: '#14161d',
                  color: '#e4e4e7',
                  overflowX: 'auto',
                  lineHeight: 1.5,
                }}
              >
                {SAMPLE_JSON}
              </pre>
            </div>
          </div>
        </div>
      </section>

      <section className="product-section">
        <div className="wrap prod-split-2">
          {cards.map((card) => (
            <div key={card.title} className="product-card">
              <span className="over">{card.over}</span>
              <h3 style={{ fontSize: 20, margin: '8px 0 10px' }}>{card.title}</h3>
              <p>{card.description}</p>
            </div>
          ))}
        </div>
      </section>

      <ProductRelated items={related} />
    </>
  );
}
