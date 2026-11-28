import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';
import FollowList from '@/components/motion/FollowList';
import { postFigure } from '@/lib/home';
import { SITE_URL, identity, pageSocial, personRef } from '@/lib/seo';
import { posts } from '@/lib/writing';

const description =
  'Writing by S M Hozaifa Hossain: first-hand technical write-ups on hardware design, high-level synthesis and semiconductor research.';

export const metadata: Metadata = {
  title: 'Writing',
  description,
  alternates: { canonical: '/writing' },
  ...pageSocial('/writing', 'Writing · S M Hozaifa Hossain', description),
};

const blogSchema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  '@id': `${SITE_URL}/writing#blog`,
  name: `Writing by ${identity.name}`,
  url: `${SITE_URL}/writing`,
  description,
  author: personRef,
  publisher: personRef,
  blogPost: posts.map((post) => ({
    '@type': 'BlogPosting',
    '@id': `${SITE_URL}/writing/${post.slug}#article`,
    headline: post.title,
    url: `${SITE_URL}/writing/${post.slug}`,
    datePublished: post.datePublished,
    author: personRef,
  })),
};

export default function WritingPage() {
  const images = posts.map((p) => postFigure[p.slug]).filter(Boolean);
  return (
    <main id="main">
      <JsonLd data={blogSchema} />
      <PageHead
        title="Writing"
        accent="Notes from the hardware I build."
        kicker="Writing"
        kickerRight={`${posts.length} posts`}
        intro="First-hand technical write-ups on hardware design, high-level synthesis and semiconductor research."
      />

      <section className="sec-tight" aria-labelledby="posts-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="label" id="posts-h">
              All posts
            </h2>
            <span className="label soft">{String(posts.length).padStart(2, '0')}</span>
          </div>
          <FollowList as="ul" className="rows p-list" images={images}>
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  className="p-row"
                  href={`/writing/${post.slug}`}
                  data-follow=""
                  data-img={postFigure[post.slug]}
                  data-card-k="Post"
                  data-card-v={post.dateLabel}
                >
                  <time className="label soft" dateTime={post.datePublished}>
                    {post.dateLabel}
                  </time>
                  <h2 className="p-title">{post.title}</h2>
                  <span className="p-arr" aria-hidden="true">
                    &rarr;
                  </span>
                  <span className="p-sum">{post.summary}</span>
                </Link>
              </li>
            ))}
          </FollowList>
        </div>
      </section>
    </main>
  );
}
