import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';
import Reveal from '@/components/motion/Reveal';
import { publications } from '@/lib/academic';
import { SITE_URL, identity, personId, pageSocial } from '@/lib/seo';

const description =
  'Publications by S M Hozaifa Hossain: IJABC 2024 on nursing activity recognition, Social Network Analysis and Mining 2026 on Reddit polarization, and IEEE EDTM 2026 on metasurface inverse design.';

export const metadata: Metadata = {
  title: 'Publications',
  description,
  alternates: { canonical: '/publications' },
  ...pageSocial('/publications', 'Publications · S M Hozaifa Hossain', description),
};

const articles = {
  '@context': 'https://schema.org',
  '@graph': publications.map((pub) => ({
    '@type': 'ScholarlyArticle',
    '@id': `${SITE_URL}/publications#${pub.id}`,
    headline: pub.title,
    name: pub.title,
    datePublished: String(pub.year),
    author: pub.authors.map((name) =>
      name === identity.name ? { '@id': personId } : { '@type': 'Person', name },
    ),
    isPartOf: { '@type': 'Periodical', name: pub.venue },
    url: `${SITE_URL}/publications`,
  })),
};

export default function PublicationsPage() {
  return (
    <main id="main">
      <JsonLd data={articles} />
      <PageHead
        title="Publications"
        accent={<>by {identity.name}.</>}
        kicker="Publications · 2024 to 2026"
        kickerRight={identity.location}
        intro="Papers in activity recognition, social network analysis and nanophotonic device design, with co-authors from the University of Dhaka and beyond."
        meta={['Peer-reviewed', '2 journal articles', '1 conference paper']}
      />

      <section className="sec-tight" id="publications" aria-labelledby="cites-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="label" id="cites-h">
              Academic output: full citation list
            </h2>
            <span className="label soft">{String(publications.length).padStart(2, '0')}</span>
          </div>
          <Reveal className="entries">
            {publications.map((pub) => (
              <article key={pub.id} className="entry" id={pub.id}>
                <p className="label soft">
                  [{pub.id}] {pub.type} &middot; {pub.status} &middot; {pub.year}
                </p>
                <div className="entry-body">
                  <h2 className="entry-title">{pub.title}</h2>
                  <p className="soft cite-authors">
                    {pub.authors.map((name, i) => (
                      <span key={name}>
                        {i > 0 ? ', ' : ''}
                        {name === identity.name ? <strong>{name}</strong> : name}
                      </span>
                    ))}
                    .
                  </p>
                  <p className="soft">
                    <em>{pub.venue}</em>
                    {pub.venueDetail ? `, ${pub.venueDetail}` : ''}, {pub.year}.{pub.note ? ` ${pub.note}` : ''}
                  </p>
                  <p>{pub.summary}</p>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </section>
    </main>
  );
}
