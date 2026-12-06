import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';

const LINKS = [
  { href: '/todays-menu', label: 'Today’s menu' },
  { href: '/monthly-meal-plans', label: 'Monthly plans' },
  { href: '/takeaway', label: 'Takeaway' },
  { href: '/areas', label: 'Areas we serve' },
  { href: '/contact', label: 'Contact' },
];

export default function NotFoundPage() {
  return (
    <Section tone="ivory">
      <div className="mx-auto max-w-xl text-center">
        <p className="font-display text-7xl italic leading-none text-gold-500 sm:text-8xl">404</p>
        <h1 className="text-h2 mt-4">
          This plate is <em>empty</em>.
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-[0.9375rem] text-soft">
          The page you&apos;re looking for has moved or doesn&apos;t exist. Here&apos;s where to find what you need.
        </p>
        <div className="mt-6 flex justify-center">
          <ButtonLink href="/" variant="primary" size="md">
            Back to home
          </ButtonLink>
        </div>
        <ul className="mt-8 flex flex-wrap justify-center gap-2">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-white px-4 text-sm font-semibold text-brand-900 transition-colors hover:border-gold-500/60"
              >
                {l.label} <ArrowRight className="size-3.5 text-gold-600" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
