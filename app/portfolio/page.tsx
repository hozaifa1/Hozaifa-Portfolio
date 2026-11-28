import type { Metadata } from 'next';
import Link from 'next/link';
import PageHead from '@/components/PageHead';
import Bend from '@/components/motion/Bend';
import FollowList from '@/components/motion/FollowList';
import Ticker from '@/components/motion/Ticker';
import { projects } from '@/lib/data';
import { publicFileExists } from '@/lib/files';
import { pageSocial } from '@/lib/seo';
import { marqueeItems } from '@/lib/site-content';

const description =
  'Selected software and AI case studies by S M Hozaifa Hossain: differentiable TCAD research, open-source contributions, agentic AI and RAG systems, production ERP and LMS systems, and Android tools.';

export const metadata: Metadata = {
  title: 'Portfolio',
  description,
  alternates: { canonical: '/portfolio' },
  ...pageSocial('/portfolio', 'Portfolio · S M Hozaifa Hossain', description),
};

// Research figures stand in for projects that have no screenshot of their own.
const figureFor: Record<string, string> = {
  'differentiable-silicon': '/images/slides/differentiable-silicon-results.webp',
};

function projectFigure(project: (typeof projects)[number]) {
  const own = 'image' in project ? project.image : undefined;
  if (own && publicFileExists(own)) return own;
  return figureFor[project.id];
}

export default function PortfolioPage() {
  const rows = projects.map((p) => ({ ...p, figure: projectFigure(p) }));
  const images = rows.map((r) => r.figure).filter((s): s is string => Boolean(s));

  return (
    <main id="main">
      <PageHead
        title="Portfolio"
        accent="Selected builds"
        kicker="Selected work · full archive"
        kickerRight={`Portfolio index · ${projects.length} projects`}
        intro={
          <>
            Case studies from <em>research, AI systems and production software.</em>
          </>
        }
        meta={['Research and hardware', 'AI systems', 'Apps and web']}
      />

      <section className="sec-tight" id="work" aria-labelledby="work-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="label" id="work-h">
              Recent projects
            </h2>
            <span className="label soft">{String(projects.length).padStart(2, '0')}</span>
          </div>
          <FollowList className="rows w-list sm" images={images}>
            {rows.map((project, i) => (
              <li key={project.id}>
                <Link
                  className="w-row"
                  href={`/portfolio/${project.id}`}
                  data-follow=""
                  data-img={project.figure}
                  data-card-k={project.category}
                  data-card-v={project.status}
                >
                  <span className="w-idx label">{String(i + 1).padStart(2, '0')}</span>
                  <span className="w-title">
                    {project.title}
                    <span className="w-arr" aria-hidden="true">
                      &rarr;
                    </span>
                  </span>
                  <span className="w-meta">
                    <em>{project.client}</em>, {project.category} &middot; {project.status}
                  </span>
                </Link>
              </li>
            ))}
          </FollowList>
        </div>
      </section>

      <section className="sec" aria-labelledby="shape-h">
        <div className="wrap split">
          <div className="split-side">
            <p className="label soft" id="shape-h">
              How the archive is shaped
            </p>
          </div>
          <div className="stack">
            <h2 className="h2">
              <Bend trigger="view">Products,</Bend>
              <Bend trigger="view" delay={0.1}>
                models, and systems.
              </Bend>
            </h2>
            <p className="lead">
              The archive runs from research and hardware work (differentiable TCAD, open-source contributions to
              Tesseract), through AI systems (crack measurement, graded anomaly detection, retrieval over title
              documents), to production apps and web products.
            </p>
          </div>
        </div>
      </section>

      <Ticker items={marqueeItems} label="Tools and methods" />
    </main>
  );
}
