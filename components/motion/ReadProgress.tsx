'use client';

import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

/** A thin ink bar across the top that fills as the article is read. */
export default function ReadProgress() {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const smooth = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  return <motion.div className="progress" style={{ scaleX: reduce ? scrollYProgress : smooth }} aria-hidden="true" />;
}
