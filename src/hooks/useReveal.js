import { useEffect } from 'react';

/**
 * useReveal — attaches an IntersectionObserver to every [data-reveal]
 * element and adds the `.is-visible` class when it enters the viewport.
 */
export default function useReveal(rootMargin = '-60px') {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            // Unobserve so the animation only fires once
            observer.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin, threshold: 0.12 }
    );

    els.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [rootMargin]);
}
