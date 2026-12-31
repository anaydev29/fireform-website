import { useRef } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { AppleIcon, LinuxIcon, TerminalIcon, WindowsIcon } from '../components/Icons';
import { useScrollSteps } from '../hooks/useScrollSteps';

const PLATFORMS = [
  {
    key: 'macos',
    featured: true,
    iconClass: 'macos',
    Icon: AppleIcon,
    href: 'https://github.com/fireform-core/fireform-frontend/releases/download/v1.1.3/FireForm-1.1.3-arm64.dmg',
  },
  {
    key: 'windows',
    featured: false,
    iconClass: 'windows',
    Icon: WindowsIcon,
    href: 'https://github.com/fireform-core/fireform-frontend/releases/download/v1.1.3/FireForm-Setup-1.1.3.exe',
  },
  {
    key: 'linux',
    featured: false,
    iconClass: 'linux',
    Icon: LinuxIcon,
    href: 'https://github.com/fireform-core/fireform-frontend/releases/download/v1.1.3/FireForm-1.1.3.AppImage',
  },
] as const;

const STEP_INDICES = [0, 1, 2, 3, 4, 5] as const;
const REQUIREMENT_INDICES = [0, 1, 2, 3] as const;

export function DownloadPage() {
  const { t } = useTranslation('download');
  const railRef = useRef<HTMLDivElement>(null);
  useScrollSteps(railRef);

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
          <div style={{ marginTop: 20, display: 'flex', justifyContent: 'center' }}>
            <a href="#tutorial" className="btn gold">
              {t('header.tutorialCta')}
            </a>
          </div>
        </div>
      </section>

      <section className="download-page-section">
        <div className="wrap">
          <div className="download-cards-grid">
            {PLATFORMS.map(({ key, featured, iconClass, Icon, href }) => (
              <div
                key={key}
                className={
                  featured
                    ? 'download-platform-card download-card-featured'
                    : 'download-platform-card'
                }
              >
                <div className={`platform-icon-circle ${iconClass}`}>
                  <Icon />
                </div>
                <h2 className="platform-name">{t(`platforms.${key}.name`)}</h2>
                <div className="platform-specs">{t(`platforms.${key}.specs`)}</div>
                <ul className="download-feature-list">
                  <li>
                    <Trans
                      t={t}
                      i18nKey={`platforms.${key}.feat1`}
                      components={{ code: <code /> }}
                    />
                  </li>
                  <li>{t(`platforms.${key}.feat2`)}</li>
                  <li>{t(`platforms.${key}.feat3`)}</li>
                </ul>
                <a href={href} className="btn primary">
                  {t(`platforms.${key}.cta`)}
                </a>
                <div className="download-subnote">{t(`platforms.${key}.subnote`)}</div>
              </div>
            ))}
          </div>

          <div className="release-notes-banner">
            <strong>{t('releaseNotes.version')}</strong>
            {' \u00a0·\u00a0 '}
            <a
              href="https://github.com/fireform-core/fireform-frontend/releases/tag/v1.1.3"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('releaseNotes.link')}
            </a>
          </div>
          <div style={{ marginTop: 18, display: 'flex', justifyContent: 'center' }}>
            <a href="#tutorial" className="btn gold">
              {t('header.tutorialCta')}
            </a>
          </div>
        </div>
      </section>

      <section className="download-details-section">
        <div className="wrap">
          <div className="setup-flow" id="tutorial">
            <div className="setup-flow-head">
              <span className="over">{t('tutorial.over')}</span>
              <h2>{t('tutorial.heading')}</h2>
              <p>{t('tutorial.description')}</p>
            </div>

            <div className="setup-rail" data-scroll-steps ref={railRef}>
              {STEP_INDICES.map((i) => (
                <div key={i} className={i === 0 ? 'setup-row is-visible' : 'setup-row'}>
                  <div className="setup-num" aria-hidden="true">
                    {t(`tutorial.steps.${i}.num`)}
                  </div>
                  <div className="setup-copy">
                    <h3>
                      <Trans
                        t={t}
                        i18nKey={`tutorial.steps.${i}.title`}
                        components={{ code: <code /> }}
                      />
                    </h3>
                    <p>
                      <Trans
                        t={t}
                        i18nKey={`tutorial.steps.${i}.description`}
                        components={{ code: <code />, strong: <strong /> }}
                      />
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="setup-os-strip">
              <div className="setup-os-item">
                <div className="setup-os-head">
                  <AppleIcon />
                  <strong>{t('tutorial.notes.macosTitle')}</strong>
                </div>
                <Trans
                  t={t}
                  i18nKey="tutorial.notes.macosBody"
                  components={{ code: <code />, strong: <strong /> }}
                />
              </div>
              <div className="setup-os-item">
                <div className="setup-os-head">
                  <WindowsIcon />
                  <strong>{t('tutorial.notes.windowsTitle')}</strong>
                </div>
                <Trans
                  t={t}
                  i18nKey="tutorial.notes.windowsBody"
                  components={{ code: <code />, strong: <strong /> }}
                />
              </div>
              <div className="setup-os-item">
                <div className="setup-os-head">
                  <TerminalIcon />
                  <strong>{t('tutorial.notes.linuxTitle')}</strong>
                </div>
                {t('tutorial.notes.linuxBody')}
                <code>{t('tutorial.notes.linuxCmd')}</code>
              </div>
            </div>
            <p className="setup-os-help">
              {t('tutorial.helpBefore')}
              <a href="https://discord.gg/GjTvNXTrzP" target="_blank" rel="noopener noreferrer">
                {t('tutorial.helpDiscord')}
              </a>
              {t('tutorial.helpMiddle')}
              <a
                href="https://github.com/fireform-core/fireform-frontend/issues"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('tutorial.helpGithub')}
              </a>
              {t('tutorial.helpAfter')}
            </p>
          </div>
        </div>

        <div className="wrap container-narrow">
          <div className="section-head">
            <span className="section-pill">{t('requirements.pill')}</span>
            <h2 className="section-title">{t('requirements.title')}</h2>
            <p className="section-subtitle">{t('requirements.subtitle')}</p>
          </div>

          <div className="specs-grid">
            {REQUIREMENT_INDICES.map((i) => (
              <div key={i} className="spec-card">
                <div className="spec-title">{t(`requirements.items.${i}.title`)}</div>
                <div className="spec-val">{t(`requirements.items.${i}.value`)}</div>
                <div className="spec-desc">
                  <Trans
                    t={t}
                    i18nKey={`requirements.items.${i}.description`}
                    components={{ code: <code /> }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
