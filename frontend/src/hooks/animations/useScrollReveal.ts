import { useEffect, useRef } from 'react';

const START: Record<string, string> = { 'fade-up': 'translateY(30px)', 'zoom-in': 'scale(0.8)' };

/**
 * Animates `[data-reveal="fade-up | zoom-in"]` elements inside the container the first time they
 * scroll into view; elements that come in together start 100 ms apart. Nothing is hidden beforehand,
 * so the content never depends on this script.
 */
export function useScrollReveal<T extends HTMLElement = HTMLElement>() {
  const containerRef = useRef<T>(null);

  useEffect(() => {
    if (!containerRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let isFirstReport = true;
    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach(({ target }, index) => {
        observer.unobserve(target);
        if (isFirstReport || !(target instanceof HTMLElement)) return; // on screen already: leave it alone
        target.animate(
          [{ opacity: 0, transform: START[target.dataset.reveal ?? ''] ?? 'none' }, { opacity: 1, transform: 'none' }],
          { duration: 600, delay: index * 100, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' },
        );
      });
      isFirstReport = false;
    });
    containerRef.current.querySelectorAll('[data-reveal]').forEach((el) => { observer.observe(el); });
    return () => { observer.disconnect(); };
  }, []);

  return containerRef;
}
