import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';
import Bend from '@/components/motion/Bend';
import FollowList from '@/components/motion/FollowList';
import Portrait from '@/components/motion/Portrait';
import Reveal from '@/components/motion/Reveal';
import { leadership } from '@/lib/academic';
import { paperCard } from '@/lib/home';
import { SITE_URL, identity, knowsAbout, personId, websiteId, pageSocial } from '@/lib/seo';
import { contactInfo, courses, publications, specialties } from '@/lib/site-content';

const description =
  'About S M Hozaifa Hossain: semiconductor device and neuromorphic hardware researcher, EEE graduate of the University of Dhaka, IT Consultant at Rahman Rahman Huq and CREST 2027 Research Fellow.';

export const metadata: Metadata = {
  title: 'About',
  description,
  alternates: { canonical: '/about' },
  ...pageSocial('/about', 'About · S M Hozaifa Hossain', description, 'profile'),
};

const profilePage = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${SITE_URL}/about#profile`,
  url: `${SITE_URL}/about`,
  name: `About ${identity.name}`,
  isPartOf: { '@id': websiteId },
  mainEntity: { '@id': personId },
};

const qa = [
  {
    q: 'Who am I?',
    a: 'I\'m a semiconductor device and neuromorphic hardware researcher from Dhaka, Bangladesh. I graduated in 2026 with a B.Sc. in Electrical and Electronic Engineering from the University of Dhaka (CGPA 3.72/4.00). Since September 2026 I\'ve worked as an IT Consultant at Rahman Rahman Huq (formerly KPMG Bangladesh). I\'m also a CREST 2027 Research Fellow at Silicon River Bangladesh. Earlier in 2026 I completed a separate contract as Web Design and Development Consultant for the firm\'s official site, rrh.com.bd.',
  },
  {
    q: 'What do I research?',
    a: 'I research ferroelectric gate-all-around transistors (FeFETs) as low-energy artificial synapses for neuromorphic computing. My work combines Synopsys Sentaurus TCAD device simulation, spiking neural networks and high-level synthesis. My thesis device reached a 5410x memory window, and a spiking network built on it classified ECG heartbeats at 83.04% accuracy.',
  },
  {
    q: 'What have I won?',
    a: 'I am a CREST 2027 Research Fellow, won first place at the Siemens EDA HLS Hackathon 2026, and was among the three winners of the IEEE EDS TCAD Hackathon 2026, the first winner from Bangladesh. I also took Best-in-Track at the Tesseract Hackathon 2026 and received an IEEE Humanitarian Technologies Board recognition in 2025.',
  },
  {
    q: 'Where did I study?',
    a: 'I studied Electrical and Electronic Engineering at the University of Dhaka, graduating in 2026 with a CGPA of 3.72 out of 4.00. My undergraduate thesis, defended in September 2026 under Dr. Mainul Hossain, modeled ferroelectric gate-all-around FETs for neuromorphic systems and implemented a spiking network on top of them.',
  },
];

const notes = [
  {
    h: 'Research lens',
    p: 'Neuromorphic devices, TCAD, photovoltaic optimization, and computer vision have shaped how I think about rigor, validation, and constraints.',
  },
  {
    h: 'Leadership',
    p: 'Chair of the IEEE SIGHT Student Branch at DU (2025), where I directed IEEE HTB Project 23-HTB-115 in rural schools. Treasurer of Optica Bangladesh Student Chapter, DU (2023 to present). Joint Secretary (Technical Affairs), Silicon River Student Branch Central Committee (2026 to 2027).',
  },
  {
    h: 'Practice',
    p: 'My favorite work lives where research discipline meets the realities of product delivery and user trust.',
  },
];

// The papers listed here map to lib/academic ids for the hover cards and anchors.
const paperIds = ['J2', 'C1', 'J1'];

export default function AboutPage() {
  return (
    <main id="main">
      <JsonLd data={profilePage} />
      <PageHead
        title="About"
        accent={identity.name}
        kicker="Profile · Research · Education"
        kickerRight={contactInfo.location}
        intro={
          <>
            I care about the <em>thinking behind the build</em> as much as the shipped surface.
          </>
        }
        meta={[
          'Research Fellow & IT Consultant',
          'IT Consultant, Rahman Rahman Huq',
          'University of Dhaka (EEE, 2026)',
          'CREST 2027, Silicon River Bangladesh',
        ]}
      />

      <section className="sec" aria-labelledby="context-h">
        <div className="wrap split">
          <div className="split-side">
            <Portrait
              className="headshot"
              src={identity.imagePath}
              alt={identity.name}
              width={800}
              height={800}
              sizes="(max-width: 860px) 100vw, 420px"
              caption={
                <>
                  <span>{identity.name}</span>
                  <span>Dhaka</span>
                </>
              }
            />
          </div>
          <div className="stack">
            <p className="label soft" id="context-h">
              A little more context
            </p>
            <h2 className="h2">
              <Bend trigger="view">Engineering that</Bend>
              <Bend trigger="view" delay={0.1}>
                stays close to reality.
              </Bend>
            </h2>
            <p className="lead">
              I&apos;m {identity.name}, a semiconductor device and neuromorphic hardware researcher. I graduated in
              Electrical and Electronic Engineering from the University of Dhaka in 2026, and I work across TCAD device
              simulation, spiking neural networks, AI systems, and software products.
            </p>
            <Reveal as="ul" className="tiles t3 short col1" variant="flip">
              {notes.map((n) => (
                <li key={n.h} className="tile">
                  <p className="label soft">{n.h}</p>
                  <p className="t-det">{n.p}</p>
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="sec" id="faq" aria-labelledby="faq-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="label" id="faq-h">
              In short
            </h2>
            <span className="label soft">{String(qa.length).padStart(2, '0')}</span>
          </div>
          <Reveal className="qa">
            {qa.map((item) => (
              <div key={item.q} className="qa-item">
                <h2 className="qa-q">{item.q}</h2>
                <div className="qa-a">
                  <p>{item.a}</p>
                  {item.q.startsWith('Who') ? (
                    <p>
                      Email <a href={`mailto:${identity.email}`}>{identity.email}</a>, phone{' '}
                      <a href={`tel:${contactInfo.phone}`}>+880 161 500 1456</a>,{' '}
                      <a href={identity.linkedin} target="_blank" rel="noreferrer">
                        LinkedIn
                      </a>
                      ,{' '}
                      <a href={identity.github} target="_blank" rel="noreferrer">
                        GitHub
                      </a>
                      ,{' '}
                      <a href={identity.facebook} target="_blank" rel="me noreferrer">
                        Facebook
                      </a>
                      .
                    </p>
                  ) : null}
                  {item.q.startsWith('What do') ? (
                    <p>
                      Expertise: {knowsAbout.join(', ')}. <Link href="/research">Read the research</Link>.
                    </p>
                  ) : null}
                  {item.q.startsWith('What have') ? (
                    <p>
                      <Link href="/awards">See all awards</Link>.
                    </p>
                  ) : null}
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="sec" id="specialties" aria-labelledby="spec-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="label" id="spec-h">
              My specialties
            </h2>
            <span className="label soft">{String(specialties.length).padStart(2, '0')}</span>
          </div>
          <Reveal as="ol" className="rows w-list sm">
            {specialties.map((s) => (
              <li key={s.letter}>
                <div className="w-row">
                  <span className="w-idx label">{s.letter}</span>
                  <span className="w-title">{s.name}</span>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="sec" id="publications" aria-labelledby="pubs-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="label" id="pubs-h">
              Research &amp; publications
            </h2>
            <Link className="label" href="/publications">
              <span className="ul">All publications &rarr;</span>
            </Link>
          </div>
          <FollowList as="ul" className="rows p-list">
            {publications.map((pub, i) => {
              const id = paperIds[i];
              const card = id ? paperCard[id] : undefined;
              return (
                <li key={pub.client}>
                  <Link
                    className="p-row"
                    href={id ? `/publications#${id}` : '/publications'}
                    data-follow=""
                    data-card-k={card?.k ?? `${pub.brand} · ${pub.brandMeta}`}
                    data-card-v={card?.v ?? pub.client}
                  >
                    <span className="label soft">
                      {pub.brand} &middot; {pub.brandMeta}
                    </span>
                    <span className="p-title">{pub.subtitle}</span>
                    <span className="p-arr" aria-hidden="true">
                      &rarr;
                    </span>
                    <span className="p-sum">{pub.titleLines.join(' ')}</span>
                  </Link>
                </li>
              );
            })}
          </FollowList>
        </div>
      </section>

      <section className="sec" id="principles" aria-labelledby="principles-h">
        <div className="wrap split">
          <div className="split-side">
            <p className="label soft" id="principles-h">
              The principles behind my practice
            </p>
          </div>
          <div className="stack">
            <p className="words">
              <span className="sr">Curious. Methodical. Accountable.</span>
              <Bend trigger="view" hidden>
                Curious.
              </Bend>
              <Bend trigger="view" delay={0.1} hidden>
                Methodical.
              </Bend>
              <Bend trigger="view" delay={0.2} hidden>
                Accountable.
              </Bend>
            </p>
            <div className="body-copy">
              <p>
                I like systems that explain themselves under pressure. That means inspectable metrics, plain-language
                interfaces, and enough structure that the next person can keep moving.
              </p>
              <p>
                My strongest work usually starts with careful listening, then narrows into models and software that can
                survive real people, real data, and real deadlines.
              </p>
            </div>
            <p className="links label">
              <a href={`mailto:${contactInfo.email}`}>
                <span className="ul">Start a conversation &rarr;</span>
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="sec" id="courses" aria-labelledby="courses-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="label" id="courses-h">
              Certifications &amp; courses
            </h2>
            <span className="label soft">{String(courses.length).padStart(2, '0')}</span>
          </div>
          <Reveal as="ul" className="rows p-list">
            {courses.map((c) => (
              <li key={c.name}>
                <a className="p-row" href={c.href} target="_blank" rel="noopener noreferrer">
                  <span className="label soft">
                    {c.provider} &middot; {c.tag}
                  </span>
                  <span className="p-title">{c.name}</span>
                  <span className="p-arr" aria-hidden="true">
                    &#8599;
                  </span>
                </a>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="sec" id="experience" aria-labelledby="exp-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="label" id="exp-h">
              Experience
            </h2>
            <span className="label soft">Work</span>
          </div>
          <Reveal as="ul" className="entries">
            <li className="entry">
              <p className="label soft">Rahman Rahman Huq</p>
              <div className="entry-body">
                <h3 className="entry-title">IT Consultant</h3>
                <p className="soft">Dhaka &middot; September 2026 to present &middot; formerly KPMG Bangladesh</p>
              </div>
            </li>
            <li className="entry">
              <p className="label soft">Rahman Rahman Huq</p>
              <div className="entry-body">
                <h3 className="entry-title">Web Design and Development Consultant (contract)</h3>
                <p className="soft">Dhaka &middot; 2026 &middot; completed &middot; formerly KPMG Bangladesh</p>
                <ul className="facts tagged">
                  <li>
                    <span>
                      Consultant for the design and development of the firm&apos;s official website, rrh.com.bd
                      (Next.js + Payload CMS)
                    </span>
                    <a className="label" href="https://rrh.com.bd" target="_blank" rel="noopener noreferrer">
                      <span className="ul">Website</span>
                    </a>
                  </li>
                  <li>
                    <span>Client-side technical lead; wrote the content seeding pipeline</span>
                    <span className="label">Lead</span>
                  </li>
                </ul>
              </div>
            </li>
          </Reveal>
        </div>
      </section>

      <section className="sec" id="education" aria-labelledby="edu-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="label" id="edu-h">
              Education
            </h2>
            <span className="label soft">Academic grounding</span>
          </div>
          <Reveal as="ul" className="entries">
            <li className="entry">
              <p className="label soft">University of Dhaka</p>
              <div className="entry-body">
                <h3 className="entry-title">B.Sc. in Electrical &amp; Electronic Engineering</h3>
                <p className="soft">Graduated 2026 &middot; CGPA 3.72 / 4.00</p>
                <ul className="facts tagged">
                  <li>
                    <span>IELTS Academic: 8.0 overall</span>
                    <span className="label">Test score</span>
                  </li>
                  <li>
                    <span>Thesis: Ferroelectric GAA FETs for neuromorphic systems</span>
                    <span className="label">Defended Sep 2026</span>
                  </li>
                  <li>
                    <span>Advisor: Dr. Mainul Hossain</span>
                    <span className="label">Research</span>
                  </li>
                  {leadership.map((item) => (
                    <li key={item.role}>
                      <span>{item.role}</span>
                      <span className="label">{item.period}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
