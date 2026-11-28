import Link from 'next/link';
import { identity } from '@/lib/seo';
import CopyEmail from './CopyEmail';
import SayHello from './SayHello';

const profiles = [
  { href: identity.linkedin, label: 'LinkedIn' },
  { href: identity.scholar, label: 'Google Scholar' },
  { href: identity.orcid, label: 'ORCID' },
  { href: identity.github, label: 'GitHub' },
  { href: identity.facebook, label: 'Facebook', rel: 'me noopener noreferrer' },
];

const pages = [
  { href: '/research', label: 'Research' },
  { href: '/awards', label: 'Awards' },
  { href: '/publications', label: 'Publications' },
  { href: '/writing', label: 'Writing' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/about', label: 'About' },
];

/** The shared contact footer: Say hello, the email with a Copy button, and profile links. */
export default function ContactFooter() {
  return (
    <footer className="sec contact" id="contact" aria-labelledby="say-h">
      <div className="wrap">
        <SayHello />
        <CopyEmail email={identity.email} />
        <ul className="profiles label" aria-label="Profiles">
          {profiles.map((p) => (
            <li key={p.href}>
              <a href={p.href} target="_blank" rel={p.rel ?? 'noopener noreferrer'}>
                <span className="ul">{p.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="base label soft">
          <p>&copy; 2026 {identity.name} &middot; Dhaka</p>
          <nav aria-label="Site pages">
            <ul>
              {pages.map((p) => (
                <li key={p.href}>
                  <Link href={p.href}>
                    <span className="ul">{p.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
