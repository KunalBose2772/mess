import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { ServiceItem } from '@/types';
import { ServiceIcon } from './ServiceIcon';

/** Compact, fully clickable service card used on the services index and related lists. */
export function ServiceLinkCard({ service, delay = 0 }: { service: ServiceItem; delay?: number }) {
  return (
    <li data-reveal style={{ ['--reveal-delay' as string]: `${delay}ms` }}>
      <Link
        href={`/services/${service.slug}`}
        className="group flex h-full min-h-[5.5rem] items-start gap-4 rounded-[1.25rem] border border-line bg-white p-4 transition-colors hover:border-gold-500/60 sm:p-5"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold-500/10 text-gold-600">
          <ServiceIcon name={service.icon} className="size-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-start justify-between gap-2">
            <span className="font-display text-[1.0625rem] leading-snug text-brand-900 sm:text-lg">
              {service.title.replace(/ in Ranchi$/, '')}
            </span>
            <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-700" />
          </span>
          <span className="mt-1 block text-sm leading-snug text-soft">{service.angle}</span>
        </span>
      </Link>
    </li>
  );
}
