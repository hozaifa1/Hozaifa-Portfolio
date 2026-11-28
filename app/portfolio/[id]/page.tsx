import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHead from '@/components/PageHead';
import Reveal from '@/components/motion/Reveal';
import { projects } from '@/lib/data';
import { publicFileExists } from '@/lib/files';
import { pageSocial } from '@/lib/seo';
import { contactInfo } from '@/lib/site-content';

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) return {};
  const title = `${project.title} (${project.client})`;
  return {
    title,
    description: project.description,
    alternates: { canonical: `/portfolio/${project.id}` },
    ...pageSocial(`/portfolio/${project.id}`, `${title} · S M Hozaifa Hossain`, project.description, 'article'),
  };
}

const erpFeatures = [
  { name: 'Live Production Cockpit', provider: 'Realtime output visibility', tag: 'OPS' },
  { name: 'Precision Loss Tracking', provider: 'Waste and mixed fabric control', tag: 'QA' },
  { name: "The 'Mega-Timeline'", provider: 'Chronological audit story', tag: 'LOG' },
  { name: 'True-Finish Progress', provider: 'Shipment honesty layer', tag: 'FIN' },
  { name: "Centralized Order 'Brain'", provider: 'Docs and order context together', tag: 'DOC' },
  { name: 'Financial Control', provider: 'LCs, invoices, reporting', tag: 'FIN' },
];

const lmsFeatures = [
  { name: 'Multi-Program Coverage', provider: 'Academic model breadth', tag: 'EDU' },
  { name: 'Official Syllabi Integration', provider: 'Source-aligned curriculum data', tag: 'SYNC' },
  { name: 'Exam & Result Automation', provider: 'Assessment workflow engine', tag: 'EXAM' },
  { name: 'Major-Aware Result Entry', provider: 'Mismatch prevention layer', tag: 'QA' },
  { name: 'Biometric Integration', provider: 'Attendance sync for 500+ students', tag: 'ID' },
  { name: 'Academic Payment Processing', provider: 'Finance and release automation', tag: 'PAY' },
];

const projectScreens: Record<string, { src: string; title: string; description: string }[]> = {
  'prova-erp': [
    {
      src: '/projects/erp/erp-dashboard.jpg',
      title: 'Dashboard & control layer',
      description: 'A production cockpit with top-level metrics and fast status visibility.',
    },
    {
      src: '/projects/erp/erp-local-orders.jpg',
      title: 'Local order tracking',
      description: 'Floor-level progress and shipment-sensitive operational context.',
    },
    {
      src: '/projects/erp/erp-samples.jpg',
      title: 'Sample workflow',
      description: 'Sampling, approval states, and document coordination in one place.',
    },
  ],
  'igmis-lms': [
    {
      src: '/projects/lms/home.jpg',
      title: 'Academic dashboard',
      description: 'A single front door for program-level visibility and quick actions.',
    },
    {
      src: '/projects/lms/students.jpg',
      title: 'Student directory',
      description: 'Course and major-aware student management with clearer records.',
    },
    {
      src: '/projects/lms/attendance.jpg',
      title: 'Attendance tracking',
      description: 'Biometric attendance integration surfaced in a usable interface.',
    },
    {
      src: '/projects/lms/results.jpg',
      title: 'Results console',
      description: 'Result management designed to reduce mismatches and manual overhead.',
    },
    {
      src: '/projects/lms/reportcard.jpg',
      title: 'Report card preview',
      description: 'Output views shaped for review, export, and institutional workflows.',
    },
  ],
};

/** "solverCalls" -> "solver calls" */
function humanize(key: string) {
  return key.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase();
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);

  if (!project) {
    notFound();
  }

  const features =
    project.id === 'prova-erp' ? erpFeatures : project.id === 'igmis-lms' ? lmsFeatures : [];

  const screens = (
    projectScreens[project.id] ??
    (project.image
      ? [
          {
            src: project.image,
            title: project.title,
            description: project.description,
          },
        ]
      : [])
  ).filter((screen) => publicFileExists(screen.src));

  const index = projects.findIndex((item) => item.id === project.id);
  const next = projects[(index + 1) % projects.length];

  return (
    <main id="main">
      <PageHead
        title={project.title}
        accent={project.client}
        kicker={
          <>
            <Link href="/portfolio">
              <span className="ul">Portfolio</span>
            </Link>{' '}
            &middot; Case study
          </>
        }
        kickerRight={`${project.category} · Detailed breakdown`}
        meta={['Case study', project.category, project.status, contactInfo.location]}
      />

      <section className="sec-tight" aria-labelledby="overview-h">
        <div className="wrap split">
          <div className="split-side">
            <p className="label soft" id="overview-h">
              Project overview
            </p>
            <p className="label">Why this build mattered.</p>
          </div>
          <div className="stack">
            <p className="lead">{project.description}</p>
            <ul className="links label">
              <li>
                <Link href="/portfolio">
                  <span className="ul">&larr; Back to archive</span>
                </Link>
              </li>
              {project.github ? (
                <li>
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <span className="ul">View source &#8599;</span>
                  </a>
                </li>
              ) : null}
              {project.live ? (
                <li>
                  <a href={project.live} target="_blank" rel="noopener noreferrer">
                    <span className="ul">Live demo &#8599;</span>
                  </a>
                </li>
              ) : null}
              {project.links?.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    <span className="ul">{link.label} &#8599;</span>
                  </a>
                </li>
              ))}
            </ul>
            <div>
              <p className="label soft">Snapshot</p>
              <p className="body-copy snapshot">
                {project.client} / {project.status} / {project.tech.slice(0, 3).join(', ')}
              </p>
              <Reveal as="ul" className="facts" aria-label="Stack">
                {project.tech.map((tech, i) => (
                  <li key={tech}>
                    <span className="label">{String(i + 1).padStart(2, '0')}</span>
                    <span>{tech}</span>
                  </li>
                ))}
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="sec-tight" aria-labelledby="impact-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="label" id="impact-h">
              Impact
            </h2>
            <span className="label soft">{String(Object.keys(project.impact).length).padStart(2, '0')}</span>
          </div>
          <Reveal as="ul" className="tiles t3 short" variant="flip">
            {Object.entries(project.impact).map(([key, value]) => (
              <li key={key} className="tile">
                <p className="label soft">{humanize(key)}</p>
                <p className="t-big md">{value}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {screens.length > 0 ? (
        <section className="sec" aria-labelledby="screens-h">
          <div className="wrap">
            <div className="sec-head">
              <h2 className="label" id="screens-h">
                System views: screens and surfaces
              </h2>
              <span className="label soft">{String(screens.length).padStart(2, '0')}</span>
            </div>
            <Reveal className="screens">
              {screens.map((screen) => (
                <figure key={screen.src} className="fig">
                  <div className="fig-frame cover">
                    <Image src={screen.src} alt={screen.title} fill sizes="(max-width: 760px) 100vw, 560px" />
                  </div>
                  <figcaption>
                    <strong>{screen.title}</strong>
                    <p>{screen.description}</p>
                  </figcaption>
                </figure>
              ))}
            </Reveal>
          </div>
        </section>
      ) : null}

      <section className="sec" aria-labelledby="features-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="label" id="features-h">
              What shipped inside: key features and modules
            </h2>
            <span className="label soft">
              {String(features.length || project.highlights.length).padStart(2, '0')}
            </span>
          </div>
          <p className="lead sec-lead">The architecture, workflow and results that made this project useful.</p>
          {features.length > 0 ? (
            <Reveal as="ul" className="rows p-list">
              {features.map((feature, i) => (
                <li key={feature.name}>
                  <div className="p-row">
                    <span className="label soft">
                      {String.fromCharCode(65 + i)} &middot; {feature.tag}
                    </span>
                    <span className="p-title">{feature.name}</span>
                    <span className="p-sum">{feature.provider}</span>
                  </div>
                </li>
              ))}
            </Reveal>
          ) : (
            <Reveal as="ul" className="tiles t3 short" variant="flip">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="tile">
                  <p className="label soft">Highlight</p>
                  <p className="t-det">{highlight}</p>
                </li>
              ))}
            </Reveal>
          )}
        </div>
      </section>

      <section className="sec" aria-labelledby="notes-h">
        <div className="wrap split">
          <div className="split-side">
            <p className="label soft" id="notes-h">
              Delivery summary: build notes
            </p>
            <p className="label">Project essentials</p>
          </div>
          <div className="stack">
            <h2 className="h2-serif">{project.title}</h2>
            <p className="label soft">
              {project.client} &middot; {project.status} &middot; {project.category}
            </p>
            <Reveal as="ol" className="facts">
              {project.highlights.map((highlight, i) => (
                <li key={highlight}>
                  <span className="label">{String(i + 1).padStart(2, '0')}</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </Reveal>
            <p className="more label">
              <Link href={`/portfolio/${next.id}`}>
                <span className="ul">Next: {next.title} &rarr;</span>
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
