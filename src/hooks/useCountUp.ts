import { useEffect, useState } from 'react';

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/** Counts from 0 to target once `start` is true. Jumps to the target under reduced motion. */
export function useCountUp(target: number, start: boolean, duration = 1300): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;

    const total = prefersReducedMotion() ? 0 : duration;
    let frame = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = total === 0 ? 1 : Math.min((now - startTime) / total, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, start, duration]);

  return value;
}
