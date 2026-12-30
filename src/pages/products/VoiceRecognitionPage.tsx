import { Link } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';
import { CheckIcon } from '../../components/Icons';
import { ProductRelated, type RelatedLinkItem } from '../../components/ProductRelated';

const WAVE_HEIGHTS = [
  '28%', '64%', '42%', '88%', '55%', '94%', '36%', '72%', '60%', '84%',
  '40%', '68%', '90%', '48%', '76%', '32%', '62%', '82%', '44%', '54%',
] as const;

const ITEM_INDICES = [0, 1, 2] as const;

export function VoiceRecognitionPage() {
  const { t } = useTranslation('products');
  const badges = t('voiceRecognition.badges', { returnObjects: true }) as string[];
  const related = t('voiceRecognition.related', { returnObjects: true }) as RelatedLinkItem[];

  return (
    <>
      <section className="product-hero">
        <div className="wrap product-hero-inner">
          <div>
            <nav className="breadcrumb" aria-label={t('common.breadcrumbAria', { ns: 'translation' })}>
              <Link to="/">{t('common.home')}</Link>
              <span>/</span>
              <Link to="/products/">{t('common.products')}</Link>
              <span>/</span>
              <span>{t('voiceRecognition.crumb')}</span>
            </nav>
            <span className="product-eyebrow">{t('voiceRecognition.eyebrow')}</span>
            <h1>{t('voiceRecognition.title')}</h1>
            <p className="product-lead">{t('voiceRecognition.lead')}</p>
            <div className="product-cta">
              <Link className="btn gold" to="/download/">
                {t('common.downloadCta')}
              </Link>
              <Link className="btn" to="/download/#tutorial">
                {t('common.tutorialCta')}
              </Link>
              <Link className="btn" to="/products/form-filling/">
                {t('voiceRecognition.secondaryCta')}
              </Link>
            </div>
            <div className="prod-badges">
              {badges.map((badge) => (
                <span key={badge} className="prod-badge">
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="prod-window dark" aria-label={t('voiceRecognition.previewAria')}>
            <div className="prod-winbar">
              <span className="prod-dots">
                <i />
                <i />
                <i />
                <span>{t('voiceRecognition.winTitle')}</span>
              </span>
              <span className="prod-pill ok">{t('voiceRecognition.winBadge')}</span>
            </div>
            <div style={{ padding: 20 }}>
              <div className="prod-wave" aria-hidden="true">
                {WAVE_HEIGHTS.map((height, idx) => (
                  <span key={idx} style={{ height }} />
                ))}
              </div>
              <div
                style={{
                  marginTop: 16,
                  padding: 14,
                  borderRadius: 10,
                  background: '#1d2029',
                  border: '1px solid #27272a',
                  fontSize: '13.5px',
                  lineHeight: 1.6,
                  color: '#e4e4e7',
                }}
              >
                {t('voiceRecognition.transcript')}
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: 14,
                  fontSize: 12,
                  color: '#a1a1aa',
                }}
              >
                <span>{t('voiceRecognition.privacyLeft')}</span>
                <span style={{ color: 'var(--gold)', fontWeight: 600 }}>
                  {t('voiceRecognition.privacyRight')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="product-section">
        <div className="wrap prod-split-2">
          <div className="prod-shot-frame">
            <img
              src="/assets/screenshots/describe.png"
              alt={t('voiceRecognition.shotAlt')}
              loading="lazy"
            />
            <div className="prod-shot-caption">
              <span>{t('voiceRecognition.shotCaption')}</span>
              <strong>{t('voiceRecognition.shotTag')}</strong>
            </div>
          </div>
          <div>
            <span className="over">{t('voiceRecognition.over')}</span>
            <h2
              style={{
                fontSize: 28,
                lineHeight: 1.15,
                letterSpacing: '-0.025em',
                margin: '8px 0 14px',
              }}
            >
              {t('voiceRecognition.heading')}
            </h2>
            <p style={{ color: 'var(--muted)', lineHeight: 1.65, marginBottom: 18 }}>
              {t('voiceRecognition.description')}
            </p>
            <ul className="prod-list-clean">
              {ITEM_INDICES.map((i) => (
                <li key={i}>
                  <CheckIcon />
                  <span>
                    <Trans
                      t={t}
                      i18nKey={`voiceRecognition.items.${i}`}
                      components={{ strong: <strong /> }}
                    />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ProductRelated items={related} />
    </>
  );
}
