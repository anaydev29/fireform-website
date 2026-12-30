import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ALL_ROUTES } from './data/routes';
import { HomePage } from './pages/HomePage';
import { PlaceholderPage } from './pages/PlaceholderPage';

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
          <Route key={route} path={route} element={<PlaceholderPage path={route} />} />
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
