'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { animate, stagger } from 'framer-motion';
import { motionOn, spring } from './motion/gate';
import { identity } from '@/lib/seo';

const routes = [
  { href: '/portfolio', label: 'Work' },
  { href: '/research', label: 'Research' },
  { href: '/awards', label: 'Awards' },
  { href: '/publications', label: 'Publications' },
  { href: '/writing', label: 'Writing' },
  { href: '/about', label: 'About' },
];

function setPageLock(open: boolean) {
  document.documentElement.classList.toggle('locked', open);
  const site = document.getElementById('site');
  if (site) site.inert = open;
}

/** Thin ruled bar with the monogram and a Menu cell. Hides on scroll down, returns on scroll up. */
export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [tuck, setTuck] = useState(false);
  const hdrRef = useRef<HTMLElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const openRef = useRef(false);

  const close = useCallback((restoreFocus: boolean) => {
    // Unlock the page in the same tick so a link's own scroll or navigation is never blocked.
    setPageLock(false);
    openRef.current = false;
    setOpen(false);
    if (restoreFocus) btnRef.current?.focus({ preventScroll: true });
  }, []);

  const toggle = () => {
    if (openRef.current) {
      close(true);
      return;
    }
    openRef.current = true;
    setPageLock(true);
    setTuck(false);
    setOpen(true);
  };

  // Focus the first link and stagger the links in when the overlay opens.
  useEffect(() => {
    if (!open) return;
    const links = Array.from(listRef.current?.querySelectorAll('a') ?? []);
    links[0]?.focus({ preventScroll: true });
    if (motionOn() && links.length) {
      try {
        animate(links, { y: [36, 0] }, spring({ stiffness: 260, damping: 26, delay: stagger(0.035) }));
      } catch {
        /* links stay in place */
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close(true);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, close]);

  // Release the page lock if the header ever unmounts while open.
  useEffect(() => () => setPageLock(false), []);

  // Tuck the bar away while scrolling down; bring it back on the way up.
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const focused = hdrRef.current?.contains(document.activeElement);
        if (openRef.current || focused || y < 80 || y < lastY - 4) setTuck(false);
        else if (y > lastY + 4) setTuck(true);
        lastY = y;
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        ref={hdrRef}
        className={`hdr${tuck && !open ? ' tuck' : ''}${open ? ' open' : ''}`}
        onFocus={() => setTuck(false)}
      >
        <div className="wrap">
          <Link
            className="cell mono-mark"
            href="/"
            aria-label={`${identity.name}, home`}
            onClick={() => open && close(false)}
          >
            SMH
          </Link>
          <button
            ref={btnRef}
            className="cell menu-btn"
            type="button"
            aria-expanded={open}
            aria-controls="overlay"
            onClick={toggle}
          >
            <span>{open ? 'Close' : 'Menu'}</span>
            <span className="bars" aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="overlay" id="overlay" hidden={!open}>
        <nav className="wrap" aria-label="Main">
          <ul className="ov-list" ref={listRef}>
            {routes.map((r, i) => (
              <li key={r.href}>
                <Link
                  href={r.href}
                  aria-current={isCurrent(r.href) ? 'page' : undefined}
                  onClick={() => close(false)}
                >
                  <span className="n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="t">{r.label}</span>
                </Link>
              </li>
            ))}
            <li>
              <a href="#contact" onClick={() => close(false)}>
                <span className="n">{String(routes.length + 1).padStart(2, '0')}</span>
                <span className="t">Contact</span>
              </a>
            </li>
          </ul>
          <a className="ov-mail ul" href={`mailto:${identity.email}`} onClick={() => close(false)}>
            {identity.email}
          </a>
        </nav>
      </div>
    </>
  );
}
