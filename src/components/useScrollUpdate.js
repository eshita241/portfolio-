import { useEffect } from 'react';

export const clampProgress = (value) => Math.max(0, Math.min(1, value));
export const easeProgress = (value) => value * value * (3 - 2 * value);

export default function useScrollUpdate(ref, update) {
  useEffect(() => {
    const element = ref.current;
    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let frame = null;
    let wasNearby = false;

    function updateLayout(force = false) {
      frame = null;
      const bounds = element.getBoundingClientRect();
      const margin = window.innerHeight;
      const nearby = bounds.bottom === undefined || (bounds.bottom >= -margin && bounds.top <= window.innerHeight + margin);
      if (!force && !nearby && !wasNearby) return;
      wasNearby = nearby;
      update(element, motion?.matches);
    }

    function scheduleUpdate() {
      if (frame === null) frame = window.requestAnimationFrame(() => updateLayout());
    }

    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(scheduleUpdate) : null;
    observer?.observe(element);
    updateLayout(true);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    motion?.addEventListener?.('change', scheduleUpdate);

    return () => {
      observer?.disconnect();
      if (frame !== null) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      motion?.removeEventListener?.('change', scheduleUpdate);
    };
  }, [ref, update]);
}
