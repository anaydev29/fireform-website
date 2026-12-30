import type { ComponentType, SVGProps } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ActivityIcon,
  ArchiveIcon,
  ArrowRightIcon,
  ChartLineIcon,
  CpuIcon,
  DownloadIcon,
  FileChartColumnIcon,
  GlobeIcon,
  LayersIcon,
  MicStandIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UserIcon,
} from '../../components/Icons';

interface HubCard {
  key: string;
  to: string;
  cat: string;
  title: string;
  description: string;
}

const CARD_ICONS: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  voice: MicStandIcon,
  formFilling: SparklesIcon,
  templateStudio: LayersIcon,
  llmProviders: CpuIcon,
  serviceAnalyzer: ActivityIcon,
  languages: GlobeIcon,
  digitalSigning: ShieldCheckIcon,
  profileContext: UserIcon,
  templatePacks: ArchiveIcon,
  submissions: ChartLineIcon,
  periodicReports: FileChartColumnIcon,
};

export function ProductsPage() {
  const { t } = useTranslation('products');
  const cards = t('hub.cards', { returnObjects: true }) as HubCard[];

  return (
    <>
      <section className="product-hero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label={t('common.breadcrumbAria', { ns: 'translation' })}>
            <Link to="/">{t('common.home')}</Link>
            <span>/</span>
            <span>{t('common.products')}</span>
          </nav>
          <span className="product-eyebrow">{t('hub.eyebrow')}</span>
          <h1>{t('hub.title')}</h1>
          <p className="product-lead">{t('hub.lead')}</p>
          <div className="product-cta">
            <Link className="btn gold" to="/download/">
              <DownloadIcon />
              {t('common.downloadCta')}
            </Link>
            <a className="btn" href="https://github.com/fireform-core">
              {t('hub.githubCta')}
            </a>
          </div>
        </div>
      </section>

      <section className="product-section">
        <div className="wrap">
          <div className="sectiontitle">
            <span className="over">{t('hub.over')}</span>
            <h2>{t('hub.heading')}</h2>
          </div>
          <div className="product-directory-grid">
            {cards.map((card) => {
              const Icon = CARD_ICONS[card.key];
              return (
                <Link key={card.key} className="product-dir-card" to={card.to}>
                  <div className="product-card-icon">
                    {Icon ? <Icon /> : null}
                  </div>
                  <span className="product-dir-cat">{card.cat}</span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <span className="product-dir-link">
                    {t('common.learnMore')} <ArrowRightIcon />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
