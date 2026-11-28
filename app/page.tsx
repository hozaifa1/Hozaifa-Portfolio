import type { Metadata } from 'next';
import Link from 'next/link';
import Star from '@/components/Star';
import Bend from '@/components/motion/Bend';
import Fade from '@/components/motion/Fade';
import FollowList from '@/components/motion/FollowList';
import Parallax from '@/components/motion/Parallax';
import Portrait from '@/components/motion/Portrait';
import Reveal from '@/components/motion/Reveal';
import Ticker from '@/components/motion/Ticker';
import Tunnel from '@/components/home/Tunnel';
import { publications } from '@/lib/academic';
import { credentials, fields, paperCard, postFigure, selectedWork, statement } from '@/lib/home';
import { identity } from '@/lib/seo';
import { posts } from '@/lib/writing';

export const metadata: Metadata = {
  description: identity.oneLineBio,
  alternates: { canonical: '/' },
};

const shortDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

const heroLinks = [
  { href: identity.linkedin, label: 'LinkedIn' },
  { href: identity.scholar, label: 'Scholar' },
  { href: identity.github, label: 'GitHub' },
];

export default function Home() {
  const workImages = selectedWork.map((w) => w.img);
  const postImages = posts.map((p) => postFigure[p.slug]).filter(Boolean);

  return (
    <main id="main">
      {/* Hero: name block left, portrait right */}
      <section className="hero" aria-labelledby="name">
        <div className="wrap hero-in">
          <Parallax className="hero-name" factor={-0.06} narrow={-0.03}>
            <Fade as="p" className="intro">
              A <em>device researcher</em> building brain-inspired hardware.
            </Fade>
            <h1 className="name" id="name">
              <span className="sr">{identity.name}</span>
              <Bend className="ln-a" delay={0.1} hidden>
                S&nbsp;M
                <Star spin />
                Hozaifa
              </Bend>
              <Bend className="ln-b" delay={0.22} hidden>
                Hossain
              </Bend>
            </h1>
            <Fade as="ul" className="hero-links label" delay={0.55}>
              {heroLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer">
                    <span className="ul">{l.label}</span>
                  </a>
                </li>
              ))}
            </Fade>
          </Parallax>
          <Parallax factor={0.1}>
            <Portrait
              intro
              src={identity.imagePath}
              alt={`Portrait of ${identity.name}`}
              width={800}
              height={800}
              priority
              sizes="(max-width: 860px) 100vw, 420px"
              caption={
                <>
                  <span>{identity.name}</span>
                  <span>Dhaka</span>
                </>
              }
            />
          </Parallax>
        </div>
      </section>

      {/* Ticker: the fields, one thin ruled band */}
      <Ticker items={fields} label="Fields of work" />

      {/* Statement inside the grid tunnel */}
      <Tunnel segments={statement}>
        <p className="cred soft">
          {credentials.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </p>
      </Tunnel>

      {/* Selected work */}
      <section className="sec" id="work" aria-labelledby="work-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="label" id="work-h">
              Selected work
            </h2>
            <span className="label soft">{String(selectedWork.length).padStart(2, '0')}</span>
          </div>
          <FollowList className="rows w-list" images={workImages}>
            {selectedWork.map((w, i) => {
              const inner = (
                <>
                  <span className="w-idx label">{String(i + 1).padStart(2, '0')}</span>
                  <span className="w-title">
                    {w.title}
                    <span className="w-arr" aria-hidden="true">
                      {w.external ? '↗' : '→'}
                    </span>
                  </span>
                  <span className="w-meta">
                    <em>{w.award}</em>, {w.event}
                  </span>
                </>
              );
              return (
                <li key={w.href}>
                  {w.external ? (
                    <a className="w-row" href={w.href} target="_blank" rel="noopener noreferrer" data-follow="" data-img={w.img}>
                      {inner}
                    </a>
                  ) : (
                    <Link className="w-row" href={w.href} data-follow="" data-img={w.img}>
                      {inner}
                    </Link>
                  )}
                </li>
              );
            })}
          </FollowList>
          <p className="more label">
            <Link href="/research">
              <span className="ul">Full research overview &rarr;</span>
            </Link>
            <Link href="/portfolio">
              <span className="ul">All projects &rarr;</span>
            </Link>
          </p>
        </div>
      </section>

      {/* Recognition: ruled award tiles that flip in */}
      <section className="sec" id="recognition" aria-labelledby="rec-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="label" id="rec-h">
              Recognition
            </h2>
            <Link className="label" href="/awards">
              <span className="ul">All awards &rarr;</span>
            </Link>
          </div>
          <Reveal as="ul" className="tiles home" variant="flip">
            <li className="tile t-name">
              <p className="label soft">1st place &middot; 2026</p>
              <p className="t-big">Siemens EDA</p>
              <p className="t-det">HLS Hackathon 2026. 915&times; less energy per inference.</p>
              <Link
                className="tile-a"
                href="/writing/siemens-hls-hackathon-cnn-energy-915x"
                aria-label="Siemens EDA HLS Hackathon 2026, 1st place: read the write-up"
              />
            </li>
            <li className="tile t-hatch">
              <span className="glyph" aria-hidden="true">
                &mu;
              </span>
              <Link className="tile-a" href="/research#hls" aria-label="HLS accelerator research" />
            </li>
            <li className="tile t-name">
              <p className="label soft">Winner among the three &middot; 2026</p>
              <p className="t-big">IEEE EDS</p>
              <p className="t-det">TCAD Hackathon 2026. The first winner from Bangladesh.</p>
              <Link
                className="tile-a"
                href="/writing/ieee-eds-tcad-hackathon-gaa-nanowire"
                aria-label="IEEE EDS TCAD Hackathon 2026, winner: read the write-up"
              />
            </li>
            <li className="tile t-serif">
              <p className="label soft">Fellowship &middot; 2027</p>
              <p className="t-quote">
                CREST 2027 <em>Research Fellow</em>
              </p>
              <p className="t-det soft">Silicon River Bangladesh</p>
              <Link className="tile-a" href="/research#crest" aria-label="CREST 2027 Research Fellowship: see the research" />
            </li>
            <li className="tile t-wafer">
              <Link className="tile-a" href="/research#nanowire" aria-label="GAA nanowire device research" />
              <svg className="wafer" aria-hidden="true" viewBox="0 0 120 120" focusable="false">
                <defs>
                  <clipPath id="wafer-clip">
                    <circle cx="60" cy="60" r="46" />
                  </clipPath>
                </defs>
                <g fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke">
                  <circle cx="60" cy="60" r="46" strokeWidth="1.4" />
                  <path
                    clipPath="url(#wafer-clip)"
                    strokeWidth="1"
                    d="M10 30H110M10 45H110M10 60H110M10 75H110M10 90H110M30 10V110M45 10V110M60 10V110M75 10V110M90 10V110"
                  />
                  <path d="M52 110H68" strokeWidth="2.4" />
                </g>
              </svg>
            </li>
            <li className="tile t-name">
              <p className="label soft">Best-in-track &middot; 2026</p>
              <p className="t-big">Tesseract</p>
              <p className="t-det">Gradients through a TCAD solver.</p>
              <Link
                className="tile-a"
                href="/portfolio/differentiable-silicon"
                aria-label="Tesseract Hackathon 2026, best-in-track: see the case study"
              />
            </li>
            <li className="tile t-serif">
              <p className="label soft">Publications &middot; 2026</p>
              <p className="t-quote">
                Springer SNAM 2026 <em>&middot;</em> IEEE EDTM 2026
              </p>
              <p className="t-det soft">Stance data on Reddit, and inverse design of solar cell metasurfaces</p>
              <Link className="tile-a" href="/publications" aria-label="All publications" />
            </li>
            <li className="tile t-hatch t-hatch-b">
              <span className="glyph" aria-hidden="true">
                &nabla;
              </span>
              <Link className="tile-a" href="/portfolio/differentiable-silicon" aria-label="Differentiable Silicon case study" />
            </li>
          </Reveal>
        </div>
      </section>

      {/* Writing and papers */}
      <section className="sec" id="writing" aria-labelledby="writing-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="label" id="writing-h">
              Writing &amp; papers
            </h2>
            <span className="label soft">{String(posts.length + publications.length).padStart(2, '0')}</span>
          </div>
          <FollowList as="ul" className="rows p-list" images={postImages}>
            {posts.map((post) => (
              <li key={post.slug}>
                <Link className="p-row" href={`/writing/${post.slug}`} data-follow="" data-img={postFigure[post.slug]}>
                  <span className="label soft">Post &middot; {shortDate(post.datePublished)}</span>
                  <span className="p-title">{post.title}</span>
                  <span className="p-arr" aria-hidden="true">
                    &rarr;
                  </span>
                </Link>
              </li>
            ))}
            {publications.map((pub) => {
              const card = paperCard[pub.id];
              return (
                <li key={pub.id}>
                  <Link
                    className="p-row"
                    href={`/publications#${pub.id}`}
                    data-follow=""
                    data-card-k={card?.k ?? `Paper · ${pub.status}`}
                    data-card-v={card?.v ?? `${pub.year}`}
                  >
                    <span className="label soft">{card?.venue ?? `${pub.venue} · ${pub.year}`}</span>
                    <span className="p-title">{pub.title}</span>
                    <span className="p-arr" aria-hidden="true">
                      &rarr;
                    </span>
                  </Link>
                </li>
              );
            })}
          </FollowList>
          <p className="more label">
            <Link href="/writing">
              <span className="ul">All writing &rarr;</span>
            </Link>
            <Link href="/publications">
              <span className="ul">All publications &rarr;</span>
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
