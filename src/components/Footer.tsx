import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer>
      <div className="wrap">
        <Link className="brand" to="/">
          <img src="/assets/app-icon.png" alt="" />
          {t('common.brandName')}
        </Link>
        <Link to="/products/">{t('footer.products')}</Link>
        <Link to="/dpg/">{t('footer.dpg')}</Link>
        <Link to="/privacy/">{t('footer.privacy')}</Link>
        <Link to="/terms/">{t('footer.terms')}</Link>
        <a href="https://github.com/fireform-core/fireform-frontend/releases">
          {t('footer.releaseNotes')}
        </a>
        <a href="https://discord.gg/GjTvNXTrzP">{t('footer.discord')}</a>
        <a href="https://github.com/fireform-core">{t('footer.github')}</a>
      </div>
      <p className="wrap copyright">{t('footer.copyright')}</p>
    </footer>
  );
}
