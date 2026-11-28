import type { Metadata } from 'next';
import Image from 'next/image';
import PageHead from '@/components/PageHead';
import Reveal from '@/components/motion/Reveal';
import { awards } from '@/lib/academic';
import { identity, pageSocial } from '@/lib/seo';

const description =
  'Awards and recognition for S M Hozaifa Hossain: CREST 2027 Research Fellow, Siemens EDA HLS Hackathon 2026 1st place, IEEE EDS TCAD Hackathon 2026 winner, Tesseract 2026 Best-in-Track.';

export const metadata: Metadata = {
  title: 'Awards & recognition',
  description,
  alternates: { canonical: '/awards' },
  ...pageSocial('/awards', 'Awards & recognition · S M Hozaifa Hossain', description),
};

export default function AwardsPage() {
  return (
    <main id="main">
      <PageHead
        title="Awards"
        accent={<>&amp; recognition for {identity.name}.</>}
        kicker="Awards · 2025 to 2027"
        kickerRight={identity.location}
        intro="Five recognitions from 2025 to 2026, each with what was built and the numbers behind it."
        meta={['Honors', 'CREST 2027 Research Fellow', 'Siemens EDA HLS: 1st place', 'IEEE EDS TCAD: winner']}
      />

      <section className="sec-tight" aria-labelledby="index-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="label" id="index-h">
              Honors &amp; awards
            </h2>
            <span className="label soft">{String(awards.length).padStart(2, '0')}</span>
          </div>
          <Reveal as="ul" className="tiles t3" variant="flip">
            {awards.map((a) => (
              <li key={a.slug} className="tile">
                <p className="label soft">{a.shortDate}</p>
                <p className="t-big md">{a.organiser.split(' (')[0]}</p>
                <p className="t-det">{a.summary}</p>
                <a className="tile-a" href={`#${a.slug}`} aria-label={`${a.title}: details`} />
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="sec" id="awards" aria-labelledby="awards-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="label" id="awards-h">
              What have I won?
            </h2>
            <span className="label soft">Details</span>
          </div>
          <Reveal className="entries">
            {awards.map((award) => (
              <article key={award.slug} id={award.slug} className="entry">
                <p className="label soft">{award.date}</p>
                <div className="entry-body">
                  <h2 className="entry-title">{award.title}</h2>
                  <p className="label soft">{award.organiser}</p>
                  <p>{award.built}</p>
                  <ul className="facts">
                    {award.numbers.map((n, i) => (
                      <li key={n}>
                        <span className="label">{String(i + 1).padStart(2, '0')}</span>
                        <span>{n}</span>
                      </li>
                    ))}
                  </ul>
                  {award.sourceHref ? (
                    <p className="links label">
                      <a
                        href={award.sourceHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Source for ${award.title}: ${award.sourceLabel} (opens in a new tab)`}
                      >
                        <span className="ul">Source: {award.sourceLabel} &#8599;</span>
                      </a>
                    </p>
                  ) : null}
                  {award.image && award.sourceHref ? (
                    <a className="fig-frame" href={award.sourceHref} target="_blank" rel="noopener noreferrer">
                      <Image
                        src={award.image.src}
                        alt={award.image.alt}
                        width={award.image.width}
                        height={award.image.height}
                        sizes="(max-width: 760px) 100vw, 760px"
                      />
                    </a>
                  ) : null}
                  {award.href ? (
                    <p className="links label">
                      <a href={award.href} target="_blank" rel="noreferrer">
                        <span className="ul">{award.href.replace('https://', '')} &#8599;</span>
                      </a>
                    </p>
                  ) : null}
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </section>
    </main>
  );
}
