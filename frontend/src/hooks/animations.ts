import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export { gsap, ScrollTrigger };

export function useRevealOnScroll(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll('[data-reveal]');
      if (!items.length) return;
      gsap.from(items, {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: { trigger: el, start: 'top 78%', once: true },
      });
    }, el);

    return () => ctx.revert();
  }, [ref]);
}

export function useImageReveal(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const wrappers = el.querySelectorAll('[data-img-reveal]');
      if (!wrappers.length) return;
      wrappers.forEach((wrapper) => {
        const inner = wrapper.querySelector('img');
        if (!inner) return;
        const tl = gsap.timeline({
          scrollTrigger: { trigger: wrapper, start: 'top 85%', once: true },
        });
        tl.fromTo(
          wrapper,
          { clipPath: 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0 0 0% 0)', duration: 1.1, ease: 'power4.inOut' }
        ).fromTo(inner, { scale: 1.18 }, { scale: 1, duration: 1.4, ease: 'power3.out' }, 0);
      });
    }, el);

    return () => ctx.revert();
  }, [ref]);
}

export function useParallax(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll('[data-parallax]');
      if (!targets.length) return;
      targets.forEach((target) => {
        gsap.fromTo(
          target,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: { trigger: target, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, [ref]);
}
