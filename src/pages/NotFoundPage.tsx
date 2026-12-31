import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <section className="wrap" style={{ padding: '72px 24px 96px', maxWidth: 760 }}>
      <span className="over">{t('notFound.badge')}</span>
      <h1 style={{ marginTop: 10, fontSize: 'clamp(28px, 4vw, 40px)', lineHeight: 1.15 }}>
        {t('notFound.title')}
      </h1>
      <p style={{ marginTop: 16, fontSize: 16, lineHeight: 1.65 }}>
        {t('notFound.description')}
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 28 }}>
        <Link className="btn primary" to="/">
          {t('notFound.backHome')}
        </Link>
        <Link className="btn" to="/products/">
          {t('notFound.viewAllProducts')}
        </Link>
      </div>
    </section>
  );
}
