'use client';

import { useCallback, useSyncExternalStore } from 'react';
import { inView } from 'framer-motion';

/** True when the pre-paint script allowed motion (any real browser; automated browsers get the still version). */
export function motionOn() {
  if (typeof document === 'undefined') return false;
  return document.documentElement.classList.contains('motion');
}

export const ease = [0.22, 1, 0.36, 1] as const;

export function spring(extra: Record<string, unknown> = {}) {
  return { type: 'spring' as const, stiffness: 110, damping: 18, mass: 1, ...extra };
}

function clearStyles(targets: HTMLElement[]) {
  targets.forEach((t) => {
    t.style.opacity = '';
    t.style.transform = '';
  });
}

/**
 * Hide targets client-side only when the trigger starts below the fold, then play once it scrolls in.
 * Anything already on screen, or any failure, leaves the content visible.
 */
export function revealOnView(
  trigger: HTMLElement,
  targets: HTMLElement[],
  play: (targets: HTMLElement[]) => void,
  amount = 0.15,
) {
  if (!motionOn() || !targets.length) return () => {};
  if (trigger.getBoundingClientRect().top < window.innerHeight * 0.95) return () => {};

  let done = false;
  targets.forEach((t) => {
    t.style.opacity = '0';
  });
  const go = () => {
    if (done) return;
    done = true;
    try {
      play(targets);
    } catch {
      clearStyles(targets);
    }
  };
  const stop = inView(trigger, () => go(), { amount });
  const safety = window.setTimeout(() => {
    if (done) return;
    const r = trigger.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) {
      done = true;
      clearStyles(targets);
    }
  }, 2500);
  const onPrint = () => {
    done = true;
    clearStyles(targets);
  };
  window.addEventListener('beforeprint', onPrint);

  return () => {
    stop();
    window.clearTimeout(safety);
    window.removeEventListener('beforeprint', onPrint);
    if (!done) clearStyles(targets);
  };
}

const noSubscribe = () => () => {};

/** Client-only flag: false during server render and hydration, then the live value. */
export function useMotionAllowed() {
  return useSyncExternalStore(noSubscribe, motionOn, () => false);
}

/** Live media query match; false on the server. */
export function useMedia(query: string) {
  const subscribe = useCallback(
    (cb: () => void) => {
      const m = window.matchMedia(query);
      m.addEventListener('change', cb);
      return () => m.removeEventListener('change', cb);
    },
    [query],
  );
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}
