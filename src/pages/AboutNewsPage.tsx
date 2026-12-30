import { Link } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';

interface NewsCard {
  cat: string;
  title: string;
  description: string;
  link: string;
  href: string;
}

const EMBED_URLS = [
  'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7482890435582046209?collapsed=1',
  'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7480319543781859328?collapsed=1',
] as const;

export function AboutNewsPage() {
  const { t } = useTranslation('about');
  const cards = t('news.cards', { returnObjects: true }) as NewsCard[];

  return (
    <>
      <section className="product-hero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label={t('common.breadcrumbAria', { ns: 'translation' })}>
            <Link to="/">{t('breadcrumb.home')}</Link>
            <span>/</span>
            <Link to="/about/">{t('breadcrumb.about')}</Link>
            <span>/</span>
            <span>{t('news.crumb')}</span>
          </nav>
          <span className="product-eyebrow">{t('news.eyebrow')}</span>
          <h1>{t('news.title')}</h1>
          <p className="product-lead">{t('news.lead')}</p>
        </div>
      </section>

      <section className="product-section">
        <div className="wrap">
          <div className="press-quote" style={{ marginTop: 0 }}>
            <blockquote>{t('news.quote')}</blockquote>
            <div className="press-quote-meta">
              <span>
                <Trans t={t} i18nKey="news.quoteMeta" components={{ strong: <strong /> }} />
              </span>
              <span>
                <a href="https://library.ucdavis.edu/news/students-design-software-to-tackle-climate-change-at-uc-davis-library/">
                  {t('news.quoteStoryLink')}
                </a>
                {' \u00a0·\u00a0 '}
                <a href="https://www.instagram.com/reel/Dgdj6mrB-ML/">
                  {t('news.quoteReelLink')}
                </a>
              </span>
            </div>
          </div>

          <div className="product-grid">
            {cards.map((card) => (
              <a key={card.title} className="product-dir-card" href={card.href}>
                <span className="product-dir-cat">{card.cat}</span>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <span className="product-dir-link">{card.link}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="product-section alt">
        <div className="wrap">
          <div className="sectiontitle">
            <span className="over">{t('news.embedsOver')}</span>
            <h2>{t('news.embedsHeading')}</h2>
          </div>
          <div className="press-embeds" aria-label={t('news.embedsAria')}>
            {EMBED_URLS.map((src) => (
              <div key={src} className="press-embed-card">
                <iframe
                  src={src}
                  height={628}
                  width={504}
                  frameBorder={0}
                  allowFullScreen
                  title={t('news.embedTitle')}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
