import { useEffect, useRef } from 'react';

function observeTargets(targets, threshold = 0.08) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold, rootMargin: '0px 0px -60px 0px' }
  );

  targets.forEach((t) => {
    const rect = t.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      t.classList.add('visible');
    } else {
      observer.observe(t);
    }
  });

  return observer;
}

export function useScrollAnimation(threshold = 0.08) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let intersectionObserver = null;

    const observe = () => {
      intersectionObserver?.disconnect();
      const targets = [];
      if (el.classList.contains('fade-up') || el.classList.contains('fade-in')) targets.push(el);
      el.querySelectorAll('.fade-up, .fade-in').forEach((c) => targets.push(c));
      if (targets.length) intersectionObserver = observeTargets(targets, threshold);
    };

    const mutationObserver = new MutationObserver(observe);
    mutationObserver.observe(el, { childList: true, subtree: true });

    observe();

    return () => {
      mutationObserver.disconnect();
      intersectionObserver?.disconnect();
    };
  }, [threshold]);

  return ref;
}

export function useStaggerAnimation(threshold = 0.08) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let intersectionObserver = null;

    const observe = () => {
      intersectionObserver?.disconnect();
      const targets = [...container.querySelectorAll('.fade-up, .fade-in')];
      if (targets.length) intersectionObserver = observeTargets(targets, threshold);
    };

    // Observe any new children added (e.g. after API data loads)
    const mutationObserver = new MutationObserver(observe);
    mutationObserver.observe(container, { childList: true, subtree: false });

    // Also run immediately for any elements already present
    observe();

    return () => {
      mutationObserver.disconnect();
      intersectionObserver?.disconnect();
    };
  }, [threshold]);

  return containerRef;
}
