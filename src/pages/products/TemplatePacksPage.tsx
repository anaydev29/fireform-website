import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ProductRelated, type RelatedLinkItem } from '../../components/ProductRelated';

interface PackRow {
  file: string;
  meta: string;
  highlight: boolean;
}

interface StepItem {
  num: string;
  title: string;
  description: string;
}

export function TemplatePacksPage() {
  const { t } = useTranslation('products');
  const rows = t('templatePacks.rows', { returnObjects: true }) as PackRow[];
  const steps = t('templatePacks.steps', { returnObjects: true }) as StepItem[];
  const related = t('templatePacks.related', { returnObjects: true }) as RelatedLinkItem[];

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
              <span>{t('templatePacks.crumb')}</span>
            </nav>
            <span className="product-eyebrow">{t('templatePacks.eyebrow')}</span>
            <h1>{t('templatePacks.title')}</h1>
            <p className="product-lead">{t('templatePacks.lead')}</p>
            <div className="product-cta">
              <Link className="btn gold" to="/download/">
                {t('common.downloadCta')}
              </Link>
              <Link className="btn" to="/download/#tutorial">
                {t('common.tutorialCta')}
              </Link>
              <Link className="btn" to="/products/template-studio/">
                {t('templatePacks.secondaryCta')}
              </Link>
            </div>
          </div>

          <div className="prod-window dark" aria-label={t('templatePacks.previewAria')}>
            <div className="prod-winbar">
              <span className="prod-dots">
                <i />
                <i />
                <i />
                <span>{t('templatePacks.winTitle')}</span>
              </span>
              <span className="prod-pill ok">{t('templatePacks.winBadge')}</span>
            </div>
            <div className="prod-rows prod-mono">
              {rows.map((row) => (
                <div key={row.file} className="prod-row">
                  <span>{row.file}</span>
                  <span style={{ color: row.highlight ? 'var(--gold)' : '#a1a1aa' }}>
                    {row.meta}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="product-section">
        <div className="wrap">
          <div className="sectiontitle">
            <span className="over">{t('templatePacks.over')}</span>
            <h2>{t('templatePacks.heading')}</h2>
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
