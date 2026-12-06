'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ChevronDown, Phone } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { MAIN_NAV, type MainNavItem } from '@/data/navigation';
import { SITE_CONFIG } from '@/data/site';
import { trackEvent } from '@/lib/tracking';
import { cn } from '@/lib/cn';

function isActive(pathname: string, item: MainNavItem): boolean {
  if (pathname === item.href || pathname.startsWith(`${item.href}/`)) return true;
  return item.children?.some((child) => child.href === pathname) ?? false;
}

function DesktopNav({ pathname }: { pathname: string }) {
  return (
    <nav aria-label="Main navigation" className="hidden xl:block">
      <ul className="flex items-center gap-0.5">
        {MAIN_NAV.map((item) => {
          const active = isActive(pathname, item);
          const linkClasses = cn(
            'relative flex h-10 items-center gap-1 whitespace-nowrap rounded-full px-3.5 text-[0.9375rem] transition-colors duration-200',
            active ? 'text-gold-300' : 'text-ivory/75 hover:text-ivory'
          );

          if (!item.children) {
            return (
              <li key={item.href}>
                <Link href={item.href} className={linkClasses} aria-current={active ? 'page' : undefined}>
                  {item.label}
                </Link>
              </li>
            );
          }

          return (
            <li key={item.href} className="group relative">
              <Link href={item.href} className={linkClasses} aria-haspopup="true">
                {item.label}
                <ChevronDown className="size-3.5 opacity-60 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180" />
              </Link>
              <div className="invisible absolute left-1/2 top-full z-10 w-72 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <ul className="overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-[0_30px_60px_-20px_rgb(8_26_16/0.35)]">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        className={cn(
                          'flex items-center justify-between rounded-xl px-4 py-2.5 text-[0.9375rem] transition-colors hover:bg-paper',
                          pathname === child.href ? 'bg-paper font-medium text-brand-900' : 'text-body hover:text-brand-900'
                        )}
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                  {item.viewAllLabel && (
                    <li className="mt-1.5 border-t border-line pt-1.5">
                      <Link
                        href={item.href}
                        className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold text-gold-700 transition-colors hover:bg-gold-50"
                      >
                        {item.viewAllLabel}
                        <ArrowUpRight className="size-4" />
                      </Link>
                    </li>
                  )}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

interface MobileNavProps {
  open: boolean;
  pathname: string;
  onNavigate: () => void;
}

function MobileNav({ open, pathname, onNavigate }: MobileNavProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div
      id="mobile-nav"
      className={cn(
        'on-dark fixed inset-x-0 bottom-0 top-[var(--header-h)] z-[45] overflow-y-auto overscroll-contain bg-brand-950 transition-[opacity,visibility] duration-300 xl:hidden',
        open ? 'visible opacity-100' : 'invisible opacity-0'
      )}
    >
      <Container className="flex min-h-full flex-col pb-10 pt-4">
        <nav aria-label="Mobile navigation">
          <ul className="divide-y divide-white/10 border-b border-white/10">
            {[{ label: 'Home', href: '/' } as MainNavItem, ...MAIN_NAV].map((item, i) => {
              const active = item.href === '/' ? pathname === '/' : isActive(pathname, item);
              const isExpanded = expanded === item.href;

              return (
                <li
                  key={item.href}
                  className={cn('transition-[opacity,transform] duration-500', open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0')}
                  style={{ transitionDelay: open ? `${60 + i * 35}ms` : '0ms' }}
                >
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      className={cn(
                        'flex-1 py-3 font-display text-2xl leading-tight tracking-tight',
                        active ? 'text-gold-300' : 'text-ivory'
                      )}
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${item.label}`}
                        onClick={() => setExpanded(isExpanded ? null : item.href)}
                        className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 text-ivory/80"
                      >
                        <ChevronDown className={cn('size-4 transition-transform duration-300', isExpanded && 'rotate-180')} />
                      </button>
                    )}
                  </div>

                  {item.children && isExpanded && (
                    <ul className="grid grid-cols-2 gap-x-4 pb-5">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={onNavigate}
                            className="block py-2 text-[0.9375rem] text-ivory/65 hover:text-ivory"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                      {item.viewAllLabel && (
                        <li className="col-span-2 pt-2">
                          <Link
                            href={item.href}
                            onClick={onNavigate}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300"
                          >
                            {item.viewAllLabel} <ArrowUpRight className="size-4" />
                          </Link>
                        </li>
                      )}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-auto grid gap-3 pt-10 sm:grid-cols-2">
          <ButtonLink href="/monthly-meal-plans" onClick={onNavigate} variant="accent" size="lg" block>
            View meal plans
          </ButtonLink>
          <ButtonLink href={SITE_CONFIG.whatsappDefaultUrl} variant="outline-light" size="lg" block>
            <WhatsAppIcon className="size-4" /> Chat on WhatsApp
          </ButtonLink>
          <a href={SITE_CONFIG.phoneHref} className="mt-2 text-center text-sm text-ivory/60 sm:col-span-2">
            or call <span className="font-semibold text-ivory">{SITE_CONFIG.phoneDisplay}</span>
          </a>
        </div>
      </Container>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const updateHeader = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (y <= 120) setVisible(true);
      else if (y > lastScrollY + 6) setVisible(false);
      else if (y < lastScrollY - 6) setVisible(true);
      lastScrollY = y;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 80rem)');
    const onChange = () => desktop.matches && setMobileOpen(false);
    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <>
    <header
      className={cn(
        'sticky top-0 z-50 transition-[transform,background-color,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
        visible || mobileOpen ? 'translate-y-0' : '-translate-y-full',
        scrolled || mobileOpen
          ? 'border-b border-white/[0.06] bg-brand-950/90 shadow-[0_12px_40px_-20px_rgb(0_0_0/0.6)] backdrop-blur-xl backdrop-saturate-150'
          : 'border-b border-transparent bg-brand-950'
      )}
    >
      <Container className="flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Student's Mess — Home">
          <Image
            src="/images/logo.png"
            alt="Student's Mess"
            width={600}
            height={240}
            sizes="160px"
            priority
            className="h-9 w-auto sm:h-10 lg:h-11"
          />
        </Link>

        <DesktopNav pathname={pathname} />

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={SITE_CONFIG.phoneHref}
            onClick={() =>
              trackEvent({ eventType: 'phone_call', buttonLocation: 'navbar_phone', intentTag: 'Navbar Call Tap' })
            }
            aria-label={`Call us on ${SITE_CONFIG.phoneDisplay}`}
            className="inline-flex size-10 items-center justify-center rounded-full text-ivory/80 ring-1 ring-inset ring-white/15 transition-colors hover:text-ivory hover:ring-white/40 2xl:size-auto 2xl:gap-2 2xl:px-0 2xl:ring-0"
          >
            <Phone className="size-4" />
            <span className="hidden text-[0.9375rem] 2xl:inline">{SITE_CONFIG.phoneDisplay}</span>
          </a>
          <ButtonLink href="/monthly-meal-plans" variant="accent" size="sm" className="hidden sm:inline-flex">
            View meal plans
          </ButtonLink>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="relative inline-flex size-10 items-center justify-center rounded-full bg-white/[0.08] text-ivory transition-colors hover:bg-white/15 xl:hidden"
          >
            <span
              className={cn(
                'absolute h-[1.5px] w-4.5 bg-current transition-transform duration-300',
                mobileOpen ? 'rotate-45' : '-translate-y-[3.5px]'
              )}
            />
            <span
              className={cn(
                'absolute h-[1.5px] w-4.5 bg-current transition-transform duration-300',
                mobileOpen ? '-rotate-45' : 'translate-y-[3.5px]'
              )}
            />
          </button>
        </div>
      </Container>

    </header>
    <MobileNav open={mobileOpen} pathname={pathname} onNavigate={() => setMobileOpen(false)} />
    </>
  );
}
