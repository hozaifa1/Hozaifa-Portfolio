'use client';

import { useEffect, useRef } from 'react';
import { animate, stagger } from 'framer-motion';
import { revealOnView, spring } from '@/components/motion/gate';

/** "Say hello": the letters bend in one by one as the footer arrives. */
export default function SayHello() {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const h = ref.current;
    if (!h) return;
    const chars = Array.from(h.querySelectorAll<HTMLElement>('.ch'));
    const hello = h.querySelector<HTMLElement>('.say-b-in');
    const targets = hello ? [...chars, hello] : chars;
    return revealOnView(
      h,
      targets,
      () => {
        const lift = chars[0] ? chars[0].offsetHeight * 0.3 : 60;
        animate(chars, { rotateX: [85, 0], y: [lift, 0] }, spring({ stiffness: 120, damping: 16, delay: stagger(0.07) }));
        animate(chars, { opacity: [0, 1] }, { duration: 0.4, ease: 'easeOut', delay: stagger(0.07) });
        if (hello) {
          animate(hello, { rotateX: [60, 0], y: [lift * 0.6, 0] }, spring({ delay: 0.28 }));
          animate(hello, { opacity: [0, 1] }, { duration: 0.5, ease: 'easeOut', delay: 0.28 });
        }
      },
      0.35,
    );
  }, []);

  return (
    <h2 ref={ref} className="say" id="say-h">
      <span className="sr">Say hello</span>
      <span className="say-a" aria-hidden="true">
        <span className="ch">S</span>
        <span className="ch">a</span>
        <span className="ch">y</span>
      </span>
      <span className="say-b" aria-hidden="true">
        <span className="say-b-in">hello</span>
      </span>
    </h2>
  );
}
