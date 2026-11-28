'use client';

import { useEffect, useRef } from 'react';
import { animate } from 'framer-motion';
import { ease, motionOn } from './gate';

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  as?: 'div' | 'p' | 'ul';
};

/** Fades and lifts content in once, on load. Visible without scripts. */
export default function Fade({ children, className, delay = 0, y = 14, duration = 0.8, as = 'div' }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !motionOn()) return;
    try {
      animate(el, { opacity: [0, 1], y: [y, 0] }, { duration, ease, delay });
    } catch {
      el.style.opacity = '1';
    }
  }, [delay, y, duration]);

  const Tag = as as 'div';
  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement>} className={className} data-intro="">
      {children}
    </Tag>
  );
}
