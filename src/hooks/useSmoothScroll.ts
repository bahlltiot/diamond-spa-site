import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function useSmoothScroll(): void {
  const reduced = useReducedMotion();

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
    if (reduced || isTouch) return;

    const lenis = new Lenis({
      autoRaf: false,
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    const unsubscribe = lenis.on('scroll', ScrollTrigger.update);
    const update = (time: number) => lenis.raf(time * 1000);

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    let lastWidth = window.innerWidth;
    const onResize = () => {
      const width = window.innerWidth;
      if (Math.abs(width - lastWidth) < 8) return;
      lastWidth = width;
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      gsap.ticker.remove(update);
      unsubscribe();
      lenis.destroy();
      gsap.ticker.lagSmoothing(500, 33);
    };
  }, [reduced]);
}
