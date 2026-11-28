'use client';

import { useEffect, useRef } from 'react';
import { animate } from 'framer-motion';
import { motionOn, spring } from './motion/gate';

/** The four-point signal star. With spin, it turns in once on load. */
export default function Star({ spin = false, delay = 0.5 }: { spin?: boolean; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!spin || !el || !motionOn()) return;
    try {
      animate(el, { rotate: [-270, 0], scale: [0.2, 1] }, spring({ stiffness: 70, damping: 12, delay }));
    } catch {
      /* the star stays at rest */
    }
  }, [spin, delay]);

  return (
    <span ref={ref} className="star">
      <svg viewBox="0 0 100 100" focusable="false" aria-hidden="true">
        <path d="M50 0C54 34 66 46 100 50C66 54 54 66 50 100C46 66 34 54 0 50C34 46 46 34 50 0Z" />
      </svg>
    </span>
  );
}
