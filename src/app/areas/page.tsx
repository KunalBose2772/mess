import Link from 'next/link';
import { ArrowUpRight, MapPin, Store, Truck } from 'lucide-react';
import { CtaBanner } from '@/components/ui/CtaBanner';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { AREAS_LIST } from '@/data/areas';
import { POLICY } from '@/data/pricing';
import { SITE_CONFIG, whatsappUrl } from '@/data/site';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: "Areas We Serve Across Ranchi | Student's Mess",
  description:
    'Home-style mess and tiffin service across 15 Ranchi localities, including Lalpur, Kanke, Doranda, Morabadi, Bariatu and Hindpiri. Pickup from Hindpiri or delivery for groups of 5+.',
  keywords:
    'tiffin service in ranchi areas, mess in ranchi locations, tiffin service lalpur, tiffin service kanke, tiffin service doranda, mess near me ranchi',
  path: '/areas',
});

export default function AreasIndexPage() {
  const areas = [...AREAS_LIST].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <>
      <PageHero
        eyebrow="Areas we serve"
        title={
          <>
            Home food across <em>{areas.length} Ranchi areas</em>.
          </>
        }
        breadcrumbs={[{ label: 'Areas We Serve' }]}
        subtitle="Pick up from our Hindpiri kitchen, or get it delivered to your hostel, PG, office or society when five or more of you sign up together."
      />

      <Section tone="ivory">
        <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:mb-10">
          <div className="flex gap-4 rounded-[1.25rem] border border-line bg-white p-4 sm:p-5">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold-500/10 text-gold-600">
              <Store className="size-5" />
            </span>
            <div>
              <h2 className="font-display text-lg text-brand-900">Pickup, for anyone</h2>
              <p className="mt-1 text-sm leading-snug text-soft">{POLICY.pickup}. Individual plans and takeaway.</p>
            </div>
          </div>
          <div className="flex gap-4 rounded-[1.25rem] border border-line bg-white p-4 sm:p-5">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold-500/10 text-gold-600">
              <Truck className="size-5" />
            </span>
            <div>
              <h2 className="font-display text-lg text-brand-900">Delivery, for groups of {POLICY.deliveryMinGroup}+</h2>
              <p className="mt-1 text-sm leading-snug text-soft">
                Same building or office? Sign up together and we deliver at a fixed time.
              </p>
            </div>
          </div>
        </div>

        <SectionHeader
          align="split"
          eyebrow="Choose your area"
          title={
            <>
              Find us <em>near you</em>.
            </>
          }
          subtitle="Each page has local landmarks, delivery details and answers to common questions."
          className="!mb-6"
        />

        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((area, i) => (
            <li key={area.slug} data-reveal style={{ ['--reveal-delay' as string]: `${(i % 3) * 60}ms` }}>
              <Link
                href={`/mess-and-tiffin-service-in-${area.slug}-ranchi`}
                className="group flex h-full items-start gap-3.5 rounded-[1.25rem] border border-line bg-white p-4 transition-colors hover:border-gold-500/60 sm:p-5"
              >
                <MapPin className="mt-1 size-4 shrink-0 text-gold-600" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-start justify-between gap-2">
                    <span className="font-display text-lg leading-snug text-brand-900">
                      {area.name}
                      {area.slug === 'hindpiri' && (
                        <span className="ml-2 inline-block rounded-full bg-gold-500/15 px-2 py-0.5 align-middle font-sans text-[0.6875rem] font-semibold text-gold-700">
                          Our kitchen
                        </span>
                      )}
                    </span>
                    <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-700" />
                  </span>
                  <span className="mt-1 block text-sm leading-snug text-soft">{area.landmarks}</span>
                  <span className="mt-2 block text-[0.8125rem] leading-snug text-muted">{area.focus}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner
        title={
          <>
            Don&apos;t see your area? <span>Just ask</span>.
          </>
        }
        subtitle="Pickup works from anywhere in Ranchi, and we often add delivery for new groups."
        primaryCta={{
          href: whatsappUrl("Hi, I'd like to check if you deliver to my area in Ranchi."),
          label: 'Check my area on WhatsApp',
        }}
        secondaryCta={{ href: SITE_CONFIG.phoneHref, label: `Call ${SITE_CONFIG.phoneDisplay}` }}
      />
    </>
  );
}
