import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRightIcon } from './Icons';

export interface RelatedLinkItem {
  label: string;
  to: string;
}

interface ProductRelatedProps {
  items: RelatedLinkItem[];
}

export function ProductRelated({ items }: ProductRelatedProps) {
  const { t } = useTranslation('products');

  return (
    <section className="product-section alt">
      <div className="wrap">
        <div className="sectiontitle">
          <span className="over">{t('common.continueExploring')}</span>
          <h2>{t('common.relatedModules')}</h2>
        </div>
        <div className="related-grid">
          {items.map((item) => (
            <Link key={item.to} className="related-link" to={item.to}>
              <span>{item.label}</span>
              <ArrowRightIcon />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
