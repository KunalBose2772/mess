'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { FOOTER_AREAS_LINKS, FOOTER_QUICK_LINKS, SERVICES_DROPDOWN } from '@/data/navigation';
import { SITE_CONFIG } from '@/data/site';

function FooterHeading({ children }: { children: ReactNode }) {
  return <h3 className="eyebrow !text-ivory/60">{children}</h3>;
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-block py-1 text-[0.9375rem] text-ivory/75 transition-colors duration-200 hover:text-ivory">
      {children}
    </Link>
  );
}

export function Footer() {
  const pathname = usePathname();
  const year = new Date().getFullYear();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="on-dark grain relative isolate overflow-hidden bg-brand-950 text-ivory/70">
      <Container className="relative">
        {/* Closing statement */}
        <div className="grid gap-6 border-b border-white/10 py-10 lg:grid-cols-12 lg:items-end lg:py-14">
          <div className="lg:col-span-7">
            <p className="font-display text-[clamp(1.875rem,1.3rem+2.4vw,3.25rem)] leading-[1.02] tracking-[-0.03em] text-ivory">
              Ghar jaisa khana,
              <br />
              <span className="serif-accent !text-gold-300">every single day.</span>
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2.5 whitespace-nowrap sm:flex sm:gap-3 lg:col-span-5 lg:justify-end">
            <a
              href={SITE_CONFIG.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gold-400 px-4 sm:px-7 font-semibold text-brand-950 transition-colors hover:bg-gold-300"
            >
              <WhatsAppIcon className="size-4" /> <span className="sm:hidden">WhatsApp</span><span className="hidden sm:inline">Order on WhatsApp</span>
            </a>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex h-12 items-center justify-center rounded-full px-4 text-[0.9375rem] font-semibold sm:px-7 sm:text-base text-ivory ring-1 ring-inset ring-white/20 transition-colors hover:bg-white/[0.06]"
            >
              {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-5 gap-y-8 py-10 sm:gap-x-8 lg:grid-cols-12 lg:py-12">
          <div className="col-span-2 lg:col-span-4">
            <Link href="/" className="inline-block" aria-label="Student's Mess — Home">
              <Image src="/images/logo.png" alt="Student's Mess" width={600} height={240} sizes="180px" className="h-14 w-auto" />
            </Link>
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-relaxed text-ivory/60">
              A family-run kitchen in Hindpiri, Ranchi, cooking fresh home-style meals for students, professionals, hostels
              and offices since 1999.
            </p>
            <address className="mt-4 text-[0.9375rem] leading-relaxed text-ivory/75">
              {SITE_CONFIG.address}
              <br />
              <a href={`mailto:${SITE_CONFIG.email}`} className="transition-colors hover:text-ivory">
                {SITE_CONFIG.email}
              </a>
            </address>
          </div>

          <nav aria-label="Explore" className="lg:col-span-2 lg:col-start-6">
            <FooterHeading>Explore</FooterHeading>
            <ul className="mt-3 space-y-0.5">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="lg:col-span-3">
            <FooterHeading>Services</FooterHeading>
            <ul className="mt-3 space-y-0.5">
              {SERVICES_DROPDOWN.map((link) => (
                <li key={link.href}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
              <li>
                <Link href="/services" className="inline-flex items-center gap-1 py-1 text-[0.9375rem] font-medium text-gold-300 hover:text-gold-200">
                  All services <ArrowUpRight className="size-4" />
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Areas we serve" className="col-span-2 sm:col-span-1 lg:col-span-2">
            <FooterHeading>Areas</FooterHeading>
            <ul className="mt-3 grid grid-cols-2 gap-x-5 gap-y-0.5 sm:block sm:space-y-0.5">
              {FOOTER_AREAS_LINKS.map((link) => (
                <li key={link.href}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
              <li>
                <Link href="/areas" className="inline-flex items-center gap-1 py-1 text-[0.9375rem] font-medium text-gold-300 hover:text-gold-200">
                  All 15 areas <ArrowUpRight className="size-4" />
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </Container>

      <div className="border-t border-white/10 pb-24 md:pb-0">
        <Container className="flex flex-col gap-3 py-5 text-[0.8125rem] text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} Student&apos;s Mess, Ranchi. Serving since 1999.
            <span className="mt-1 block sm:ml-3 sm:mt-0 sm:inline">FSSAI Reg. No. {SITE_CONFIG.fssaiNumber}</span>
          </p>
          <div className="flex items-center gap-5 [&_a]:inline-block [&_a]:py-2">
            <Link href="/privacy-policy" className="transition-colors hover:text-ivory">
              Privacy
            </Link>
            <Link href="/terms-of-service" className="transition-colors hover:text-ivory">
              Terms
            </Link>
            <a
              href={SITE_CONFIG.googleWriteReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ivory"
            >
              Review us on Google
            </a>
          </div>
        </Container>
      </div>
    </footer>
  );
}
