import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface LenisLike {
  scrollTo: (
    target: number | HTMLElement,
    options?: { immediate?: boolean; offset?: number }
  ) => void;
}

declare global {
  interface Window {
    __lenis?: LenisLike;
  }
}

function forceScrollTop() {
  if (window.__lenis) {
    window.__lenis.scrollTo(0, { immediate: true });
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useEffect(() => {
    if (hash) {
      const targetId = decodeURIComponent(hash.slice(1));
      let attempts = 0;
      let timerId: number | undefined;

      const tryScrollToHash = () => {
        const el = document.getElementById(targetId);
        if (el) {
          if (window.__lenis) {
            window.__lenis.scrollTo(el, { offset: -80 });
          } else {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
          return;
        }
        attempts += 1;
        if (attempts < 18) {
          timerId = window.setTimeout(tryScrollToHash, 60);
        }
      };

      tryScrollToHash();
      return () => {
        if (timerId !== undefined) window.clearTimeout(timerId);
      };
    }

    forceScrollTop();
    const rafId = requestAnimationFrame(() => {
      forceScrollTop();
    });
    return () => cancelAnimationFrame(rafId);
  }, [pathname, hash]);

  return null;
}
