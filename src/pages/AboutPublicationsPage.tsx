import { Link } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';
import { ArrowRightIcon, CheckIcon } from '../components/Icons';

interface RelatedItem {
  label: string;
  to: string;
}

const SUMMARY_INDICES = [0, 1, 2] as const;

const CITATION_CFF = `title: "FireForm"
authors:
  - "Juan Álvarez Sánchez"
  - "Manuel Carriedo Garrido"
  - "Vincent Harkins"
  - "Marc Vergés Santiago"
  - "Jan Sans Domingo"
license: MIT
zenodo: "https://zenodo.org/records/25206857"
url: "https://thefireform.org/"`;

export function AboutPublicationsPage() {
  const { t } = useTranslation('about');
  const related = t('publications.related', { returnObjects: true }) as RelatedItem[];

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
              <span>{t('publications.crumb')}</span>
            </nav>
            <span className="product-eyebrow">{t('publications.eyebrow')}</span>
            <h1>{t('publications.title')}</h1>
            <p className="product-lead">{t('publications.lead')}</p>
            <div className="product-cta">
              <a className="btn gold" href="https://zenodo.org/records/25206857">
                {t('publications.ctaZenodo')}
              </a>
              <a
                className="btn"
                href="https://github.com/fireform-core/fireform-backend/blob/development/docs/papers/Benchmarking_Local_LLM_Extraction_Pipelines_for_Automated_Emergency_Form_Filling.pdf"
              >
                {t('publications.ctaPdf')}
              </a>
            </div>
          </div>

          <aside className="product-summary-card" aria-label={t('publications.summaryAria')}>
            <h2>{t('publications.summaryHeading')}</h2>
            <ul className="product-summary-list">
              {SUMMARY_INDICES.map((i) => (
                <li key={i}>
                  <CheckIcon />
                  <span>
                    <Trans
                      t={t}
                      i18nKey={`publications.summaryItems.${i}`}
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
        <div className="wrap prod-split-2">
          <article
            className="product-card"
            style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
          >
            <span className="over">{t('publications.paperOver')}</span>
            <h2 style={{ fontSize: 22, lineHeight: 1.25, margin: 0 }}>
              {t('publications.paperTitle')}
            </h2>
            <p style={{ margin: 0 }}>
              <strong>{t('publications.paperAuthorsLabel')}</strong>
              {t('publications.paperAuthors')}
            </p>
            <p style={{ margin: 0 }}>{t('publications.paperAbstract')}</p>
            <div className="product-cta" style={{ marginTop: 6 }}>
              <a className="smallbtn primary" href="https://zenodo.org/records/25206857">
                {t('publications.paperZenodoCta')}
              </a>
              <a
                className="smallbtn"
                href="https://github.com/fireform-core/fireform-backend/blob/development/docs/papers/Benchmarking_Local_LLM_Extraction_Pipelines_for_Automated_Emergency_Form_Filling.pdf"
              >
                {t('publications.paperPdfCta')}
              </a>
            </div>
          </article>

          <div className="prod-window dark">
            <div className="prod-winbar">
              <span className="prod-dots">
                <i />
                <i />
                <i />
                <span>{t('publications.citationWinTitle')}</span>
              </span>
              <span className="prod-pill ok">{t('publications.citationBadge')}</span>
            </div>
            <pre
              className="prod-mono"
              style={{
                margin: 0,
                padding: 18,
                color: '#e4e4e7',
                overflowX: 'auto',
                lineHeight: 1.55,
              }}
            >
              {CITATION_CFF}
            </pre>
          </div>
        </div>
      </section>

      <section className="product-section alt">
        <div className="wrap">
          <div className="sectiontitle">
            <span className="over">{t('publications.relatedOver')}</span>
            <h2>{t('publications.relatedHeading')}</h2>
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
