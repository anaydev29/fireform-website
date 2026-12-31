import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ProductRelated, type RelatedLinkItem } from '../../components/ProductRelated';

interface KpiItem {
  label: string;
  value: string;
}

interface SubRow {
  name: string;
  template: string;
  pill: string;
  ok: boolean;
}

interface InfoCard {
  over: string;
  title: string;
  description: string;
}

const BARS = [
  { height: '35%', accent: false },
  { height: '52%', accent: false },
  { height: '44%', accent: false },
  { height: '70%', accent: false },
  { height: '92%', accent: true },
  { height: '64%', accent: false },
  { height: '78%', accent: false },
  { height: '86%', accent: true },
] as const;

export function SubmissionsAnalyticsPage() {
  const { t } = useTranslation('products');
  const kpis = t('submissionsAnalytics.kpis', { returnObjects: true }) as KpiItem[];
  const rows = t('submissionsAnalytics.rows', { returnObjects: true }) as SubRow[];
  const cards = t('submissionsAnalytics.cards', { returnObjects: true }) as InfoCard[];
  const related = t('submissionsAnalytics.related', { returnObjects: true }) as RelatedLinkItem[];

  return (
    <>
      <section className="product-hero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label={t('common.breadcrumbAria', { ns: 'translation' })}>
            <Link to="/">{t('common.home')}</Link>
            <span>/</span>
            <Link to="/products/">{t('common.products')}</Link>
            <span>/</span>
            <span>{t('submissionsAnalytics.crumb')}</span>
          </nav>
          <div className="prod-split-2" style={{ marginTop: 14 }}>
            <div>
              <span className="product-eyebrow">{t('submissionsAnalytics.eyebrow')}</span>
              <h1>{t('submissionsAnalytics.title')}</h1>
              <p className="product-lead">{t('submissionsAnalytics.lead')}</p>
              <div className="product-cta">
                <Link className="btn gold" to="/download/">
                  {t('common.downloadCta')}
                </Link>
                <Link className="btn" to="/download/#tutorial">
                  {t('common.tutorialCta')}
                </Link>
                <Link className="btn" to="/products/periodic-reports/">
                  {t('submissionsAnalytics.secondaryCta')}
                </Link>
              </div>
            </div>

            <div className="prod-window" aria-label={t('submissionsAnalytics.previewAria')}>
              <div className="prod-winbar">
                <span className="prod-dots">
                  <i />
                  <i />
                  <i />
                  <span>{t('submissionsAnalytics.winTitle')}</span>
                </span>
                <span className="prod-pill ok">{t('submissionsAnalytics.winBadge')}</span>
              </div>
              <div className="prod-kpi-strip">
                {kpis.map((kpi) => (
                  <div key={kpi.label} className="prod-kpi">
                    <span>{kpi.label}</span>
                    <strong>{kpi.value}</strong>
                  </div>
                ))}
              </div>
              <div className="prod-bars" aria-hidden="true">
                {BARS.map((bar, idx) => (
                  <i
                    key={idx}
                    className={bar.accent ? 'accent' : undefined}
                    style={{ height: bar.height }}
                  />
                ))}
              </div>
              <div className="prod-rows">
                {rows.map((row) => (
                  <div key={row.name} className="prod-row">
                    <span>
                      <strong>{row.name}</strong>
                      {row.template}
                    </span>
                    <span className={row.ok ? 'prod-pill ok' : 'prod-pill'}>{row.pill}</span>
                  </div>
                ))}
              </div>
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
