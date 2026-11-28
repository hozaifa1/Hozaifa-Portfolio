'use client';

import { useEffect } from 'react';
import { motion, useMotionValue, useScroll, useTransform } from 'framer-motion';
import { motionOn } from './gate';

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Pixels moved per pixel scrolled on wide screens. */
  factor: number;
  /** Factor below 861px wide (0 turns it off). */
  narrow?: number;
  id?: string;
};

/** Moves its content a little against the scroll, near the top of the page only. */
export default function Parallax({ children, className, factor, narrow = 0, id }: Props) {
  const { scrollY } = useScroll();
  const k = useMotionValue(0);

  useEffect(() => {
    if (!motionOn()) return;
    const mq = window.matchMedia('(min-width: 861px)');
    const update = () => k.set(mq.matches ? factor : narrow);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [factor, narrow, k]);

  const y = useTransform(() => Math.min(scrollY.get(), 1600) * k.get());

  return (
    <motion.div id={id} className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}
