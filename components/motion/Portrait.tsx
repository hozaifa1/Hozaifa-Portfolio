'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { animate, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ease, motionOn } from './gate';

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
  caption?: React.ReactNode;
  className?: string;
  /** Fade and lift in on load (hero only). */
  intro?: boolean;
};

/** A grayscale framed portrait that tilts a little toward the pointer. */
export default function Portrait({ src, alt, width, height, sizes, priority, caption, className = '', intro }: Props) {
  const reduce = useReducedMotion();
  const figRef = useRef<HTMLElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 180, damping: 20 });
  const sry = useSpring(ry, { stiffness: 180, damping: 20 });

  useEffect(() => {
    const el = figRef.current;
    if (!intro || !el || !motionOn()) return;
    try {
      animate(el, { opacity: [0, 1], y: [28, 0] }, { duration: 1.2, ease, delay: 0.2 });
    } catch {
      el.style.opacity = '1';
    }
  }, [intro]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 6);
    rx.set(-py * 6);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <figure ref={figRef} className={`portrait ${className}`} data-intro={intro ? '' : undefined}>
      <motion.div
        className="pt"
        style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} />
      </motion.div>
      {caption ? <figcaption className="p-cap label soft">{caption}</figcaption> : null}
    </figure>
  );
}
