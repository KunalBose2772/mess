import { StepCard } from '@/components/ui/Card';
import { CtaBanner } from '@/components/ui/CtaBanner';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ArrowLink } from '@/components/ui/Button';
import { SubscriptionPlansGrid } from '@/components/sections/home/SubscriptionPlansGrid';
import { HomeFaqSection } from '@/components/sections/home/HomeFaqSection';
import { PLANS_FAQS } from '@/data/faqs';
import { whatsappUrl } from '@/data/site';
import { buildMetadata } from '@/lib/seo';
import { WeeklyMenuTable } from '@/components/menu/WeeklyMenuTable';
import { LOWEST_PER_MEAL, formatInr } from '@/data/pricing';

export const metadata = buildMetadata({
  title: "Monthly Tiffin Service in Ranchi & Mess in Ranchi | Student's Mess",
  description:
    'Affordable monthly mess in Ranchi with daily lunch box service. Fresh home-style veg and non-veg tiffin service in Ranchi, mess menu rotations, and budget meal subscriptions.',
  keywords:
    'tiffin service in ranchi, mess in ranchi, tiffin services near me, lunch box service, mess menu, lunch box meals near me, lunch service, lunch box ranchi, lunchbox ranchi, best tiffin service ranchi, ranchi mess service, mess khana',
  path: '/monthly-meal-plans',
});

const BENEFITS = [
  {
    title: 'Two hours back, every day',
    desc: 'No grocery runs, chopping or dishes. Put that time into your exams, your job or your rest.',
  },
  {
    title: 'Far less than eating out',
    desc: 'A monthly plan costs a fraction of daily restaurant orders or a private cook in Ranchi.',
  },
  {
    title: 'Light, low-oil cooking',
    desc: 'RO-filtered water, sunflower oil, no soda and no artificial colour. Food you can eat twice a day, every day.',
  },
  {
    title: 'Same taste, every day',
    desc: 'Lunch and dinner ready at the same time daily, cooked by the same family kitchen since 1999.',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Pick your plan',
    desc: 'Veg or non-veg, and one, two or three meals a day. The price above is all you pay.',
  },
  {
    num: '02',
    title: 'Confirm on WhatsApp',
    desc: 'Send your meal times and whether you will pick up in Hindpiri or need group delivery.',
  },
  {
    num: '03',
    title: 'Start the next day',
    desc: 'Pay in advance and your first hot, freshly cooked meal is ready from the very next day.',
  },
];

export default function MonthlyPlansPage() {
  return (
    <>
      <PageHero
        eyebrow="Monthly plans"
        title={
          <>
            Monthly tiffin service in Ranchi, from <em>{formatInr(LOWEST_PER_MEAL)} a meal</em>
          </>
        }
        breadcrumbs={[{ label: 'Monthly Plans' }]}
        image="/images/veg_plan.png"
        imageAlt="Vegetarian thali with dal, paneer, sabzi, rice and roti"
        subtitle={
          <>
            Looking for dependable <strong>tiffin services near me</strong> or a real <strong>mess in Ranchi</strong>?
            One monthly payment gets you a fresh <strong>lunch box service</strong>, a rotating{' '}
            <strong>mess menu</strong> and home-style food every day.
          </>
        }
      />

      <SubscriptionPlansGrid compareLink={false} />

      {/* Benefits */}
      <Section tone="ivory">
        <SectionHeader
          align="split"
          eyebrow="Why monthly"
          title={
            <>
              Stop thinking about <em>what to eat</em>.
            </>
          }
          subtitle="A monthly plan takes cooking, shopping and ordering off your list, so you can focus on your studies or your work."
        />
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b, i) => (
            <div key={b.title} data-reveal className="border-t border-line pt-6">
              <p className="font-display text-sm italic text-gold-700">0{i + 1}</p>
              <h3 className="text-h4 mt-3">{b.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-soft">{b.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Weekly rotation */}
      <Section tone="paper">
        <SectionHeader
          align="split"
          eyebrow="The week on a plate"
          title={
            <>
              A <em>mess menu</em> that changes every day.
            </>
          }
          subtitle="Regional variety through the week keeps your daily lunch box fresh and balanced. Non-veg plans add four special meals a week."
          action={<ArrowLink href="/todays-menu">Full menu with sides</ArrowLink>}
        />

        <WeeklyMenuTable meals={['breakfast', 'lunch', 'dinner']} />
      </Section>

      {/* Steps */}
      <Section tone="ivory">
        <SectionHeader
          align="split"
          eyebrow="Getting started"
          title={
            <>
              Three steps to your <em>first meal</em>.
            </>
          }
          subtitle="No forms or apps. Most people are set up in a single WhatsApp conversation."
        />
        <div className="grid gap-10 md:grid-cols-3 lg:gap-12">
          {STEPS.map((step) => (
            <StepCard key={step.num} step={step.num} title={step.title}>
              {step.desc}
            </StepCard>
          ))}
        </div>
      </Section>

      <HomeFaqSection
        items={PLANS_FAQS}
        eyebrow="Plan questions"
        title={
          <>
            Payments, pausing &amp; <em>delivery</em>.
          </>
        }
        subtitle="Clear answers on advance payment, pausing your plan and where we deliver in Ranchi."
      />

      <CtaBanner
        title={
          <>
            Your first meal can be <span>tomorrow</span>.
          </>
        }
        subtitle={
          <>
            Skip kitchen stress and irregular restaurant food. Subscribe to Ranchi&apos;s most dependable{' '}
            <strong>lunch box service</strong> and <strong>mess in Ranchi</strong>.
          </>
        }
        primaryCta={{
          href: whatsappUrl("Hi, I'd like to subscribe to a monthly tiffin plan."),
          label: 'Subscribe on WhatsApp',
        }}
        secondaryCta={{ href: '/contact', label: 'Ask a question' }}
      />
    </>
  );
}
