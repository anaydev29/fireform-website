import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { SeoHead } from './SeoHead';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { t } = useTranslation();
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.documentElement.classList.add('js');
    document.body.className = pathname === '/' ? 'home' : 'document-page';
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      window.requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView?.();
      });
    } else {
      window.scrollTo?.(0, 0);
    }
  }, [pathname, hash]);

  return (
    <>
      <SeoHead />
      <a className="skip" href="#content">
        {t('common.skipToContent')}
      </a>
      <Navbar />
      <main id="content">{children}</main>
      <Footer />
    </>
  );
}
