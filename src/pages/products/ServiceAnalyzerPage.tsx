import { Link } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';
import { ProductRelated, type RelatedLinkItem } from '../../components/ProductRelated';

interface ServiceRow {
  name: string;
  endpoint: string;
  latency: string | null;
  pill: string;
  ok: boolean;
}

interface StepItem {
  num: string;
  title: string;
  description: string;
}

export function ServiceAnalyzerPage() {
  const { t } = useTranslation('products');
  const rows = t('serviceAnalyzer.rows', { returnObjects: true }) as ServiceRow[];
  const steps = t('serviceAnalyzer.steps', { returnObjects: true }) as StepItem[];
  const related = t('serviceAnalyzer.related', { returnObjects: true }) as RelatedLinkItem[];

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
              <span>{t('serviceAnalyzer.crumb')}</span>
            </nav>
            <span className="product-eyebrow">{t('serviceAnalyzer.eyebrow')}</span>
            <h1>{t('serviceAnalyzer.title')}</h1>
            <p className="product-lead">{t('serviceAnalyzer.lead')}</p>
            <div className="product-cta">
              <Link className="btn gold" to="/download/">
                {t('common.downloadCta')}
              </Link>
              <Link className="btn" to="/download/#tutorial">
                {t('common.tutorialCta')}
              </Link>
              <Link className="btn" to="/products/llm-providers/">
                {t('serviceAnalyzer.secondaryCta')}
              </Link>
            </div>
          </div>

          <div className="prod-window dark" aria-label={t('serviceAnalyzer.previewAria')}>
            <div className="prod-winbar">
              <span className="prod-dots">
                <i />
                <i />
                <i />
                <span>{t('serviceAnalyzer.winTitle')}</span>
              </span>
              <span className="prod-pill ok">{t('serviceAnalyzer.winBadge')}</span>
            </div>
            <div className="prod-rows">
              {rows.map((row) => (
                <div key={row.name} className="prod-row">
                  <span>
                    <strong>{row.name}</strong>{' '}
                    <span className="prod-mono" style={{ color: '#a1a1aa' }}>
                      {row.endpoint}
                    </span>
                  </span>
                  {row.latency ? (
                    <span>
                      <span className="prod-mono" style={{ color: '#a1a1aa', marginRight: 8 }}>
                        {row.latency}
                      </span>
                      <span className="prod-pill ok">{row.pill}</span>
                    </span>
                  ) : (
                    <span className="prod-pill off">{row.pill}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="product-section">
        <div className="wrap">
          <div className="sectiontitle">
            <span className="over">{t('serviceAnalyzer.over')}</span>
            <h2>{t('serviceAnalyzer.heading')}</h2>
          </div>
          <div className="prod-timeline">
            {steps.map((step, idx) => (
              <div key={step.num} className="prod-step">
                <span className="prod-step-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>
                  <Trans
                    t={t}
                    i18nKey={`serviceAnalyzer.steps.${idx}.description`}
                    components={{ code: <code className="prod-mono" /> }}
                  />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProductRelated items={related} />
    </>
  );
}
