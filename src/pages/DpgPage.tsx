import { Link } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';

const SDG_INDICES = [0, 1, 2] as const;
const EXTRACTION_INDICES = [0, 1, 2, 3] as const;

export function DpgPage() {
  const { t } = useTranslation('dpg');

  return (
    <>
      <section className="doc-page-header">
        <div className="wrap container-narrow">
          <div className="hero-award-badge doc-page-badge">
            <span className="badge-stars">{t('header.badgeStars')}</span>
            <span className="badge-text">{t('header.badgeText')}</span>
          </div>
          <h1 className="doc-page-title">{t('header.title')}</h1>
          <p className="doc-page-subtitle">
            {t('header.subtitleBefore')}
            <a href="https://www.digitalpublicgoods.net/r/fireform">{t('header.subtitleLink')}</a>
            {t('header.subtitleAfter')}
          </p>
        </div>
      </section>

      <div className="doc-content-body">
        <div className="wrap container-narrow">
          <div className="doc-card" id="sdgs">
            <h2>{t('sdgs.heading')}</h2>
            <div className="sdg-list">
              {SDG_INDICES.map((i) => (
                <div
                  key={i}
                  className={t(`sdgs.items.${i}.className`)}
                  id={t(`sdgs.items.${i}.id`)}
                >
                  <h3>{t(`sdgs.items.${i}.title`)}</h3>
                  <p>
                    <strong>{t(`sdgs.items.${i}.target`)}</strong>{' '}
                    {t(`sdgs.items.${i}.targetText`)}
                  </p>
                  <p>
                    <strong>{t('sdgs.contributionLabel')}</strong>{' '}
                    {t(`sdgs.items.${i}.contribution`)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="doc-card">
            <h2>{t('ownership.heading')}</h2>
            <p>{t('ownership.p1')}</p>
            <p>
              <strong>{t('ownership.p2Label')}</strong> {t('ownership.p2Text')}
            </p>
            <p>{t('ownership.p3')}</p>
            <ul className="doc-list">
              <li>
                <strong>{t('ownership.li1Label')}</strong> {t('ownership.li1Before')}
                <a
                  href="https://github.com/fireform-core/fireform-backend/blob/development/LICENSE"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('ownership.li1Link')}
                </a>
                {t('ownership.li1After')}
              </li>
              <li>
                <strong>{t('ownership.li2Label')}</strong> {t('ownership.li2Before')}
                <a
                  href="https://github.com/fireform-core/fireform-backend#readme"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('ownership.li2Link')}
                </a>
                {t('ownership.li2After')}
              </li>
              <li>
                <strong>{t('ownership.li3Label')}</strong> {t('ownership.li3Text')}
              </li>
            </ul>
          </div>

          <div className="doc-card">
            <h2>{t('independence.heading')}</h2>
            <p>{t('independence.p1')}</p>
            <div className="doc-callout">
              <ul className="doc-list">
                <li>
                  <Trans
                    t={t}
                    i18nKey="independence.items.frontend"
                    components={{ strong: <strong />, code: <code /> }}
                  />
                </li>
                <li>
                  <Trans
                    t={t}
                    i18nKey="independence.items.backend"
                    components={{ strong: <strong />, code: <code /> }}
                  />
                </li>
                <li>
                  <Trans
                    t={t}
                    i18nKey="independence.items.ai"
                    components={{ strong: <strong />, code: <code /> }}
                  />
                </li>
                <li>
                  <Trans
                    t={t}
                    i18nKey="independence.items.voice"
                    components={{ strong: <strong /> }}
                  />
                </li>
              </ul>
            </div>
            <p>
              <strong>{t('independence.sbomLabel')}</strong> {t('independence.sbomBefore')}
              <a
                href="https://github.com/fireform-core/fireform-backend/network/dependencies"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('independence.sbomLink')}
              </a>
              {t('independence.sbomAfter')}
            </p>
          </div>

          <div className="doc-card">
            <h2>{t('extraction.heading')}</h2>
            <p>{t('extraction.p1')}</p>
            <ul className="doc-list">
              {EXTRACTION_INDICES.map((i) => (
                <li key={i}>
                  <strong>{t(`extraction.items.${i}.label`)}</strong>{' '}
                  {t(`extraction.items.${i}.text`)}
                </li>
              ))}
            </ul>
          </div>

          <div className="doc-card">
            <h2>{t('privacy.heading')}</h2>
            <p>{t('privacy.p1')}</p>
            <p>{t('privacy.p2')}</p>
            <div className="doc-card-actions">
              <Link to="/privacy/" className="btn">
                {t('privacy.cta')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
