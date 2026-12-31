import { Link } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';
import { ProductRelated, type RelatedLinkItem } from '../../components/ProductRelated';

interface ProfileRow {
  label: string;
  value: string;
  mono: boolean;
}

interface InfoCard {
  over: string;
  title: string;
  description: string;
}

export function ProfileContextPage() {
  const { t } = useTranslation('products');
  const rows = t('profileContext.rows', { returnObjects: true }) as ProfileRow[];
  const cards = t('profileContext.cards', { returnObjects: true }) as InfoCard[];
  const related = t('profileContext.related', { returnObjects: true }) as RelatedLinkItem[];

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
              <span>{t('profileContext.crumb')}</span>
            </nav>
            <span className="product-eyebrow">{t('profileContext.eyebrow')}</span>
            <h1>{t('profileContext.title')}</h1>
            <p className="product-lead">{t('profileContext.lead')}</p>
            <div className="product-cta">
              <Link className="btn gold" to="/download/">
                {t('common.downloadCta')}
              </Link>
              <Link className="btn" to="/download/#tutorial">
                {t('common.tutorialCta')}
              </Link>
              <Link className="btn" to="/products/digital-signing/">
                {t('profileContext.secondaryCta')}
              </Link>
            </div>
          </div>

          <div className="prod-window" aria-label={t('profileContext.previewAria')}>
            <div className="prod-winbar">
              <span className="prod-dots">
                <i />
                <i />
                <i />
                <span>{t('profileContext.winTitle')}</span>
              </span>
              <span className="prod-pill ok">{t('profileContext.winBadge')}</span>
            </div>
            <div className="prod-rows">
              {rows.map((row) => (
                <div key={row.label} className="prod-row">
                  <span style={{ color: 'var(--muted)' }}>{row.label}</span>
                  <strong className={row.mono ? 'prod-mono' : undefined}>{row.value}</strong>
                </div>
              ))}
            </div>
            <div
              style={{
                padding: '14px 16px',
                background: 'var(--pale)',
                borderTop: '1px solid var(--line)',
                fontSize: '12.5px',
                color: 'var(--muted)',
              }}
            >
              <Trans
                t={t}
                i18nKey="profileContext.footer"
                components={{ strong: <strong style={{ color: 'var(--black)' }} /> }}
              />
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
