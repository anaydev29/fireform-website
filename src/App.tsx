import type { ReactElement } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ALL_ROUTES, type RoutePath } from './data/routes';
import { AboutContributePage } from './pages/AboutContributePage';
import { AboutNewsPage } from './pages/AboutNewsPage';
import { AboutPage } from './pages/AboutPage';
import { AboutPublicationsPage } from './pages/AboutPublicationsPage';
import { AboutTeamPage } from './pages/AboutTeamPage';
import { DownloadPage } from './pages/DownloadPage';
import { DpgPage } from './pages/DpgPage';
import { HomePage } from './pages/HomePage';
import { PlaceholderPage } from './pages/PlaceholderPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';

const PORTED_SUB_ROUTES: Partial<Record<RoutePath, ReactElement>> = {
  '/download': <DownloadPage />,
  '/dpg': <DpgPage />,
  '/privacy': <PrivacyPage />,
  '/terms': <TermsPage />,
  '/about': <AboutPage />,
  '/about/contribute': <AboutContributePage />,
  '/about/news': <AboutNewsPage />,
  '/about/publications': <AboutPublicationsPage />,
  '/about/team': <AboutTeamPage />,
};

function IndexHtmlRedirect({ to }: { to: string }) {
  const { search, hash } = useLocation();
  return <Navigate to={{ pathname: to, search, hash }} replace />;
}

export function AppRoutes() {
  const subRoutes = ALL_ROUTES.filter((route) => route !== '/');

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/index.html" element={<IndexHtmlRedirect to="/" />} />
        {subRoutes.map((route) => (
          <Route
            key={route}
            path={route}
            element={PORTED_SUB_ROUTES[route] ?? <PlaceholderPage path={route} />}
          />
        ))}
        {subRoutes.map((route) => (
          <Route
            key={`${route}/index.html`}
            path={`${route}/index.html`}
            element={<IndexHtmlRedirect to={`${route}/`} />}
          />
        ))}
        <Route path="*" element={<PlaceholderPage notFound />} />
      </Routes>
    </Layout>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
