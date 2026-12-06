import {
  Briefcase,
  Building2,
  CalendarHeart,
  Factory,
  GraduationCap,
  Hospital,
  Hotel,
  Phone,
  Presentation,
} from 'lucide-react';
import { BulkQuoteForm } from '@/components/forms/BulkQuoteForm';
import { StepCard } from '@/components/ui/Card';
import { ButtonLink } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { POLICY } from '@/data/pricing';
import { SITE_CONFIG, whatsappUrl } from '@/data/site';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: "Bulk Food Orders & Office Lunch Catering in Ranchi | Student's Mess",
  description:
    'Bulk tiffin and catering in Ranchi for offices, PGs, hostels, coaching institutes, hospitals and events. Daily lunch box service or one-off orders, cooked fresh and delivered hot.',
  keywords:
    'bulk food order ranchi, office lunch catering ranchi, lunch box service, tiffin service in ranchi, hostel mess contract ranchi, pg food supply ranchi, event catering ranchi',
  path: '/bulk-orders',
});

const SEGMENTS = [
  { icon: Briefcase, title: 'Offices & companies', desc: 'Daily team lunches at your lunch hour.' },
  { icon: Hotel, title: 'PGs', desc: 'Breakfast, lunch and dinner for residents.' },
  { icon: GraduationCap, title: 'Hostels & coaching', desc: 'Meals planned around class timings.' },
  { icon: Hospital, title: 'Hospitals & clinics', desc: 'Light, simple food for staff and attendants.' },
  { icon: Factory, title: 'Factories & shifts', desc: 'Filling meals timed to shift changes.' },
  { icon: Presentation, title: 'Seminars & trainings', desc: 'Packed thalis for workshops and meetings.' },
  { icon: CalendarHeart, title: 'Poojas & family events', desc: 'Veg or non-veg menus for functions.' },
  { icon: Building2, title: 'Shops & showrooms', desc: 'Lunch for retail and branch staff.' },
];

const WHY = [
  { title: 'Cooking since 1999', desc: 'Feeding Ranchi from the same family kitchen for more than 25 years.' },
  { title: 'Same food, any size', desc: `From ${POLICY.deliveryMinGroup} people to large groups, it comes out of the same pots and recipes.` },
  { title: 'Your menu, your timing', desc: 'Veg, non-veg or a mix, with delivery set to when your people eat.' },
  { title: 'Clean, separate prep', desc: 'RO-filtered water, sunflower oil and separate counters for non-veg.' },
];

const STEPS = [
  { title: 'Tell us your numbers', desc: 'Headcount, location, veg or non-veg, and how often.' },
  { title: 'Get a menu and price', desc: 'We call you with a menu and an itemised quote.' },
  { title: 'Try it first', desc: 'Start with a short trial to check taste, temperature and timing.' },
  { title: 'Daily delivery begins', desc: 'Meals arrive hot, on schedule, with one monthly bill.' },
];

export default function BulkOrdersPage() {
  return (
    <>
      <PageHero
        eyebrow="Bulk & corporate"
        title={
          <>
            Meals for teams, hostels and events, <em>cooked fresh</em>
          </>
        }
        breadcrumbs={[{ label: 'Bulk Orders' }]}
        image="/images/gallery_pack.png"
        imageAlt="Sealed meal trays packed for a bulk order"
        subtitle={
          <>
            A dependable <strong>lunch box service</strong> and catering for offices, PGs, hostels, hospitals and
            functions across Ranchi, from the kitchen that has been running since 1999.
          </>
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#quote-form" variant="accent" size="lg">
            Get a quote
          </ButtonLink>
          <ButtonLink href={whatsappUrl("Hi, I'd like to discuss a bulk meal order.")} variant="outline-light" size="lg">
            <WhatsAppIcon className="size-4" /> Discuss on WhatsApp
          </ButtonLink>
        </div>
      </PageHero>

      {/* Who */}
      <Section tone="ivory">
        <SectionHeader
          align="split"
          eyebrow="Who we feed"
          title={
            <>
              Daily meals or a <em>one-off</em> order.
            </>
          }
          subtitle="Regular contracts and single events, for any group from five people upward."
        />
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {SEGMENTS.map(({ icon: Icon, title, desc }, i) => (
            <li
              key={title}
              data-reveal
              style={{ ['--reveal-delay' as string]: `${(i % 4) * 60}ms` }}
              className="rounded-[1.25rem] border border-line bg-white p-4 sm:p-5"
            >
              <Icon className="size-5 text-gold-600" />
              <h3 className="mt-3 font-display text-[1.0625rem] leading-snug text-brand-900 sm:text-lg">{title}</h3>
              <p className="mt-1 text-sm leading-snug text-soft">{desc}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Why + how */}
      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader align="left" eyebrow="Why Student’s Mess" title={<>Home food, <em>at scale</em>.</>} className="!mb-6" />
            <ol className="divide-y divide-line border-y border-line">
              {WHY.map((w, i) => (
                <li key={w.title} data-reveal className="grid grid-cols-[2.5rem_1fr] gap-3 py-4">
                  <span className="font-display text-2xl italic leading-none text-gold-500">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-h4">{w.title}</h3>
                    <p className="mt-1 text-[0.9375rem] text-copy">{w.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <SectionHeader align="left" eyebrow="How it works" title={<>From quote to <em>first meal</em>.</>} className="!mb-6" />
            <div className="grid gap-6 sm:grid-cols-2">
              {STEPS.map((s, i) => (
                <StepCard key={s.title} step={i + 1} title={s.title}>
                  {s.desc}
                </StepCard>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Quote */}
      <section id="quote-form" className="on-dark grain relative isolate overflow-hidden bg-brand-950">
        <div className="container-site section-y relative">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div data-reveal className="lg:col-span-5">
              <Eyebrow>Get a quote</Eyebrow>
              <h2 className="text-h2">
                Tell us about your <em>group</em>.
              </h2>
              <p className="text-lead mt-4 text-ivory/70">
                Share your headcount and location and we’ll call you back with a menu and a price.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <ButtonLink href={SITE_CONFIG.phoneHref} variant="outline-light" size="md">
                  <Phone className="size-4" /> {SITE_CONFIG.phoneDisplay}
                </ButtonLink>
                <ButtonLink href={whatsappUrl("Hi, I'd like a quote for a bulk meal order.")} variant="whatsapp" size="md">
                  <WhatsAppIcon className="size-4" /> WhatsApp us
                </ButtonLink>
              </div>
            </div>
            <div data-reveal className="lg:col-span-7">
              <div className="on-light rounded-[1.5rem] bg-white p-5 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] sm:p-8">
                <BulkQuoteForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
