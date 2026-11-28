'use client';

import { useEffect, useRef, useState } from 'react';

type Status = 'idle' | 'copied' | 'manual';

/** The email address with a Copy button that confirms at once. */
export default function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>('idle');
  const emailRef = useRef<HTMLAnchorElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const settle = (next: Status, ms: number) => {
    setStatus(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus('idle'), ms);
  };

  const legacyCopy = () => {
    let ok = false;
    try {
      const el = emailRef.current;
      if (el) {
        const range = document.createRange();
        range.selectNodeContents(el);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
        ok = document.execCommand('copy');
      }
    } catch {
      ok = false;
    }
    if (!ok) settle('manual', 3200);
  };

  const onCopy = () => {
    settle('copied', 2200);
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).catch(legacyCopy);
    } else {
      legacyCopy();
    }
  };

  const label = status === 'copied' ? 'Copied' : status === 'manual' ? 'Press Ctrl+C' : 'Copy';
  const live =
    status === 'copied' ? 'Email address copied' : status === 'manual' ? 'Email selected. Press Control C to copy.' : '';

  return (
    <>
      <p className="mail">
        <a ref={emailRef} className="email ul" href={`mailto:${email}`}>
          {email}
        </a>
        <button className={`copy${status !== 'idle' ? ' done' : ''}`} type="button" onClick={onCopy}>
          {label}
        </button>
      </p>
      <span className="sr" aria-live="polite">
        {live}
      </span>
    </>
  );
}
