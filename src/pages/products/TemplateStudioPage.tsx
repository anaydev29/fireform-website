import { Link } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';
import { ProductRelated, type RelatedLinkItem } from '../../components/ProductRelated';

interface FieldBox {
  tag: string;
  label: string;
}

interface InspectorRow {
  label: string;
  value: string;
  kind: 'mono' | 'pill' | 'plain' | 'muted';
}

interface SideCard {
  title: string;
  description: string;
}

export function TemplateStudioPage() {
  const { t } = useTranslation('products');
  const fields = t('templateStudio.fields', { returnObjects: true }) as FieldBox[];
  const inspectorRows = t('templateStudio.inspectorRows', {
    returnObjects: true,
  }) as InspectorRow[];
  const badges = t('templateStudio.badges', { returnObjects: true }) as string[];
  const sideCards = t('templateStudio.sideCards', { returnObjects: true }) as SideCard[];
  const related = t('templateStudio.related', { returnObjects: true }) as RelatedLinkItem[];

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
              <span>{t('templateStudio.crumb')}</span>
            </nav>
            <span className="product-eyebrow">{t('templateStudio.eyebrow')}</span>
            <h1>{t('templateStudio.title')}</h1>
            <p className="product-lead">{t('templateStudio.lead')}</p>
            <div className="product-cta">
              <Link className="btn gold" to="/download/">
                {t('common.downloadCta')}
              </Link>
              <Link className="btn" to="/download/#tutorial">
                {t('common.tutorialCta')}
              </Link>
              <Link className="btn" to="/products/template-packs/">
                {t('templateStudio.secondaryCta')}
              </Link>
            </div>
          </div>

          <div className="prod-window" aria-label={t('templateStudio.previewAria')}>
            <div className="prod-winbar">
              <span className="prod-dots">
                <i />
                <i />
                <i />
                <span>{t('templateStudio.winTitle')}</span>
              </span>
              <span className="prod-pill">{t('templateStudio.winBadge')}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 0 }}>
              <div
                style={{
                  padding: 16,
                  borderRight: '1px solid var(--line)',
                  background: '#fafafa',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                {fields.map((field) => (
                  <div key={field.tag} className="prod-field-box">
                    <span className="prod-field-tag">{field.tag}</span>
                    <div style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--black)' }}>
                      {field.label}
                    </div>
                  </div>
                ))}
              </div>
              <div className="prod-rows">
                <div className="prod-row">
                  <strong>{t('templateStudio.inspectorTitle')}</strong>
                  <span className="prod-mono" style={{ color: 'var(--muted)' }}>
                    {t('templateStudio.inspectorFormat')}
                  </span>
                </div>
                {inspectorRows.map((row) => (
                  <div key={row.label} className="prod-row">
                    <span>{row.label}</span>
                    {row.kind === 'mono' ? (
                      <span className="prod-mono">{row.value}</span>
                    ) : row.kind === 'pill' ? (
                      <span className="prod-pill">{row.value}</span>
                    ) : row.kind === 'muted' ? (
                      <span style={{ color: 'var(--muted)', fontSize: 12 }}>{row.value}</span>
                    ) : (
                      <span>{row.value}</span>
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
            <span className="over">{t('templateStudio.over')}</span>
            <h2>{t('templateStudio.heading')}</h2>
          </div>
          <div className="prod-bento">
            <div
              className="product-card"
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
            >
              <div>
                <span className="over">{t('templateStudio.bentoOver')}</span>
                <h3 style={{ fontSize: 21, margin: '8px 0 10px' }}>
                  {t('templateStudio.bentoTitle')}
                </h3>
                <p>{t('templateStudio.bentoDescription')}</p>
              </div>
              <div className="prod-badges">
                {badges.map((badge) => (
                  <span key={badge} className="prod-badge">
                    {badge}
                  </span>
                ))}
              </div>
            </div>
            <div className="prod-bento-stack">
              {sideCards.map((card, idx) => (
                <div key={card.title} className="product-card">
                  <h3>{card.title}</h3>
                  <p>
                    <Trans
                      t={t}
                      i18nKey={`templateStudio.sideCards.${idx}.description`}
                      components={{ code: <code className="prod-mono" /> }}
                    />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProductRelated items={related} />
    </>
  );
}
