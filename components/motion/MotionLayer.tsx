'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { useMedia, useMotionAllowed } from './gate';

/* Elements that light up under the pointer (the glow follows --mx / --my). */
const SPOT = '.tile, .w-row, .p-row';
/* Elements whose giant type leans with scroll speed. */
const SKEW = '.w-list, .p-list, .tiles, .ph-title, .say';

/* A transistor transfer curve (log drain current against gate voltage): steep below threshold, flat above it. */
const VG_MAX = 0.7;
const CURVE = (() => {
  const pts: string[] = [];
  for (let i = 0; i <= 70; i += 1) {
    const vg = (i / 70) * VG_MAX;
    const sub = -12 + vg / 0.061; // about 61 mV per decade below threshold
    const on = -5.3 + Math.log10(1 + Math.max(0, vg - 0.32) * 2.2);
    const logId = Math.min(sub, on) - 0.12 * Math.exp(-Math.abs(sub - on) * 3);
    const x = (vg / VG_MAX) * 120;
    const y = 56 - ((logId + 12) / 7) * 52;
    pts.push(`${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
})();

function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 140, damping: 20, mass: 0.7 });
  const ry = useSpring(y, { stiffness: 140, damping: 20, mass: 0.7 });
  const [state, setState] = useState<'' | 'hot' | 'lab'>('');
  const [label, setLabel] = useState('');
  const [down, setDown] = useState(false);
  const [gone, setGone] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('has-cursor');

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x.set(e.clientX);
      y.set(e.clientY);
      setGone(false);
      const t = e.target as Element | null;
      const spot = t?.closest<HTMLElement>(SPOT) ?? null;
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty('--mx', `${e.clientX - r.left}px`);
        spot.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
      const labelled = t?.closest<HTMLElement>('[data-cursor]');
      const auto = t?.closest('.w-row') ? 'View' : t?.closest('.tile') ? 'Open' : t?.closest('.p-row') ? 'Read' : '';
      if (labelled || auto) {
        setState('lab');
        setLabel(labelled?.dataset.cursor ?? auto);
      } else if (t?.closest('a, button, [role="button"], label, summary')) {
        setState('hot');
      } else {
        setState('');
      }
    };
    const leave = () => setGone(true);
    const press = () => setDown(true);
    const release = () => setDown(false);

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    window.addEventListener('pointerdown', press);
    window.addEventListener('pointerup', release);
    return () => {
      root.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      window.removeEventListener('pointerdown', press);
      window.removeEventListener('pointerup', release);
    };
  }, [x, y]);

  return (
    <>
      {/* The lens lightens what sits under it: black text inside the circle turns orange, paper stays paper. */}
      <motion.div className={`cur-lens ${state}${down ? ' down' : ''}${gone ? ' gone' : ''}`} style={{ x: rx, y: ry }} aria-hidden="true" />
      <motion.div className={`cur-ring ${state}${down ? ' down' : ''}${gone ? ' gone' : ''}`} style={{ x: rx, y: ry }} aria-hidden="true">
        <span className="cur-label">{label}</span>
      </motion.div>
      <motion.div className={`cur-dot${gone ? ' gone' : ''}`} style={{ x, y }} aria-hidden="true" />
    </>
  );
}

function SkewOnScroll() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const v = useVelocity(scrollY);
  const smooth = useSpring(v, { stiffness: 60, damping: 22, mass: 0.8 });
  const skew = useTransform(smooth, [-3000, 0, 3000], [3.2, 0, -3.2], { clamp: true });
  const targets = useRef<HTMLElement[]>([]);

  useEffect(() => {
    targets.current = Array.from(document.querySelectorAll<HTMLElement>(SKEW));
    targets.current.forEach((el) => {
      el.style.willChange = 'transform';
      el.style.transformOrigin = '50% 50%';
    });
    return () => {
      targets.current.forEach((el) => {
        el.style.transform = '';
        el.style.willChange = '';
      });
    };
  }, [pathname]);

  useMotionValueEvent(skew, 'change', (s) => {
    const val = Math.abs(s) < 0.02 ? '' : `skewY(${s.toFixed(3)}deg)`;
    targets.current.forEach((el) => {
      el.style.transform = val;
    });
  });
  return null;
}

function Gauge() {
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.0005 });
  const pathRef = useRef<SVGPathElement>(null);
  const [len, setLen] = useState(0);
  const [vg, setVg] = useState('0.00');
  const dx = useMotionValue(0);
  const dy = useMotionValue(56);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (pathRef.current) setLen(pathRef.current.getTotalLength());
    // Shown only while the page moves, so it never sits over text at rest.
    let t = 0;
    const onScroll = () => {
      setShow(true);
      window.clearTimeout(t);
      t = window.setTimeout(() => setShow(false), 1100);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(t);
    };
  }, []);

  const offset = useTransform(p, (v) => len * (1 - v));
  useMotionValueEvent(p, 'change', (v) => {
    const path = pathRef.current;
    if (!path || !len) return;
    const pt = path.getPointAtLength(len * Math.min(1, Math.max(0, v)));
    dx.set(pt.x);
    dy.set(pt.y);
    setVg((v * VG_MAX).toFixed(2));
  });

  return (
    <div className={`gauge${show ? ' show' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 120 60">
        <path className="g-axis" d="M0 0 V56 H120" />
        <motion.path
          ref={pathRef}
          className="g-curve"
          d={CURVE}
          style={{ strokeDasharray: len || 1, strokeDashoffset: len ? offset : 0 }}
        />
        <motion.circle className="g-dot" r="2.6" style={{ cx: dx, cy: dy }} />
      </svg>
      <div className="g-row">
        <span>
          V<sub>G</sub> {vg} V
        </span>
        <span className="g-soft">I<sub>D</sub></span>
      </div>
    </div>
  );
}

/** Site-wide motion: pointer-led cursor and spotlight, scroll-speed lean on giant type, and an Id-Vg scroll gauge. */
export default function MotionLayer() {
  // The scroll lean follows the motion gate; the cursor and gauge are for mice only.
  const allowed = useMotionAllowed();
  const fine = useMedia('(hover: hover) and (pointer: fine)');
  const automated = useSyncExternalStore(noSubscribe, () => navigator.webdriver === true, () => true);
  return (
    <>
      {fine && !automated && <Cursor />}
      {allowed && <SkewOnScroll />}
      {fine && !automated && <Gauge />}
    </>
  );
}

const noSubscribe = () => () => {};
