import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { StepCard } from '@/components/ui/Card';
import { ButtonLink } from '@/components/ui/Button';
import { CtaBanner } from '@/components/ui/CtaBanner';
import { NonVegBadgeIcon, VegBadgeIcon, WhatsAppIcon } from '@/components/ui/Icons';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { LOWEST_PER_MEAL, LOWEST_PLATE, MEAL_TIMES, PLATES, formatInr, type Plate } from '@/data/pricing';
import { SITE_CONFIG, whatsappUrl } from '@/data/site';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: "Takeaway Thali & Lunch Box in Ranchi | Student's Mess",
  description: `Hot takeaway thalis and lunch boxes in Hindpiri, Ranchi from ${formatInr(LOWEST_PLATE)}: veg thali, paneer thali, dal bhaat chokha, egg, fish and chicken curry, chicken biryani. Order ahead on WhatsApp.`,
  keywords:
    'lunch box ranchi, lunchbox ranchi, lunch box meals near me, takeaway thali ranchi, lunch service, mess khana, tiffin service in ranchi',
  path: '/takeaway',
});

function PlateRow({ plate }: { plate: Plate }) {
  const msg = `Hi Student's Mess, I'd like to order a ${plate.name} (${formatInr(plate.price)}) for takeaway.`;
  return (
    <li className="flex gap-4 py-4 first:pt-0 last:pb-0">
      <span className="mt-1.5 shrink-0">
        {plate.diet === 'veg' ? <VegBadgeIcon size={14} /> : <NonVegBadgeIcon size={14} />}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-lg leading-snug text-brand-900">{plate.name}</h3>
          <span className="shrink-0 font-display text-xl text-brand-900">{formatInr(plate.price)}</span>
        </div>
        <p className="mt-1 text-sm leading-relaxed text-soft">{plate.items.join(' · ')}</p>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
          {plate.badge && <span className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-700">{plate.badge}</span>}
          <a
            href={whatsappUrl(msg)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-brand-900 hover:text-gold-700"
          >
            Order <ArrowRight className="size-3.5" />
          </a>
        </div>
      </div>
    </li>
  );
}

export default function TakeawayPage() {
  const veg = PLATES.filter((p) => p.diet === 'veg');
  const nonVeg = PLATES.filter((p) => p.diet === 'nonveg');

  return (
    <>
      <PageHero
        eyebrow="Takeaway"
        title={
          <>
            Hot thalis to go, from <em>{formatInr(LOWEST_PLATE)}</em>
          </>
        }
        breadcrumbs={[{ label: 'Takeaway' }]}
        image="/images/takeaway.png"
        imageAlt="Packed lunch box with rice, dal and sabzi"
        subtitle={
          <>
            No subscription needed. Message us what you want, and pick up a freshly packed{' '}
            <strong>lunch box</strong> from our Hindpiri kitchen.
          </>
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={whatsappUrl("Hi Student's Mess, I'd like to order a takeaway meal.")} variant="accent" size="lg">
            <WhatsAppIcon className="size-4" /> Order on WhatsApp
          </ButtonLink>
          <ButtonLink href={SITE_CONFIG.phoneHref} variant="outline-light" size="lg">
            <Phone className="size-4" /> Call {SITE_CONFIG.phoneDisplay}
          </ButtonLink>
        </div>
      </PageHero>

      {/* Menu */}
      <Section tone="ivory">
        <SectionHeader
          align="split"
          eyebrow="Takeaway menu"
          title={
            <>
              Pick a plate, <em>we’ll pack it</em>.
            </>
          }
          subtitle="Non-veg specials follow the weekly menu (fish on Wednesday, egg and biryani on Friday, chicken curry on Sunday), so message us to check what’s cooking today."
          action={
            <a href="/todays-menu" className="inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-semibold text-brand-900 hover:text-gold-700">
              See today’s menu <ArrowRight className="size-4" />
            </a>
          }
        />
        <div className="grid gap-5 lg:grid-cols-2">
          {[
            { label: 'Vegetarian', items: veg },
            { label: 'Non-vegetarian', items: nonVeg },
          ].map((group) => (
            <div key={group.label} data-reveal className="rounded-[1.25rem] border border-line bg-white p-5 sm:p-6">
              <p className="eyebrow">{group.label}</p>
              <ul className="mt-4 divide-y divide-line">
                {group.items.map((p) => (
                  <PlateRow key={p.name} plate={p} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* How + where */}
      <Section tone="paper">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeader align="left" eyebrow="How it works" title={<>Order ahead, <em>skip the wait</em>.</>} />
            <div className="grid gap-6 sm:grid-cols-3">
              <StepCard step="01" title="Message or call">
                Tell us what you’d like and how many.
              </StepCard>
              <StepCard step="02" title="We pack it hot">
                Sealed in spill-proof boxes, ready for the road.
              </StepCard>
              <StepCard step="03" title="Pick up & pay">
                Collect from our kitchen. Pay by cash or UPI.
              </StepCard>
            </div>
          </div>

          <aside data-reveal className="on-dark rounded-[1.5rem] bg-brand-900 p-6 sm:p-7 lg:col-span-5">
            <p className="eyebrow">Pickup counter</p>
            <p className="mt-3 flex gap-2.5 text-ivory">
              <MapPin className="mt-1 size-4 shrink-0 text-gold-300" />
              {SITE_CONFIG.address}
            </p>
            <dl className="mt-5 divide-y divide-white/10 border-y border-white/10 text-[0.9375rem]">
              {(
                [
                  ['Breakfast', MEAL_TIMES.breakfast],
                  ['Lunch', MEAL_TIMES.lunch],
                  ['Dinner', MEAL_TIMES.dinner],
                ] as const
              ).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-2.5">
                  <dt className="text-ivory/60">{k}</dt>
                  <dd className="text-ivory">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm text-ivory/60">Open all 7 days.</p>
            <ButtonLink href={SITE_CONFIG.mapsUrl} variant="outline-light" size="md" block className="mt-5">
              <MapPin className="size-4" /> Get directions
            </ButtonLink>
          </aside>
        </div>
      </Section>

      <CtaBanner
        title={
          <>
            Eating with us most days? <span>Save with a plan</span>.
          </>
        }
        subtitle={`Monthly plans bring the price down to ${formatInr(LOWEST_PER_MEAL)} a meal, with the same food.`}
        primaryCta={{ href: '/monthly-meal-plans', label: 'See monthly plans' }}
        secondaryCta={{ href: '/todays-menu', label: 'Today’s menu' }}
      />
    </>
  );
}
