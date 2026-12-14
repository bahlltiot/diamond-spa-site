import { useLayoutEffect, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/** Scroll-linked entrances, scoped to one root, fully reverted on unmount. */
export function useReveal(root: RefObject<HTMLElement>, key: string): void {
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;

    const blocks = Array.from(element.querySelectorAll<HTMLElement>('[data-reveal]'));
    const images = Array.from(element.querySelectorAll<HTMLElement>('[data-image-reveal]'));

    if (reduced) {
      gsap.set([...blocks, ...images], { clearProps: 'all', autoAlpha: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      blocks.forEach((block) => {
        gsap.fromTo(
          block,
          { y: 38, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: { trigger: block, start: 'top 90%', once: true },
          },
        );
      });

      images.forEach((image) => {
        gsap.fromTo(
          image,
          { clipPath: 'inset(0% 0% 100% 0%)', scale: 1.06 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            duration: 1.25,
            ease: 'power3.inOut',
            scrollTrigger: { trigger: image, start: 'top 88%', once: true },
          },
        );
      });
    }, element);

    return () => ctx.revert();
  }, [root, key, reduced]);
}
