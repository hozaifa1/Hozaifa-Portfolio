import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';
import Rich from '@/components/Rich';
import ReadProgress from '@/components/motion/ReadProgress';
import { SITE_URL, identity, pageSocial, personId, websiteId } from '@/lib/seo';
import { getPost, posts, type InlinePart, type PostBlock } from '@/lib/writing';

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  const path = `/writing/${post.slug}`;
  const social = pageSocial(path, post.seoTitle, post.description, 'article');

  return {
    title: { absolute: post.seoTitle },
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: path },
    ...social,
    openGraph: {
      ...social.openGraph,
      type: 'article',
      publishedTime: post.datePublished,
      authors: [`${SITE_URL}/about`],
    },
  };
}

function Inline({ parts }: { parts: InlinePart[] }) {
  return (
    <>
      {parts.map((part, index) =>
        typeof part === 'string' ? (
          <span key={index}>
            <Rich text={part} />
          </span>
        ) : (
          <a key={index} href={part.href} target="_blank" rel="noopener noreferrer">
            {part.label}
          </a>
        ),
      )}
    </>
  );
}

function Block({ block }: { block: PostBlock }) {
  switch (block.type) {
    case 'h2':
      return (
        <h2>
          <Rich text={block.text} />
        </h2>
      );
    case 'p':
      return (
        <p>
          <Inline parts={block.parts} />
        </p>
      );
    case 'ul':
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>
              <Rich text={item} />
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol>
          {block.items.map((item) => (
            <li key={item}>
              <Rich text={item} />
            </li>
          ))}
        </ol>
      );
    case 'table':
      return (
        <div className="tbl" role="region" aria-label={block.label} tabIndex={0}>
          <table>
            <thead>
              <tr>
                {block.head.map((cell) => (
                  <th key={cell} scope="col">
                    <Rich text={cell} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join('|')}>
                  {row.map((cell, index) => (
                    <td key={`${index}-${cell}`}>
                      <Rich text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'figure':
      return (
        <figure className="fig">
          <div className="fig-frame">
            <Image src={block.src} width={block.width} height={block.height} alt={block.alt} sizes="(max-width: 768px) 100vw, 46rem" />
          </div>
          <figcaption className="cap">
            <Rich text={block.caption} />
          </figcaption>
        </figure>
      );
  }
}

export default async function WritingPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${SITE_URL}/writing/${post.slug}`;
  const author = { '@type': 'Person', '@id': personId, name: identity.name, url: SITE_URL };

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: post.title,
        description: post.description,
        url,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        isPartOf: { '@id': websiteId },
        datePublished: post.datePublished,
        dateModified: post.datePublished,
        author,
        publisher: author,
        image: `${SITE_URL}/opengraph-image`,
        inLanguage: 'en',
        keywords: post.keywords,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Writing', item: `${SITE_URL}/writing` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  return (
    <main id="main">
      <JsonLd data={schema} />
      <ReadProgress />
      <article>
        <PageHead
          className="article-head"
          title={post.title}
          kicker={
            <Link href="/writing">
              <span className="ul">Writing</span>
            </Link>
          }
          kickerRight="Post"
        >
          <p className="byline label soft">
            <span>
              By{' '}
              <Link href="/about">
                <span className="ul">{identity.name}</span>
              </Link>
            </span>
            <span>
              <time dateTime={post.datePublished}>{post.dateLabel}</time>
            </span>
          </p>
        </PageHead>

        <div className="sec-tight article-body">
          <div className="prose">
            <p className="article-lead">
              <Rich text={post.summary} />
            </p>
            {post.body.map((block, index) => (
              <Block key={index} block={block} />
            ))}
            <p className="author-note">
              <Link href="/about">{identity.name}</Link> {post.authorNote}
            </p>
            <p className="more label">
              <Link href="/writing">
                <span className="ul">&larr; All writing</span>
              </Link>
            </p>
          </div>
        </div>
      </article>
    </main>
  );
}
