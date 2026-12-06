import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { JsonLd } from '@/components/ui/JsonLd';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Section';
import { BLOG_POSTS, blogCover, getBlogPostBySlug } from '@/data/blog';
import { LOWEST_PER_MEAL, POLICY, formatInr } from '@/data/pricing';
import { SITE_CONFIG, whatsappUrl } from '@/data/site';
import { buildMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return buildMetadata({
    title: `${post.title} | Student's Mess Blog`,
    description: post.excerpt ?? stripTags(post.content).slice(0, 160),
    path: `/blog/${slug}`,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const pageUrl = `${SITE_CONFIG.baseUrl}/blog/${slug}`;
  const cover = blogCover(slug);
  const more = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.baseUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_CONFIG.baseUrl}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: pageUrl },
    ],
  };

  const blogPostingSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt ?? stripTags(post.content).slice(0, 160),
    image: `${SITE_CONFIG.baseUrl}${cover}`,
    author: { '@type': 'Organization', name: post.author },
    publisher: {
      '@type': 'Organization',
      name: "Student's Mess",
      logo: { '@type': 'ImageObject', url: SITE_CONFIG.logoUrl },
    },
    datePublished: post.isoDate,
    mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={blogPostingSchema} />

      <PageHero
        eyebrow={post.tagLabel ?? post.category}
        title={post.title}
        breadcrumbs={[{ label: 'Blog', href: '/blog' }, { label: post.title }]}
        image={cover}
        subtitle={
          <>
            {post.author} <span className="px-1 text-gold-300">·</span> {post.date}{' '}
            <span className="px-1 text-gold-300">·</span> {post.readTime}
          </>
        }
      />

      <Section tone="ivory">
        <div className="mx-auto max-w-[42rem]">
          <article
            className="rich-text text-copy [&_a]:font-semibold [&_a]:text-brand-900 [&_a]:underline [&_a]:decoration-gold-300 [&_a]:underline-offset-4 [&_strong]:text-heading"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <aside className="on-dark mt-10 rounded-[1.5rem] bg-brand-900 p-5 sm:p-7">
            <p className="eyebrow">From the kitchen</p>
            <h2 className="mt-1 font-display text-2xl text-ivory">Home food, without the cooking.</h2>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-ivory/70">
              Monthly plans from {formatInr(LOWEST_PER_MEAL)} a meal. Pick up from Hindpiri, or get it delivered for
              groups of {POLICY.deliveryMinGroup}+.
            </p>
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <ButtonLink href="/monthly-meal-plans" variant="accent" size="md">
                See monthly plans
              </ButtonLink>
              <ButtonLink
                href={whatsappUrl(`Hi, I read "${post.title}" on your blog and I'd like to know about your meal plans.`)}
                variant="outline-light"
                size="md"
              >
                <WhatsAppIcon className="size-4" /> Ask on WhatsApp
              </ButtonLink>
            </div>
          </aside>

          <Link
            href="/blog"
            className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand-900 hover:text-gold-700"
          >
            <ArrowLeft className="size-4" /> All articles
          </Link>
        </div>
      </Section>

      <Section tone="paper" compact>
        <h2 className="text-h3 mb-5">Keep reading</h2>
        <ul className="grid gap-3 sm:grid-cols-3 sm:gap-4">
          {more.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/blog/${p.slug}`}
                className="group flex h-full gap-3.5 rounded-[1.25rem] border border-line bg-white p-3 transition-colors hover:border-gold-500/60"
              >
                <span className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-paper">
                  <Image src={blogCover(p.slug)} alt="" fill sizes="80px" className="object-cover" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[1.0625rem] leading-snug text-brand-900 group-hover:text-gold-700">
                    {p.title}
                  </span>
                  <span className="mt-1 inline-flex items-center gap-1 text-[0.8125rem] text-muted">
                    {p.readTime} <ArrowRight className="size-3" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
