import { Link } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';
import { ArrowRightIcon, CheckIcon, UsersIcon, WrenchIcon } from '../components/Icons';

interface RelatedItem {
  label: string;
  to: string;
}

const SUMMARY_INDICES = [0, 1, 2] as const;

export function AboutTeamPage() {
  const { t } = useTranslation('about');
  const related = t('team.related', { returnObjects: true }) as RelatedItem[];

  return (
    <>
      <section className="product-hero">
        <div className="wrap product-hero-inner">
          <div>
            <nav className="breadcrumb" aria-label={t('common.breadcrumbAria', { ns: 'translation' })}>
              <Link to="/">{t('breadcrumb.home')}</Link>
              <span>/</span>
              <Link to="/about/">{t('breadcrumb.about')}</Link>
              <span>/</span>
              <span>{t('team.crumb')}</span>
            </nav>
            <span className="product-eyebrow">{t('team.eyebrow')}</span>
            <h1>{t('team.title')}</h1>
            <p className="product-lead">
              <Trans
                t={t}
                i18nKey="team.lead"
                components={{
                  rebootLink: (
                    <a href="https://news.ucsc.edu/2025/11/ai-solutions-wildfire-mitigation-reboot-the-earth-hackathon/" />
                  ),
                }}
              />
            </p>
            <div className="product-cta">
              <Link className="btn gold" to="/about/contribute/">
                {t('team.ctaContribute')}
              </Link>
              <Link className="btn" to="/about/news/">
                {t('team.ctaNews')}
              </Link>
            </div>
          </div>
          <aside className="product-summary-card" aria-label={t('team.summaryAria')}>
            <h2>{t('team.summaryHeading')}</h2>
            <ul className="product-summary-list">
              {SUMMARY_INDICES.map((i) => (
                <li key={i}>
                  <CheckIcon />
                  <span>
                    <Trans
                      t={t}
                      i18nKey={`team.summaryItems.${i}`}
                      components={{ strong: <strong /> }}
                    />
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="product-section">
        <div className="wrap">
          <div className="people">
            <div>
              <img
                src="/assets/team/marc.jpg"
                loading="lazy"
                decoding="async"
                alt={t('team.marc.alt')}
              />
              <strong>{t('team.marc.name')}</strong>
              <span>{t('team.marc.role')}</span>
              <a href="https://www.linkedin.com/in/marc-verg%C3%A9s/">{t('team.marc.link')}</a>
            </div>
            <div>
              <img
                src="/assets/team/vincent.png"
                loading="lazy"
                decoding="async"
                alt={t('team.vincent.alt')}
              />
              <strong>{t('team.vincent.name')}</strong>
              <span>{t('team.vincent.role')}</span>
              <a href="https://www.linkedin.com/in/vincent-harkins-060a4426b/">
                {t('team.vincent.link')}
              </a>
            </div>
            <div>
              <i>
                <WrenchIcon />
              </i>
              <strong>{t('team.maintainers.name')}</strong>
              <span>{t('team.maintainers.role')}</span>
            </div>
            <div>
              <i>
                <UsersIcon />
              </i>
              <strong>{t('team.contributors.name')}</strong>
              <span>{t('team.contributors.role')}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="product-section alt">
        <div className="wrap">
          <div className="sectiontitle">
            <span className="over">{t('team.relatedOver')}</span>
            <h2>{t('team.relatedHeading')}</h2>
          </div>
          <div className="related-grid">
            {related.map((item) => (
              <Link key={item.to} className="related-link" to={item.to}>
                <span>{item.label}</span>
                <ArrowRightIcon />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
