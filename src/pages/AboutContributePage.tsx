import { Link } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';

interface RepoItem {
  name: string;
  desc: string;
  action: string;
  href: string;
}

const STEP_INDICES = [0, 1, 2] as const;

export function AboutContributePage() {
  const { t } = useTranslation('about');
  const repos = t('contribute.repos', { returnObjects: true }) as RepoItem[];

  return (
    <>
      <section className="product-hero">
        <div className="wrap prod-split-2">
          <div>
            <nav className="breadcrumb" aria-label={t('common.breadcrumbAria', { ns: 'translation' })}>
              <Link to="/">{t('breadcrumb.home')}</Link>
              <span>/</span>
              <Link to="/about/">{t('breadcrumb.about')}</Link>
              <span>/</span>
              <span>{t('contribute.crumb')}</span>
            </nav>
            <span className="product-eyebrow">{t('contribute.eyebrow')}</span>
            <h1>{t('contribute.title')}</h1>
            <p className="product-lead">{t('contribute.lead')}</p>
            <div className="product-cta">
              <a className="btn gold" href="https://discord.gg/GjTvNXTrzP">
                {t('contribute.ctaDiscord')}
              </a>
              <a
                className="btn"
                href="https://github.com/fireform-core/fireform-backend/blob/development/CONTRIBUTING.md"
              >
                {t('contribute.ctaGuide')}
              </a>
            </div>
          </div>
          <div className="prod-window">
            <div className="prod-winbar">
              <span>{t('contribute.winTitle')}</span>
              <span className="prod-pill ok">{t('contribute.winBadge')}</span>
            </div>
            <div className="prod-rows">
              {repos.map((repo) => (
                <a key={repo.name} className="prod-row" href={repo.href}>
                  <span>
                    <strong>{repo.name}</strong>
                    {repo.desc}
                  </span>
                  <span>{repo.action}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="product-section">
        <div className="wrap">
          <div className="sectiontitle">
            <span className="over">{t('contribute.stepsOver')}</span>
            <h2>{t('contribute.stepsHeading')}</h2>
          </div>
          <div className="prod-timeline">
            {STEP_INDICES.map((i) => (
              <div key={i} className="prod-step">
                <span className="prod-step-num">{t(`contribute.steps.${i}.num`)}</span>
                <h3>{t(`contribute.steps.${i}.title`)}</h3>
                <p>
                  <Trans
                    t={t}
                    i18nKey={`contribute.steps.${i}.description`}
                    components={{ code: <code className="prod-mono" /> }}
                  />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
