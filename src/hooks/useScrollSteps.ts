import { useEffect, type RefObject } from 'react';

export function useScrollSteps(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof IntersectionObserver === 'undefined') return;

    const rows = container.querySelectorAll('.setup-row');
    if (!rows.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-visible', entry.isIntersecting);
        });
      },
      { rootMargin: '-12% 0px -12% 0px', threshold: 0.2 },
    );

    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, [containerRef]);
}
