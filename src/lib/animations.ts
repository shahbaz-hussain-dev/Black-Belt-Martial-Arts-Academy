// GSAP animations utility
// Respects prefers-reduced-motion for accessibility

export const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

export const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

export const fadeInScale = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.6 },
};

export const staggerChildren = (index: number, delay: number = 0.1) => ({
  transition: { delay: index * delay },
});

export const parallaxVariants = {
  initial: { scale: 1 },
  whileInView: { scale: 1.02 },
  transition: { duration: 10 },
};

// Scroll-triggered fade-in for non-Framer Motion elements
export const observeElement = (element: HTMLElement | null, callback: () => void) => {
  if (!element) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        callback();
        observer.unobserve(element);
      }
    },
    { threshold: 0.1 }
  );

  observer.observe(element);
  return observer;
};

// Respects prefers-reduced-motion - no animations for users who prefer reduced motion
export const shouldAnimate = () => {
  return !prefersReducedMotion();
};
