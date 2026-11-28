'use client';

import { useEffect, useRef } from 'react';
import { motion, useAnimationFrame, useInView, useMotionValue } from 'framer-motion';
import { useMotionAllowed } from './gate';

/** One thin ruled band of labels that drifts slowly and speeds up with scrolling, in the scroll direction. */
export default function Ticker({ items, label }: { items: string[]; label: string }) {
  const bandRef = useRef<HTMLDivElement>(null);
  const firstRef = useRef<HTMLUListElement>(null);
  const x = useMotionValue(0);
  const inView = useInView(bandRef);
  const live = useMotionAllowed();
  const state = useRef({ setW: 0, lastSY: 0, boost: 0, dir: 1 });

  useEffect(() => {
    const first = firstRef.current;
    if (!first) return;
    const measure = () => {
      state.current.setW = first.getBoundingClientRect().width;
    };
    measure();
    state.current.lastSY = window.scrollY;
    const ro = new ResizeObserver(measure);
    ro.observe(first);
    return () => ro.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (!live || !inView) return;
    const s = state.current;
    const dt = Math.min(0.05, delta / 1000);
    const sy = window.scrollY;
    const dy = sy - s.lastSY;
    s.lastSY = sy;
    if (dy && dt > 0) {
      s.dir = dy > 0 ? 1 : -1;
      s.boost = Math.max(s.boost, Math.min(420, (Math.abs(dy) / dt) * 0.3));
    }
    s.boost *= Math.exp(-dt * 2.6);
    let next = x.get() - (34 + s.boost) * s.dir * dt;
    if (s.setW) {
      while (next <= -s.setW) next += s.setW;
      while (next > 0) next -= s.setW;
    }
    x.set(next);
  });

  const set = (key: string, hidden: boolean, ref?: React.Ref<HTMLUListElement>) => (
    <ul key={key} ref={ref} className="tk-set label" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item}>
          <span>{item}</span>
          <span className="tk-sep" aria-hidden="true">/</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div ref={bandRef} className="ticker bleed" role="region" aria-label={label}>
      <motion.div className="tk-track" style={{ x }}>
        {set('a', false, firstRef)}
        {set('b', true)}
        {set('c', true)}
        {set('d', true)}
      </motion.div>
    </div>
  );
}
