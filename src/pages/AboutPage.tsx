import { Link } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';
import { CheckIcon } from '../components/Icons';

interface HubCard {
  cat: string;
  title: string;
  description: string;
  link: string;
  to?: string;
  href?: string;
}

const UNDERLINE_LINK = { color: '#fafafa', textDecoration: 'underline' };

export function AboutPage() {
  const { t } = useTranslation('about');
  const cards = t('hub.cards', { returnObjects: true }) as HubCard[];

  return (
    <>
      <section className="product-hero">
        <div className="wrap product-hero-inner">
          <div>
            <nav className="breadcrumb" aria-label={t('common.breadcrumbAria', { ns: 'translation' })}>
              <Link to="/">{t('breadcrumb.home')}</Link>
              <span>/</span>
              <span>{t('breadcrumb.about')}</span>
            </nav>
            <span className="product-eyebrow">{t('hub.eyebrow')}</span>
            <h1>{t('hub.title')}</h1>
            <p className="product-lead">{t('hub.lead')}</p>
            <div className="product-cta">
              <Link className="btn gold" to="/about/team/">
                {t('hub.ctaTeam')}
              </Link>
              <Link className="btn" to="/#contact">
                {t('hub.ctaContact')}
              </Link>
            </div>
          </div>

          <aside className="product-summary-card" aria-label={t('hub.summaryAria')}>
            <h2>{t('hub.summaryHeading')}</h2>
            <ul className="product-summary-list">
              <li>
                <CheckIcon />
                <span>
                  <Trans
                    t={t}
                    i18nKey="hub.summaryItems.team"
                    components={{ teamLink: <Link to="/about/team/" style={UNDERLINE_LINK} /> }}
                  />
                </span>
              </li>
              <li>
                <CheckIcon />
                <span>
                  <Trans
                    t={t}
                    i18nKey="hub.summaryItems.news"
                    components={{ newsLink: <Link to="/about/news/" style={UNDERLINE_LINK} /> }}
                  />
                </span>
              </li>
              <li>
                <CheckIcon />
                <span>
                  <Trans
                    t={t}
                    i18nKey="hub.summaryItems.contribute"
                    components={{
                      contributeLink: <Link to="/about/contribute/" style={UNDERLINE_LINK} />,
                    }}
                  />
                </span>
              </li>
              <li>
                <CheckIcon />
                <span>
                  <Trans
                    t={t}
                    i18nKey="hub.summaryItems.legal"
                    components={{
                      privacyLink: <Link to="/privacy/" style={UNDERLINE_LINK} />,
                      termsLink: <Link to="/terms/" style={UNDERLINE_LINK} />,
                      dpgLink: <Link to="/dpg/" style={UNDERLINE_LINK} />,
                    }}
                  />
                </span>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="product-section">
        <div className="wrap">
          <div className="sectiontitle">
            <span className="over">{t('hub.dirOver')}</span>
            <h2>{t('hub.dirHeading')}</h2>
          </div>
          <div className="product-directory-grid">
            {cards.map((card) => {
              const content = (
                <>
                  <span className="product-dir-cat">{card.cat}</span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <span className="product-dir-link">{card.link}</span>
                </>
              );

              if (card.to) {
                return (
                  <Link key={card.title} className="product-dir-card" to={card.to}>
                    {content}
                  </Link>
                );
              }
              return (
                <a key={card.title} className="product-dir-card" href={card.href}>
                  {content}
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
