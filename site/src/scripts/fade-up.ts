export function observeFadeUps(root: ParentNode = document) {
  if (!('IntersectionObserver' in window)) return;

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;

        observer.unobserve(target);
        target.classList.remove('is-awaiting-fade-up');

        if (motion.matches || target.contains(document.activeElement)) continue;

        target.animate(
          [
            { opacity: 0, transform: 'translateY(1.25rem)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 650, easing: 'cubic-bezier(0.2, 0.65, 0.3, 1)' },
        );
      }
    },
    { rootMargin: '0px 0px -160px 0px' },
  );

  for (const section of root.querySelectorAll('[data-fade-up]')) {
    section.classList.add('is-awaiting-fade-up');
    observer.observe(section);
  }
}
