'use client';

import { useEffect, useRef } from 'react';
import { animate } from 'framer-motion';
import { motionOn, revealOnView, spring } from './gate';

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** "load" plays at once (above the fold); "view" plays when scrolled into view. */
  trigger?: 'load' | 'view';
  hidden?: boolean;
};

function bend(el: HTMLElement, delay: number) {
  const lift = el.offsetHeight * 0.45;
  animate(el, { rotateX: [60, 0], y: [lift, 0] }, spring({ delay }));
  animate(el, { opacity: [0, 1] }, { duration: 0.5, ease: 'easeOut', delay });
}

/** A line that swings up from a 3D curve, hinged on its baseline. */
export default function Bend({ children, className = '', delay = 0, trigger = 'load', hidden }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (trigger === 'view') {
      return revealOnView(el, [el], ([t]) => bend(t, delay), 0.3);
    }
    if (!motionOn()) return;
    try {
      bend(el, delay);
    } catch {
      el.style.opacity = '1';
    }
  }, [delay, trigger]);

  return (
    <span className={`ln ${className}`} aria-hidden={hidden || undefined}>
      <span ref={ref} className="ln-in" data-intro={trigger === 'load' ? '' : undefined}>
        {children}
      </span>
    </span>
  );
}
