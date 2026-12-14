import { useEffect } from 'react';
import { useReducedMotion } from './useReducedMotion';

const SELECTOR = [
  '.figure__frame',
  '.direction-card__media',
  '.program-item__media',
  '.thermal__media',
  '.gallery-card__frame',
  '.gallery-strip__item',
  '.promo-card__image',
  '.related-card__media',
  '.certificate-card__media',
  '.atmosphere__media',
  '.review-card',
  '.promo-card',
  '.advantage',
  '.certificates__price',
  '.program-item__price',
  '.contact-detail',
  '.fact',
].join(',');

export function usePhotoTilt(): void {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    let active: HTMLElement | null = null;

    const reset = (el: HTMLElement | null) => {
      if (!el) return;
      el.style.transform = '';
      el.style.transition = 'transform 420ms cubic-bezier(0.22,1,0.36,1)';
    };

    const apply = (target: HTMLElement, clientX: number, clientY: number) => {
      const r = target.getBoundingClientRect();
      const px = (clientX - r.left) / r.width;
      const py = (clientY - r.top) / r.height;
      const rx = (0.5 - py) * 6;
      const ry = (px - 0.5) * 10;
      target.style.transition = 'transform 120ms ease-out';
      target.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(1.015)`;
    };

    const onMove = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest?.(SELECTOR) as HTMLElement | null;
      if (!target) {
        if (active) { reset(active); active = null; }
        return;
      }
      if (active && active !== target) reset(active);
      active = target;
      apply(target, e.clientX, e.clientY);
    };

    const onOut = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest?.(SELECTOR) as HTMLElement | null;
      if (!target) return;
      const related = e.relatedTarget as HTMLElement | null;
      if (related && target.contains(related)) return;
      reset(target);
      if (active === target) active = null;
    };

    const onUp = () => {
      if (active) { reset(active); active = null; }
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onMove, { passive: true });
    document.addEventListener('pointerout', onOut, { passive: true });
    document.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('pointercancel', onUp, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onMove);
      document.removeEventListener('pointerout', onOut);
      document.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointercancel', onUp);
      if (active) reset(active);
    };
  }, [reduced]);
}
