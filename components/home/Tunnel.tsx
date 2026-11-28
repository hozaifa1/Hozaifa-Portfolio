'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useMotionAllowed } from '@/components/motion/gate';

type Segment = { text: string; em?: boolean };

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

function Word({ word, index, count, progress, live }: { word: string; index: number; count: number; progress: MotionValue<number>; live: boolean }) {
  const t = useTransform(progress, (p) => clamp01((clamp01(p) * (count + 4) - index - 1) / 3));
  const opacity = useTransform(t, (v) => 0.15 + 0.85 * v);
  const filter = useTransform(t, (v) => (v >= 1 ? 'none' : `blur(${(6 * (1 - v)).toFixed(2)}px)`));
  if (!live) return <span className="w">{word}</span>;
  return (
    <motion.span className="w" style={{ opacity, filter }}>
      {word}
    </motion.span>
  );
}

/**
 * The statement sits inside a grid tunnel whose walls tilt with scroll,
 * and its words sharpen one by one as it crosses the screen.
 */
export default function Tunnel({ segments, children }: { segments: Segment[]; children?: React.ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  // Scroll-linked styles attach only after hydration, so the server markup stays sharp and readable.
  const live = useMotionAllowed();

  const { scrollYProgress: wallP } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const { scrollYProgress: wordP } = useScroll({ target: statementRef, offset: ['start 0.9', 'end 0.55'] });
  const tilt = useTransform(wallP, (p) => 76 - 16 * Math.sin(Math.PI * clamp01(p)));
  const tiltR = useTransform(tilt, (v) => -v);
  const shift = useTransform(wallP, (p) => `${(clamp01(p) * 576).toFixed(1)}px 0`);
  const shiftR = useTransform(wallP, (p) => `${(-clamp01(p) * 576).toFixed(1)}px 0`);

  // Split each segment into words and spaces, numbering the words across the whole statement.
  const tokens: { text: string; n: number }[][] = [];
  let count = 0;
  for (const seg of segments) {
    const parts = seg.text.split(/(\s+)/).filter(Boolean);
    tokens.push(parts.map((text) => ({ text, n: /^\s+$/.test(text) ? -1 : count++ })));
  }

  const render = (parts: { text: string; n: number }[]) =>
    parts.map((part, i) =>
      part.n < 0 ? (
        part.text
      ) : (
        <Word key={`${part.n}-${i}`} word={part.text} index={part.n} count={count} progress={wordP} live={live} />
      ),
    );

  return (
    <section ref={sectionRef} className="tunnel bleed" id="about" aria-label="About">
      {live ? (
        <>
          <motion.div className="wall wall-l" aria-hidden="true" style={{ rotateY: tilt, backgroundPosition: shift }} />
          <motion.div className="wall wall-r" aria-hidden="true" style={{ rotateY: tiltR, backgroundPosition: shiftR }} />
        </>
      ) : (
        <>
          <div className="wall wall-l" aria-hidden="true" />
          <div className="wall wall-r" aria-hidden="true" />
        </>
      )}
      <div className="wrap t-in">
        <p ref={statementRef} className="statement">
          {segments.map((seg, i) =>
            seg.em ? <em key={i}>{render(tokens[i])}</em> : <span key={i}>{render(tokens[i])}</span>,
          )}
        </p>
        {children}
      </div>
    </section>
  );
}
