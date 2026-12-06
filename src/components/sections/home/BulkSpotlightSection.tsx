import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { whatsappUrl } from '@/data/site';

const SEGMENTS = ['Corporate offices', 'Hostels & PGs', 'Coaching institutes', 'Hospitals', 'Poojas & family events'];

const STATS = [
  { value: '50–500+', label: 'plates per order' },
  { value: '2 runs', label: 'lunch and dinner, daily' },
  { value: 'Custom', label: 'menus, timings and billing' },
];

export function BulkSpotlightSection() {
  return (
    <section className="on-dark grain relative isolate overflow-hidden bg-brand-950">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[14rem] sm:min-h-[18rem] lg:order-2 lg:min-h-full">
          <Image
            src="/images/gallery_pack.png"
            alt="Sealed meal trays packed for a bulk order"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(8_26_16)_0%,transparent_45%)] lg:bg-[linear-gradient(90deg,rgb(8_26_16)_0%,transparent_35%)]" />
        </div>

        <Container className="section-y relative lg:!max-w-none lg:!pr-16 lg:pl-[max(var(--gutter),calc((100vw-var(--page-width))/2))]">
          <div data-reveal className="max-w-xl">
            <Eyebrow>Bulk & corporate</Eyebrow>
            <h2 className="text-h2">
              Feeding teams, hostels and events <em>at scale</em>.
            </h2>
            <p className="text-lead mt-4 text-ivory/70">
              Daily lunches for offices, meal supply for hostels and coaching batches, and catering for poojas and
              family functions — cooked fresh in our Hindpiri kitchen and dispatched hot across Ranchi.
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {SEGMENTS.map((s) => (
                <li key={s} className="rounded-full px-3.5 py-1.5 text-sm text-ivory/80 ring-1 ring-inset ring-white/15">
                  {s}
                </li>
              ))}
            </ul>

            <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              {STATS.map((s) => (
                <div key={s.label}>
                  <dd className="font-display text-2xl leading-none text-ivory sm:text-3xl">{s.value}</dd>
                  <dt className="mt-2 text-[0.8125rem] leading-snug text-ivory/55">{s.label}</dt>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/bulk-orders#quote-form" variant="accent" size="lg">
                Get a bulk quote <ArrowRight className="size-4" />
              </ButtonLink>
              <ButtonLink
                href={whatsappUrl("Hi, I'd like to discuss a bulk order / institutional meal supply")}
                variant="outline-light"
                size="lg"
              >
                <WhatsAppIcon className="size-4" /> Discuss on WhatsApp
              </ButtonLink>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
