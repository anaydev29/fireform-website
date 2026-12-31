import { useTranslation } from 'react-i18next';

const S1_INDICES = [0, 1, 2] as const;
const S3_INDICES = [0, 1, 2] as const;

export function PrivacyPage() {
  const { t } = useTranslation('privacy');

  return (
    <>
      <section className="doc-page-header">
        <div className="wrap container-narrow">
          <div className="hero-award-badge doc-page-badge">
            <span className="badge-stars">{t('header.badgeStars')}</span>
            <span className="badge-text">{t('header.badgeText')}</span>
          </div>
          <h1 className="doc-page-title">{t('header.title')}</h1>
          <p className="doc-page-subtitle">{t('header.subtitle')}</p>
        </div>
      </section>

      <div className="doc-content-body">
        <div className="wrap container-narrow">
          <div className="doc-card">
            <h2>{t('s1.heading')}</h2>
            <p>{t('s1.p1')}</p>
            <p>{t('s1.p2')}</p>
            <p>{t('s1.p3')}</p>
            <ul className="doc-list">
              {S1_INDICES.map((i) => (
                <li key={i}>
                  <strong>{t(`s1.items.${i}.label`)}</strong> {t(`s1.items.${i}.text`)}
                </li>
              ))}
            </ul>
          </div>

          <div className="doc-card">
            <h2>{t('s2.heading')}</h2>
            <p>{t('s2.p1')}</p>
            <p>{t('s2.p2')}</p>
          </div>

          <div className="doc-card">
            <h2>{t('s3.heading')}</h2>
            <p>{t('s3.p1')}</p>
            <ul className="doc-list">
              {S3_INDICES.map((i) => (
                <li key={i}>
                  <strong>{t(`s3.items.${i}.label`)}</strong> {t(`s3.items.${i}.text`)}
                </li>
              ))}
            </ul>
          </div>

          <div className="doc-card">
            <h2>{t('s4.heading')}</h2>
            <p>
              {t('s4.before')}
              <a
                href="https://github.com/fireform-core/fireform-backend"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('s4.githubLink')}
              </a>
              {t('s4.middle')}
              <a href="https://discord.gg/GjTvNXTrzP" target="_blank" rel="noopener noreferrer">
                {t('s4.discordLink')}
              </a>
              {t('s4.after')}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
