import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from './Container';
import { Eyebrow } from './Eyebrow';

export interface Crumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  /** Trail after "Home". The last item is the current page. */
  breadcrumbs?: Crumb[];
  /** Extra content under the subtitle (post meta, actions). */
  children?: ReactNode;
  /** Photo shown at the right edge. Defaults to the signature thali. */
  image?: string;
  imageAlt?: string;
}

/** Inner-page hero: dark forest, editorial title, photo fading in from the right. */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  children,
  image = '/images/thali_top.png',
  imageAlt = '',
}: PageHeroProps) {
  return (
    <section className="on-dark grain relative isolate overflow-hidden bg-brand-950">
      {/* Photo, masked so it melts into the dark background */}
      <div
        aria-hidden={imageAlt ? undefined : true}
        className="absolute inset-y-0 right-0 -z-10 w-full opacity-35 [mask-image:linear-gradient(to_left,black_10%,transparent_75%)] md:w-[60%] md:opacity-70"
      >
        <Image src={image} alt={imageAlt} fill priority quality={55} sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_80%_at_0%_0%,rgb(196_151_58/0.14),transparent_60%)]"
      />

      <Container className="relative pb-10 pt-6 sm:pb-12 sm:pt-8 lg:pb-14 lg:pt-10">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 lg:mb-8">
            <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.8125rem] text-ivory/55">
              <li>
                <Link href="/" className="transition-colors hover:text-ivory">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((crumb, i) => {
                const isLast = i === breadcrumbs.length - 1;
                return (
                  <li key={crumb.label} className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="text-ivory/30">
                      /
                    </span>
                    {crumb.href && !isLast ? (
                      <Link href={crumb.href} className="transition-colors hover:text-ivory">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span aria-current={isLast ? 'page' : undefined} className="text-ivory/85">
                        {crumb.label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        <div className="max-w-3xl animate-rise">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="text-h1 text-ivory [&_span]:text-gold-300">{title}</h1>
          {subtitle && <p className="text-lead mt-4 max-w-2xl text-ivory/70">{subtitle}</p>}
          {children && <div className="mt-6">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
