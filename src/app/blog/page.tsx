import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CtaBanner } from '@/components/ui/CtaBanner';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Section';
import { BLOG_POSTS, blogCover } from '@/data/blog';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: "Blog | Home Food, Tiffin Guides & Student Life in Ranchi | Student's Mess",
  description:
    'Guides on home-style eating, monthly tiffin plans, office lunch catering and student life in Ranchi, from the Student’s Mess kitchen.',
  path: '/blog',
});

function Meta({ date, readTime }: { date: string; readTime: string }) {
  return (
    <p className="text-[0.8125rem] text-muted">
      {date} <span className="px-1 text-gold-500">·</span> {readTime}
    </p>
  );
}

export default function BlogIndexPage() {
  const [featured, ...rest] = BLOG_POSTS;

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title={
          <>
            Notes from <em>the kitchen</em>.
          </>
        }
        breadcrumbs={[{ label: 'Blog' }]}
        subtitle="Simple guides on eating well away from home, choosing a tiffin plan, and feeding a team, from a family kitchen cooking since 1999."
      />

      <Section tone="ivory">
        {featured && (
          <article
            data-reveal
            className="group relative mb-6 grid overflow-hidden rounded-[1.5rem] border border-line bg-white transition-colors hover:border-gold-500/60 lg:mb-8 lg:grid-cols-2"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-paper lg:aspect-auto lg:min-h-[20rem]">
              <Image
                src={blogCover(featured.slug)}
                alt=""
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center p-5 sm:p-8 lg:p-10">
              <p className="eyebrow">{featured.tagLabel ?? featured.category}</p>
              <h2 className="text-h2 mt-1">
                <Link href={`/blog/${featured.slug}`} className="after:absolute after:inset-0 group-hover:text-gold-700">
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-3 line-clamp-3 text-[0.9375rem] leading-relaxed text-copy">{featured.excerpt}</p>
              <div className="mt-4 flex items-center justify-between gap-4">
                <Meta date={featured.date} readTime={featured.readTime} />
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-900 group-hover:text-gold-700">
                  Read <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </article>
        )}

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {rest.map((post, i) => (
            <li key={post.slug} data-reveal style={{ ['--reveal-delay' as string]: `${i * 60}ms` }}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-line bg-white transition-colors hover:border-gold-500/60">
                <div className="relative aspect-[16/10] overflow-hidden bg-paper">
                  <Image
                    src={blogCover(post.slug)}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <p className="eyebrow !mb-1.5">{post.tagLabel ?? post.category}</p>
                  <h3 className="font-display text-lg leading-snug text-brand-900">
                    <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-gold-700">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-soft">{post.excerpt}</p>
                  <div className="mt-3">
                    <Meta date={post.date} readTime={post.readTime} />
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner
        title={
          <>
            Less reading, <span>more eating</span>.
          </>
        }
        subtitle="See today's menu, or start a monthly plan from ₹67 a meal."
        primaryCta={{ href: '/todays-menu', label: 'Today’s menu' }}
        secondaryCta={{ href: '/monthly-meal-plans', label: 'See monthly plans' }}
      />
    </>
  );
}
