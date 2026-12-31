import { Link } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';

const S3_INDICES = [0, 1, 2, 3] as const;
const S4_INDICES = [0, 1, 2, 3, 4] as const;

export function TermsPage() {
  const { t } = useTranslation('terms');

  return (
    <>
      <section className="doc-page-header">
        <div className="wrap container-narrow">
          <div className="hero-award-badge">
            <span className="badge-stars">{t('header.badgeStars')}</span>
            <span className="badge-text">{t('header.badgeText')}</span>
          </div>
          <h1 className="doc-page-title">{t('header.title')}</h1>
          <p className="doc-page-subtitle">{t('header.subtitle')}</p>
          <div className="updated">{t('header.updated')}</div>
        </div>
      </section>

      <div className="doc-content-body">
        <div className="wrap container-narrow">
          <div className="doc-card">
            <h2>{t('s1.heading')}</h2>
            <p>{t('s1.p1')}</p>
          </div>

          <div className="doc-card">
            <h2>{t('s2.heading')}</h2>
            <p>
              <Trans
                t={t}
                i18nKey="s2.p1"
                components={{
                  strong: <strong />,
                  licenseLink: (
                    <a
                      href="https://github.com/fireform-core/fireform-backend/blob/development/LICENSE"
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  ),
                }}
              />
            </p>
            <p>{t('s2.p2')}</p>
          </div>

          <div className="doc-card">
            <h2>{t('s3.heading')}</h2>
            <p>{t('s3.p1')}</p>
            <ul className="doc-list">
              {S3_INDICES.map((i) => (
                <li key={i}>{t(`s3.items.${i}`)}</li>
              ))}
            </ul>
          </div>

          <div className="doc-card">
            <h2>{t('s4.heading')}</h2>
            <p>{t('s4.p1')}</p>
            <ul className="doc-list">
              {S4_INDICES.map((i) => (
                <li key={i}>{t(`s4.items.${i}`)}</li>
              ))}
            </ul>
          </div>

          <div className="doc-card">
            <h2>{t('s5.heading')}</h2>
            <p>
              <Trans t={t} i18nKey="s5.p1" components={{ strong: <strong /> }} />
            </p>
            <p>{t('s5.p2')}</p>
          </div>

          <div className="doc-card">
            <h2>{t('s6.heading')}</h2>
            <p>
              <Trans
                t={t}
                i18nKey="s6.p1"
                components={{ privacyLink: <Link to="/privacy/" /> }}
              />
            </p>
            <p>{t('s6.p2')}</p>
          </div>

          <div className="doc-card">
            <h2>{t('s7.heading')}</h2>
            <p>
              <Trans
                t={t}
                i18nKey="s7.p1"
                components={{
                  repoLink: (
                    <a
                      href="https://github.com/fireform-core/fireform-backend"
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  ),
                }}
              />
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
