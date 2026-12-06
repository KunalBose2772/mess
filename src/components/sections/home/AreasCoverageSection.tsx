import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ArrowLink } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { AREAS_LIST } from '@/data/areas';

export function AreasCoverageSection() {
  return (
    <Section id="areas-section" tone="ivory">
      <SectionHeader
        align="split"
        eyebrow="Where we deliver"
        title={
          <>
            Tiffin delivery across <em>15</em> Ranchi localities.
          </>
        }
        subtitle={
          <>
            From student hubs in Lalpur to offices on Main Road and homes in Morabadi, our{' '}
            <strong>tiffin delivery service</strong> reaches every major part of the city.
          </>
        }
        action={<ArrowLink href="/areas">All areas we serve</ArrowLink>}
      />

      <ul data-reveal className="grid grid-cols-2 gap-x-5 sm:gap-x-10 lg:grid-cols-3">
        {AREAS_LIST.map((area) => (
          <li key={area.slug} className="border-b border-line">
            <Link
              href={`/mess-and-tiffin-service-in-${area.slug}-ranchi`}
              className="group flex items-center justify-between gap-2 py-3 transition-colors sm:py-4"
            >
              <span className="font-display text-base text-brand-900 transition-colors group-hover:text-gold-700 sm:text-xl">
                {area.name}
              </span>
              <ArrowUpRight className="size-4 text-muted transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-700" />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
