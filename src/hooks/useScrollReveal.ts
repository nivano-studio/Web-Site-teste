import { useEffect, type RefObject } from 'react';

const REVEAL_SELECTOR = '[data-reveal]';

export function useScrollReveal(
  containerRef: RefObject<HTMLElement | null>,
  recheckKey?: unknown,
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const elements = Array.from(container.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
    if (elements.length === 0) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const markVisible = (el: HTMLElement) => {
      el.classList.add('is-revealed');
    };

    const sweepViewport = () => {
      const vh = window.innerHeight || 900;
      const thresholdY = vh * 0.96;
      elements.forEach((el) => {
        if (el.classList.contains('is-revealed')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= thresholdY && rect.bottom >= -200) {
          markVisible(el);
        } else if (rect.top < 0) {
          // Ensure elements above current scroll position are never hidden after fast jumps or mid-page reloads
          markVisible(el);
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            markVisible(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: '0px 0px -24px 0px',
      },
    );

    elements.forEach((el) => {
      el.classList.add('lp-reveal');
      observer.observe(el);
    });

    let rafId: number | null = null;
    const onScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        sweepViewport();
      });
    };

    // Double rAF allows initial paint at opacity: 0 before triggering staggered Hero entrance
    let initRaf2: number | null = null;
    const initRaf1 = window.requestAnimationFrame(() => {
      initRaf2 = window.requestAnimationFrame(() => {
        sweepViewport();
      });
    });

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(initRaf1);
      if (initRaf2 !== null) window.cancelAnimationFrame(initRaf2);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [containerRef, recheckKey]);
}
