'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Fades in elements marked with `data-reveal` as they scroll into view.
 * Content is fully visible without JavaScript: the hiding class is only
 * added once this component runs.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    root.classList.add('js-reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 100% -8% 100%', threshold: 0.08 }
    );

    const nodes = document.querySelectorAll('[data-reveal]:not(.is-visible)');
    nodes.forEach((node) => {
      // Anything already on screen shows immediately, without a flash.
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        node.classList.add('is-visible');
      } else {
        observer.observe(node);
      }
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
