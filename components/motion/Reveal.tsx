'use client';

import { useEffect, useRef } from 'react';
import { animate, stagger } from 'framer-motion';
import { ease, revealOnView } from './gate';

type Props = {
  children: React.ReactNode;
  className?: string;
  as?: 'ol' | 'ul' | 'div';
  /** "rise" eases children up; "flip" swings tiles down from their top edge. */
  variant?: 'rise' | 'flip';
  'aria-label'?: string;
};

export function play(variant: 'rise' | 'flip', items: HTMLElement[]) {
  if (variant === 'flip') {
    animate(items, { rotateX: [90, 0] }, { duration: 0.75, ease, delay: stagger(0.08) });
    animate(items, { opacity: [0, 1] }, { duration: 0.3, ease: 'easeOut', delay: stagger(0.08) });
  } else {
    animate(items, { opacity: [0, 1], y: [28, 0] }, { duration: 0.9, ease, delay: stagger(0.08) });
  }
}

/** A list whose direct children rise or flip in, one after another, when it scrolls into view. */
export default function Reveal({ children, className, as = 'div', variant = 'rise', ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = Array.from(el.children).filter(
      (c): c is HTMLElement => c instanceof HTMLElement && c.offsetParent !== null,
    );
    return revealOnView(el, items, (t) => play(variant, t), variant === 'flip' ? 0.12 : 0.15);
  }, [variant]);

  const Tag = as as 'div';
  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement>} className={className} aria-label={rest['aria-label']}>
      {children}
    </Tag>
  );
}
