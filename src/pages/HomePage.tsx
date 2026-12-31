import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ContactSection } from '../components/ContactSection';
import { HeroDemo } from '../components/HeroDemo';
import {
  ArrowUpRightIcon,
  BookOpenIcon,
  CalendarDaysIcon,
  CloudIcon,
  CodeXmlIcon,
  DiscordIcon,
  DownloadIcon,
  FilesIcon,
  GitHubIcon,
  HardDriveIcon,
  LaptopIcon,
  MicIcon,
  PlayCircleIcon,
  TrophyIcon,
  UsersIcon,
  WrenchIcon,
} from '../components/Icons';
import { StudioWalkthrough } from '../components/StudioWalkthrough';

export function HomePage() {
  const { t } = useTranslation();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const chetanTags = t('home.gsoc.chetan.tags', { returnObjects: true }) as string[];
  const abhishekTags = t('home.gsoc.abhishek.tags', { returnObjects: true }) as string[];

  return (
    <>
      <section className={lightboxOpen ? 'hero paused' : 'hero'}>
        <div className="wrap split">
          <div className="copy">
            <div className="award">
              <TrophyIcon />
              <span>{t('home.hero.awardText')}</span>
              <Link to="/dpg/">{t('home.hero.awardLink')}</Link>
            </div>
            <h1>
              {t('home.hero.headingLine1')}
              <br />
              <span>
                {t('home.hero.headingHighlight')}
                <svg aria-hidden="true" viewBox="0 0 500 28" preserveAspectRatio="none">
                  <path
                    d="M7 22 Q206 -2 493 12 Q281 8 74 25"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={8}
                    strokeLinecap="round"
                    pathLength={1}
                  />
                </svg>
              </span>
            </h1>
            <p>{t('home.hero.description')}</p>
            <div className="actions">
              <Link className="btn primary" to="/download/">
                <DownloadIcon />
                {t('home.hero.ctaDownload')}
              </Link>
              <a href="#how-it-works" className="btn">
                <PlayCircleIcon />
                {t('home.hero.ctaHowItWorks')}
              </a>
            </div>
            <div className="stats">
              <span>
                <MicIcon />
                {t('home.hero.stats.voice')}
              </span>
              <span>
                <LaptopIcon />
                {t('home.hero.stats.local')}
              </span>
              <span>
                <CodeXmlIcon />
                {t('home.hero.stats.openSource')}
              </span>
            </div>
          </div>

          <HeroDemo lightboxOpen={lightboxOpen} />
        </div>
      </section>

      <div className="credits">
        <div className="wrap partners">
          <div>
            <img
              className="partner-logo-lg"
              src="/assets/united-nations-logo-png_seeklogo-247981.png"
              alt={t('home.partners.un')}
            />
          </div>
          <div>
            <img src="/assets/2021-Logo-Do-3.jpg" alt={t('home.partners.ucsc')} />
          </div>
          <div>
            <img src="/assets/Logo_of_CAL_FIRE.svg.webp" alt={t('home.partners.calFire')} />
          </div>
          <a href="https://news.ucsc.edu/2025/11/ai-solutions-wildfire-mitigation-reboot-the-earth-hackathon/">
            <img src="/assets/Salesforce.com_logo.svg.webp" alt={t('home.partners.salesforce')} />
          </a>
          <div>
            <img
              className="partner-logo-lg"
              src="/assets/GSoC_logo.svg.webp"
              alt={t('home.partners.gsoc')}
            />
          </div>
          <Link to="/dpg/">
            <img
              src="/assets/Digital_Public_Goods_Alliance_logo.png"
              alt={t('home.partners.dpga')}
            />
          </Link>
        </div>
      </div>

      <StudioWalkthrough onLightboxChange={setLightboxOpen} />

      <section id="features" className="wrap">
        <h2>{t('home.features.heading')}</h2>
        <div className="features">
          <div>
            <h3>
              <FilesIcon />
              {t('home.features.items.templates.title')}
            </h3>
            {t('home.features.items.templates.description')}
          </div>
          <div>
            <h3>
              <LaptopIcon />
              {t('home.features.items.localAi.title')}
            </h3>
            {t('home.features.items.localAi.description')}
          </div>
          <div>
            <h3>
              <CloudIcon />
              {t('home.features.items.cloud.title')}
            </h3>
            {t('home.features.items.cloud.description')}
          </div>
          <div>
            <h3>
              <HardDriveIcon />
              {t('home.features.items.storage.title')}
            </h3>
            {t('home.features.items.storage.description')}
          </div>
        </div>
      </section>

      <section id="download">
        <div className="wrap band">
          <div>
            <h2>{t('home.downloadBand.heading')}</h2>
            <p>{t('home.downloadBand.description')}</p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Link className="btn gold" to="/download/">
              <DownloadIcon />
              {t('home.downloadBand.ctaPlatform')}
            </Link>
            <Link
              className="btn"
              to="/download/#tutorial"
              style={{ background: '#18181b', color: '#fafafa', borderColor: '#3f3f46' }}
            >
              {t('home.downloadBand.ctaTutorial')}
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap" id="team">
        <div className="sectiontitle">
          <span className="over">{t('home.team.over')}</span>
          <h2>{t('home.team.heading')}</h2>
          <p>
            {t('home.team.descriptionBefore')}
            <a href="https://news.ucsc.edu/2025/11/ai-solutions-wildfire-mitigation-reboot-the-earth-hackathon/">
              {t('home.team.rebootLink')}
            </a>
            {t('home.team.descriptionAfter')}
          </p>
        </div>
        <div className="people">
          <div>
            <img
              src="/assets/team/marc.jpg"
              loading="lazy"
              decoding="async"
              alt={t('home.team.marc.alt')}
            />
            <strong>{t('home.team.marc.name')}</strong>
            <span>{t('home.team.marc.role')}</span>
            <a
              href="https://www.linkedin.com/in/marc-verg%C3%A9s/"
              aria-label={t('home.team.marc.linkedinAria')}
            >
              {t('common.linkedin')}
              <ArrowUpRightIcon />
            </a>
          </div>
          <div>
            <img
              src="/assets/team/vincent.png"
              loading="lazy"
              decoding="async"
              alt={t('home.team.vincent.alt')}
            />
            <strong>{t('home.team.vincent.name')}</strong>
            <span>{t('home.team.vincent.role')}</span>
            <a
              href="https://www.linkedin.com/in/vincent-harkins-060a4426b/"
              aria-label={t('home.team.vincent.linkedinAria')}
            >
              {t('common.linkedin')}
              <ArrowUpRightIcon />
            </a>
          </div>
          <div>
            <i>
              <WrenchIcon />
            </i>
            <strong>{t('home.team.maintainers.name')}</strong>
            <span>{t('home.team.maintainers.role')}</span>
          </div>
          <div>
            <i>
              <UsersIcon />
            </i>
            <strong>{t('home.team.contributors.name')}</strong>
            <span>{t('home.team.contributors.role')}</span>
          </div>
        </div>
      </section>

      <section id="gsoc">
        <div className="wrap">
          <div className="gsoc-header">
            <div className="sectiontitle" style={{ marginBottom: 0 }}>
              <span className="over">{t('home.gsoc.over')}</span>
              <h2>{t('home.gsoc.heading')}</h2>
              <p>{t('home.gsoc.description')}</p>
            </div>
            <div className="gsoc-orgs" aria-label={t('home.gsoc.orgsAria')}>
              <img
                src="/assets/GSoC_logo.svg.webp"
                loading="lazy"
                decoding="async"
                alt={t('home.gsoc.gsocLogoAlt')}
              />
              <span className="gsoc-orgs-sep" aria-hidden="true" />
              <img
                src="/assets/united-nations-logo-png_seeklogo-247981.png"
                loading="lazy"
                decoding="async"
                alt={t('home.gsoc.unLogoAlt')}
              />
              <div className="gsoc-orgs-text">
                <strong>{t('home.gsoc.orgTitle')}</strong>
                <span>{t('home.gsoc.orgMentors')}</span>
              </div>
            </div>
          </div>

          <div className="gsoc-grid">
            <article className="gsoc-card">
              <div className="gsoc-card-head">
                <div className="gsoc-person">
                  <span className="gsoc-avatar" aria-hidden="true">
                    {t('home.gsoc.chetan.initials')}
                  </span>
                  <div>
                    <h3>{t('home.gsoc.chetan.name')}</h3>
                    <span>{t('home.gsoc.chetan.role')}</span>
                  </div>
                </div>
                <span className="prod-pill ok">{t('home.gsoc.badge')}</span>
              </div>
              <div style={{ fontSize: '14.5px', fontWeight: 650, color: 'var(--black)' }}>
                {t('home.gsoc.chetan.project')}
              </div>
              <blockquote className="gsoc-quote">{t('home.gsoc.chetan.quote')}</blockquote>
              <div className="gsoc-tags">
                {chetanTags.map((tag) => (
                  <span key={tag} className="gsoc-tag">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="gsoc-meta">
                <span>{t('home.gsoc.chetan.meta')}</span>
                <a href="https://summerofcode.withgoogle.com/archive/2026/organizations/united-nations-office-of-information-communication-technology">
                  {t('home.gsoc.chetan.link')}
                </a>
              </div>
            </article>

            <article className="gsoc-card">
              <div className="gsoc-card-head">
                <div className="gsoc-person">
                  <span className="gsoc-avatar" aria-hidden="true">
                    {t('home.gsoc.abhishek.initials')}
                  </span>
                  <div>
                    <h3>{t('home.gsoc.abhishek.name')}</h3>
                    <span>{t('home.gsoc.abhishek.role')}</span>
                  </div>
                </div>
                <span className="prod-pill ok">{t('home.gsoc.badge')}</span>
              </div>
              <div style={{ fontSize: '14.5px', fontWeight: 650, color: 'var(--black)' }}>
                {t('home.gsoc.abhishek.project')}
              </div>
              <blockquote className="gsoc-quote">{t('home.gsoc.abhishek.quote')}</blockquote>
              <div className="gsoc-tags">
                {abhishekTags.map((tag) => (
                  <span key={tag} className="gsoc-tag">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="gsoc-meta">
                <span>{t('home.gsoc.abhishek.meta')}</span>
                <Link to="/about/publications/">{t('home.gsoc.abhishek.link')}</Link>
              </div>
            </article>
          </div>

          <div className="gsoc-27-card">
            <div className="gsoc-27-left">
              <span className="gsoc-27-q" aria-hidden="true">
                ?
              </span>
              <div>
                <h3>{t('home.gsoc.next.heading')}</h3>
                <p>
                  {t('home.gsoc.next.descriptionBefore')}
                  <code className="prod-mono">fireform-backend</code>
                  {t('home.gsoc.next.descriptionMiddle')}
                  <code className="prod-mono">fireform-frontend</code>
                  {t('home.gsoc.next.descriptionAfter')}
                </p>
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a className="btn gold" href="https://discord.gg/GjTvNXTrzP">
                {t('home.gsoc.next.ctaDiscord')}
              </a>
              <Link
                className="btn"
                to="/about/contribute/"
                style={{ background: '#18181b', color: '#fafafa', borderColor: '#3f3f46' }}
              >
                {t('home.gsoc.next.ctaContribute')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="join">
        <div className="wrap join">
          <div>
            <span className="over">{t('home.join.over')}</span>
            <h2>{t('home.join.heading')}</h2>
            <p>{t('home.join.description')}</p>
            <div className="actions">
              <a className="smallbtn primary" href="https://github.com/fireform-core">
                <GitHubIcon />
                {t('home.join.ctaGithub')}
                <ArrowUpRightIcon />
              </a>
              <a
                className="smallbtn"
                href="https://github.com/fireform-core/fireform-backend/blob/development/CONTRIBUTING.md"
              >
                <BookOpenIcon />
                {t('home.join.ctaGuide')}
              </a>
            </div>
          </div>
          <div className="meeting">
            <i>
              <CalendarDaysIcon />
            </i>
            <h3>{t('home.join.meetingTitle')}</h3>
            <p>{t('home.join.meetingDescription')}</p>
            <a href="https://discord.gg/GjTvNXTrzP" className="btn primary">
              <DiscordIcon />
              {t('home.join.ctaDiscord')}
              <ArrowUpRightIcon />
            </a>
          </div>
        </div>
      </section>

      <section id="news">
        <div className="wrap">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 14,
            }}
          >
            <div className="sectiontitle" style={{ marginBottom: 0 }}>
              <span className="over">{t('home.news.over')}</span>
              <h2>{t('home.news.heading')}</h2>
            </div>
            <Link className="smallbtn" to="/about/news/">
              {t('home.news.allLink')}
            </Link>
          </div>
          <div className="news-split">
            <div className="news-quote-box">
              <blockquote>{t('home.news.quote')}</blockquote>
              <cite>
                <strong>{t('home.news.citeName')}</strong>
                {t('home.news.citeRest')}
              </cite>
            </div>
            <div className="news-list">
              <a
                className="news-item"
                href="https://library.ucdavis.edu/news/students-design-software-to-tackle-climate-change-at-uc-davis-library/"
              >
                <div className="news-item-left">
                  <img
                    className="news-logo"
                    src="/assets/united-nations-logo-png_seeklogo-247981.png"
                    loading="lazy"
                    decoding="async"
                    alt={t('home.news.items.ucDavis.logoAlt')}
                  />
                  <div>
                    <span className="news-item-meta">{t('home.news.items.ucDavis.meta')}</span>
                    <strong>{t('home.news.items.ucDavis.title')}</strong>
                  </div>
                </div>
                <span className="news-item-arrow">{t('common.readArrow')}</span>
              </a>
              <a
                className="news-item"
                href="https://news.ucsc.edu/2025/11/ai-solutions-wildfire-mitigation-reboot-the-earth-hackathon/"
              >
                <div className="news-item-left">
                  <img
                    className="news-logo"
                    src="/assets/2021-Logo-Do-3.jpg"
                    loading="lazy"
                    decoding="async"
                    alt={t('home.news.items.ucsc.logoAlt')}
                  />
                  <div>
                    <span className="news-item-meta">{t('home.news.items.ucsc.meta')}</span>
                    <strong>{t('home.news.items.ucsc.title')}</strong>
                  </div>
                </div>
                <span className="news-item-arrow">{t('common.readArrow')}</span>
              </a>
              <a className="news-item" href="https://www.digitalpublicgoods.net/r/fireform">
                <div className="news-item-left">
                  <img
                    className="news-logo"
                    src="/assets/Digital_Public_Goods_Alliance_logo.png"
                    loading="lazy"
                    decoding="async"
                    alt={t('home.news.items.dpga.logoAlt')}
                  />
                  <div>
                    <span className="news-item-meta">{t('home.news.items.dpga.meta')}</span>
                    <strong>{t('home.news.items.dpga.title')}</strong>
                  </div>
                </div>
                <span className="news-item-arrow">{t('common.viewArrow')}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
