'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, useVelocity } from 'framer-motion';
import { play } from './Reveal';
import { revealOnView, useMedia } from './gate';

type Props = {
  children: React.ReactNode;
  className?: string;
  as?: 'ol' | 'ul';
  /** Figures that rows may show (rows name one with data-img); others show an ink card from data-card-k / data-card-v. */
  images?: string[];
};

/**
 * Ruled rows where a figure (or an ink card) follows the cursor on fine pointers.
 * Rows are plain links rendered on the server; this only adds the hover layer and the rise-in.
 */
export default function FollowList({ children, className, as = 'ol', images = [] }: Props) {
  const listRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [on, setOn] = useState(false);
  const [left, setLeft] = useState(false);
  const [img, setImg] = useState<string | null>(null);
  const [card, setCard] = useState<{ k: string; v: string } | null>(null);
  // Figures load only where the hover layer can appear (fine pointers), so they open at once.
  const preload = useMedia('(hover: hover) and (pointer: fine)');

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 });
  const vx = useVelocity(sx);
  const rotate = useTransform(vx, (v) => Math.max(-8, Math.min(8, v / 120)));

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const items = Array.from(el.children).filter((c): c is HTMLElement => c instanceof HTMLElement);
    return revealOnView(el, items, (t) => play('rise', t));
  }, []);

  useEffect(() => {
    if (!on) return;
    const hide = () => setOn(false);
    window.addEventListener('scroll', hide, { passive: true });
    return () => window.removeEventListener('scroll', hide);
  }, [on]);


  const place = (cx: number, cy: number, jump: boolean) => {
    if (jump || reduce) {
      x.jump(cx);
      y.jump(cy);
      sx.jump(cx);
      sy.jump(cy);
    } else {
      x.set(cx);
      y.set(cy);
    }
    setLeft(cx > window.innerWidth * 0.58);
  };

  const onOver = (e: React.MouseEvent) => {
    if (!preload) return;
    const row = (e.target as Element).closest<HTMLElement>('[data-follow]');
    if (!row || !listRef.current?.contains(row)) return;
    const src = row.dataset.img;
    if (src) {
      setImg(src);
      setCard(null);
    } else {
      setCard({ k: row.dataset.cardK ?? '', v: row.dataset.cardV ?? '' });
    }
    place(e.clientX, e.clientY, !on);
    setOn(true);
  };

  const onMove = (e: React.MouseEvent) => {
    if (!on) return;
    place(e.clientX, e.clientY, false);
  };

  const Tag = as as 'ol';
  return (
    <>
      <Tag
        ref={listRef as React.RefObject<HTMLOListElement>}
        className={className}
        onMouseOver={onOver}
        onMouseMove={onMove}
        onMouseLeave={() => setOn(false)}
      >
        {children}
      </Tag>
      <motion.div
        className={`follow${on ? ' on' : ''}${left ? ' left' : ''}${card ? ' card' : ''}`}
        style={{ x: sx, y: sy, rotate: reduce ? 0 : rotate }}
        aria-hidden="true"
      >
        <div className="follow-in">
          {preload && images.map((src) => (
            <Image
              key={src}
              src={src}
              alt=""
              width={760}
              height={420}
              sizes="380px"
              loading="eager"
              className={`follow-img${img === src && !card ? ' cur' : ''}`}
            />
          ))}
          <div className="follow-card">
            <span className="fc-k">{card?.k}</span>
            <span className="fc-v">{card?.v}</span>
          </div>
        </div>
      </motion.div>
    </>
  );
}
