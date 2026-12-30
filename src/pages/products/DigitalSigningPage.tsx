import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ProductRelated, type RelatedLinkItem } from '../../components/ProductRelated';

interface SigningRow {
  label: string;
  value: string;
  tone: 'green' | 'mono' | 'plain';
}

interface StepItem {
  num: string;
  title: string;
  description: string;
}

export function DigitalSigningPage() {
  const { t } = useTranslation('products');
  const rows = t('digitalSigning.rows', { returnObjects: true }) as SigningRow[];
  const steps = t('digitalSigning.steps', { returnObjects: true }) as StepItem[];
  const related = t('digitalSigning.related', { returnObjects: true }) as RelatedLinkItem[];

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
              <span>{t('digitalSigning.crumb')}</span>
            </nav>
            <span className="product-eyebrow">{t('digitalSigning.eyebrow')}</span>
            <h1>{t('digitalSigning.title')}</h1>
            <p className="product-lead">{t('digitalSigning.lead')}</p>
            <div className="product-cta">
              <Link className="btn gold" to="/download/">
                {t('common.downloadCta')}
              </Link>
              <Link className="btn" to="/download/#tutorial">
                {t('common.tutorialCta')}
              </Link>
              <Link className="btn" to="/products/profile-context/">
                {t('digitalSigning.secondaryCta')}
              </Link>
            </div>
          </div>

          <div className="prod-window dark" aria-label={t('digitalSigning.previewAria')}>
            <div className="prod-winbar">
              <span className="prod-dots">
                <i />
                <i />
                <i />
                <span>{t('digitalSigning.winTitle')}</span>
              </span>
              <span className="prod-pill ok">{t('digitalSigning.winBadge')}</span>
            </div>
            <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div
                style={{
                  padding: 14,
                  borderRadius: 12,
                  background: '#1d2029',
                  border: '1px solid #27272a',
                }}
              >
                <div
                  style={{
                    fontSize: 11,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--gold)',
                    fontWeight: 700,
                    marginBottom: 6,
                  }}
                >
                  {t('digitalSigning.sigLabel')}
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#fafafa' }}>
                  {t('digitalSigning.sigName')}
                </div>
                <div style={{ fontSize: 12, color: '#a1a1aa', marginTop: 3 }}>
                  {t('digitalSigning.sigSub')}
                </div>
              </div>
              <div
                className="prod-rows"
                style={{ border: '1px solid #27272a', borderRadius: 10, overflow: 'hidden' }}
              >
                {rows.map((row) => (
                  <div key={row.label} className="prod-row">
                    <span style={{ color: '#a1a1aa' }}>{row.label}</span>
                    {row.tone === 'green' ? (
                      <strong style={{ color: '#34d399' }}>{row.value}</strong>
                    ) : row.tone === 'mono' ? (
                      <strong className="prod-mono">{row.value}</strong>
                    ) : (
                      <strong>{row.value}</strong>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="product-section">
        <div className="wrap">
          <div className="sectiontitle">
            <span className="over">{t('digitalSigning.over')}</span>
            <h2>{t('digitalSigning.heading')}</h2>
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
