import { useEffect, type RefObject } from 'react';

const REVEAL_SELECTOR = '[data-reveal]';

export function useScrollReveal(
  containerRef: RefObject<HTMLElement | null>,
  recheckKey?: unknown,
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const pending = Array.from(container.querySelectorAll<HTMLElement>(REVEAL_SELECTOR)).filter(
      (el) => !el.classList.contains('is-revealed'),
    );
    if (pending.length === 0) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      pending.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const pendingSet = new Set<HTMLElement>(pending);
    let observer: IntersectionObserver | null = null;
    let rafId: number | null = null;
    let initRaf1 = 0;
    let initRaf2: number | null = null;
    let listenersAttached = false;

    const detachListeners = () => {
      if (!listenersAttached) return;
      listenersAttached = false;
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };

    const markVisible = (el: HTMLElement) => {
      if (!pendingSet.has(el)) return;
      el.classList.add('is-revealed');
      pendingSet.delete(el);
      observer?.unobserve(el);
      if (pendingSet.size === 0) {
        observer?.disconnect();
        detachListeners();
      }
    };

    const sweepViewport = () => {
      if (pendingSet.size === 0) return;
      const vh = window.innerHeight || 900;
      const thresholdY = vh * 0.96;
      Array.from(pendingSet).forEach((el) => {
        const rect = el.getBoundingClientRect();
        if ((rect.top <= thresholdY && rect.bottom >= -200) || rect.top < 0) {
          markVisible(el);
        }
      });
    };

    function onScrollOrResize() {
      if (rafId !== null || pendingSet.size === 0) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        sweepViewport();
      });
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            markVisible(entry.target as HTMLElement);
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: '0px 0px -24px 0px',
      },
    );

    pending.forEach((el) => {
      el.classList.add('lp-reveal');
      observer!.observe(el);
    });

    // Double rAF allows initial paint at opacity: 0 before triggering staggered Hero entrance
    initRaf1 = window.requestAnimationFrame(() => {
      initRaf2 = window.requestAnimationFrame(() => {
        sweepViewport();
      });
    });

    listenersAttached = true;
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      observer?.disconnect();
      window.cancelAnimationFrame(initRaf1);
      if (initRaf2 !== null) window.cancelAnimationFrame(initRaf2);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      detachListeners();
    };
  }, [containerRef, recheckKey]);
}
