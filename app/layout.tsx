import type { Metadata, Viewport } from 'next';
import { Newsreader, Sofia_Sans_Extra_Condensed, Spline_Sans_Mono } from 'next/font/google';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import MotionLayer from '@/components/motion/MotionLayer';
import ContactFooter from '@/components/footer/ContactFooter';
import JsonLd from '@/components/JsonLd';
import {
  SITE_URL,
  awardStrings,
  identity,
  keywords,
  knowsAbout,
  personId,
  sameAs,
  websiteId,
} from '@/lib/seo';

const display = Sofia_Sans_Extra_Condensed({
  subsets: ['latin'],
  weight: ['800', '900'],
  variable: '--font-display',
  display: 'swap',
});

const serif = Newsreader({
  subsets: ['latin'],
  weight: 'variable',
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-serif',
  display: 'swap',
});

const mono = Spline_Sans_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

// Runs before first paint: motion start states apply only when motion is allowed,
// so the page reads fine with scripts off or reduced motion on.
// Motion always plays (by the site owner's choice); only automated browsers get the still version.
const motionGate = `try{if(!navigator.webdriver)document.documentElement.classList.add('motion')}catch(e){}`;

export const viewport: Viewport = {
  themeColor: '#f2f1ec',
  colorScheme: 'light',
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'S M Hozaifa Hossain · Semiconductor & Neuromorphic Hardware Researcher',
    template: '%s · S M Hozaifa Hossain',
  },
  description: identity.oneLineBio,
  alternates: { canonical: '/' },
  authors: [{ name: identity.name, url: SITE_URL }],
  creator: identity.name,
  keywords,
  openGraph: {
    type: 'profile',
    siteName: identity.name,
    locale: 'en_US',
    url: SITE_URL,
    title: 'S M Hozaifa Hossain · Semiconductor & Neuromorphic Hardware Researcher',
    description: identity.oneLineBio,
    firstName: 'Hozaifa',
    lastName: 'Hossain',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'S M Hozaifa Hossain · Semiconductor & Neuromorphic Hardware Researcher',
    description: identity.oneLineBio,
  },
};

const graph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': personId,
      name: identity.name,
      alternateName: identity.alternateName,
      url: SITE_URL,
      image: identity.image,
      description: identity.bio,
      jobTitle: identity.jobTitle,
      worksFor: {
        '@type': 'Organization',
        name: identity.employerName,
        alternateName: 'KPMG Bangladesh (former name)',
        url: identity.employerUrl,
      },
      affiliation: { '@type': 'Organization', name: 'Silicon River Bangladesh' },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'University of Dhaka',
        url: 'https://www.du.ac.bd',
      },
      award: awardStrings,
      knowsAbout,
      email: `mailto:${identity.email}`,
      address: { '@type': 'PostalAddress', addressLocality: 'Dhaka', addressCountry: 'BD' },
      sameAs,
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: identity.name,
      url: SITE_URL,
      publisher: { '@id': personId },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${serif.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionGate }} />
      </head>
      <body>
        <JsonLd data={graph} />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <MotionLayer />
        <div className="site" id="site">
          {children}
          <ContactFooter />
        </div>
      </body>
    </html>
  );
}
