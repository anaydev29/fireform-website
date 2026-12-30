import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import './i18n';
import { AppRoutes } from './App';
import { ALL_ROUTES, getRouteMeta } from './data/routes';

function LocationProbe() {
  const { pathname, search, hash } = useLocation();
  return <div data-testid="location">{`${pathname}${search}${hash}`}</div>;
}

function renderAt(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <AppRoutes />
      <LocationProbe />
    </MemoryRouter>,
  );
}

describe('FireForm website smoke tests', () => {
  it('renders the home page hero, demo, and walkthrough controls', () => {
    renderAt('/');

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Report once/i);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/file everywhere\./i);
    expect(document.title).toBe(getRouteMeta('/')?.title);

    // Demo form switcher toggles ICS 201 -> ICS 209
    expect(screen.getByText('ICS 201')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next form' }));
    expect(screen.getByText('ICS 209')).toBeInTheDocument();

    // Studio walkthrough step switching
    const fillStep = screen.getByRole('button', { name: /Fill the form/i });
    fireEvent.click(fillStep);
    expect(fillStep).toHaveAttribute('aria-pressed', 'true');
  });

  it('uses trailing slashes for internal links to download, dpg, privacy, and terms', () => {
    renderAt('/');

    expect(screen.getByRole('link', { name: 'Download' })).toHaveAttribute('href', '/download/');
    expect(screen.getByRole('link', { name: 'Download free' })).toHaveAttribute('href', '/download/');
    expect(screen.getByRole('link', { name: 'Choose your platform' })).toHaveAttribute(
      'href',
      '/download/',
    );
    expect(screen.getByRole('link', { name: 'Installation Tutorial' })).toHaveAttribute(
      'href',
      '/download/#tutorial',
    );
    const dpgLinks = screen.getAllByRole('link', { name: 'Digital Public Good' });
    expect(dpgLinks.length).toBeGreaterThanOrEqual(2);
    for (const link of dpgLinks) {
      expect(link).toHaveAttribute('href', '/dpg/');
    }
    expect(screen.getByRole('link', { name: 'Privacy' })).toHaveAttribute('href', '/privacy/');
    expect(screen.getByRole('link', { name: 'Terms' })).toHaveAttribute('href', '/terms/');
  });

  it('toggles navigation mega-menus and mobile menu', () => {
    renderAt('/');

    const productsBtn = screen.getByRole('button', { name: 'Products' });
    expect(productsBtn).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(productsBtn);
    expect(productsBtn).toHaveAttribute('aria-expanded', 'true');

    const menuBtn = screen.getByRole('button', { name: 'Navigation menu' });
    fireEvent.click(menuBtn);
    expect(menuBtn).toHaveAttribute('aria-expanded', 'true');

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(productsBtn).toHaveAttribute('aria-expanded', 'false');
    expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
  });

  it.each([
    ['/download', 'https://thefireform.org/download/'],
    ['/dpg', 'https://thefireform.org/dpg/'],
    ['/privacy', 'https://thefireform.org/privacy/'],
    ['/terms', 'https://thefireform.org/terms/'],
  ])('sets trailing-slash canonical and og:url for %s', (route, expectedUrl) => {
    renderAt(route);
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      expectedUrl,
    );
    expect(document.head.querySelector('meta[property="og:url"]')).toHaveAttribute(
      'content',
      expectedUrl,
    );
  });

  it.each([
    '/download',
    '/dpg',
    '/privacy',
    '/terms',
    '/about',
    '/about/team',
    '/about/news',
    '/about/contribute',
    '/about/publications',
    '/products',
    '/products/voice-recognition',
    '/products/template-studio',
  ])('renders route %s with preserved document metadata', (route) => {
    renderAt(route);
    const meta = getRouteMeta(route);
    expect(meta).not.toBeNull();
    expect(document.title).toBe(meta?.title);
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      meta?.canonical,
    );
    expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/');
  });

  it('resolves /index.html to Home and preserves query and hash', () => {
    renderAt('/index.html?ref=legacy#how-it-works');
    expect(screen.getByTestId('location')).toHaveTextContent('/?ref=legacy#how-it-works');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Report once/i);
    expect(document.title).toBe(getRouteMeta('/')?.title);
  });

  it.each(ALL_ROUTES.filter((route) => route !== '/'))(
    'resolves %s/index.html to its route instead of 404',
    (route) => {
      renderAt(`${route}/index.html?src=static#top`);
      const meta = getRouteMeta(route);
      expect(screen.getByTestId('location')).toHaveTextContent(`${route}/?src=static#top`);
      expect(screen.queryByRole('heading', { level: 1, name: 'Page not found' })).toBeNull();
      expect(document.title).toBe(meta?.title);
      expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
        'href',
        meta?.canonical,
      );
    },
  );

  it('registers all 22 expected routes with metadata', () => {
    expect(ALL_ROUTES).toHaveLength(22);
    for (const route of ALL_ROUTES) {
      expect(getRouteMeta(route)).not.toBeNull();
      expect(getRouteMeta(`${route === '/' ? '' : route}/index.html`)).toEqual(getRouteMeta(route));
    }
  });

  it('renders a 404 placeholder for unknown routes', () => {
    renderAt('/does-not-exist');
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument();
  });
});
