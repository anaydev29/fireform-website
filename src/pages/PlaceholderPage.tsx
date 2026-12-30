import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getRouteMeta } from '../data/routes';

interface PlaceholderPageProps {
  path?: string;
  notFound?: boolean;
}

export function PlaceholderPage({ path, notFound = false }: PlaceholderPageProps) {
  const { t } = useTranslation();
  const meta = path ? getRouteMeta(path) : null;
  const heading = notFound
    ? t('placeholder.notFoundTitle')
    : (meta?.title.replace(/\s*—\s*FireForm$/, '') ?? path ?? '');

  return (
    <section className="wrap" style={{ padding: '72px 24px 96px', maxWidth: 760 }}>
      <span className="over">
        {notFound ? t('placeholder.notFoundBadge') : t('placeholder.badge')}
      </span>
      <h1 style={{ marginTop: 10, fontSize: 'clamp(28px, 4vw, 40px)', lineHeight: 1.15 }}>
        {heading}
      </h1>
      <p style={{ marginTop: 16, fontSize: 16, lineHeight: 1.65 }}>
        {notFound ? t('placeholder.notFoundDescription') : (meta?.description ?? t('placeholder.description'))}
      </p>
      {!notFound && (
        <p style={{ marginTop: 12, fontSize: 14 }}>
          {t('placeholder.description')}
        </p>
      )}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 28 }}>
        <Link className="btn primary" to="/">
          {t('placeholder.backHome')}
        </Link>
        {path !== '/products' && (
          <Link className="btn" to="/products/">
            {t('placeholder.viewAllProducts')}
          </Link>
        )}
      </div>
    </section>
  );
}
