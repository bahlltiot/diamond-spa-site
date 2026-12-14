import { useLayoutEffect, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Keep content visible immediately (no scroll reveal delay). */
export function useReveal(root: RefObject<HTMLElement>, _key: string): void {
  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;

    const blocks = Array.from(element.querySelectorAll<HTMLElement>('[data-reveal]'));
    const images = Array.from(element.querySelectorAll<HTMLElement>('[data-image-reveal]'));
    gsap.set([...blocks, ...images], { clearProps: 'all', autoAlpha: 1, y: 0, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' });
    ScrollTrigger.refresh();
  }, [root, _key]);
}
