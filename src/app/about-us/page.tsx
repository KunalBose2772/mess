import Image from 'next/image';
import { Droplets, Flame, HandHeart, Leaf, RefreshCw, Wallet } from 'lucide-react';
import { CheckList } from '@/components/ui/CheckList';
import { CtaBanner } from '@/components/ui/CtaBanner';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { LOWEST_PER_MEAL, formatInr } from '@/data/pricing';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: "About Student's Mess Ranchi | Family-Run Tiffin Service Since 1999",
  description:
    "Student's Mess is a family-run kitchen in Hindpiri, Ranchi, cooking home-style veg and non-veg meals for students, professionals and teams since 1999.",
  keywords:
    'mess in ranchi, tiffin service in ranchi, best tiffin service ranchi, tiffin services near me, lunch box service, mess menu, lunch box ranchi, ranchi mess service, mess khana',
  path: '/about-us',
});

const FACTS = [
  { value: '1999', label: 'Cooking since' },
  { value: '7 days', label: 'Open every week' },
  { value: '3', label: 'Meals a day' },
  { value: formatInr(LOWEST_PER_MEAL), label: 'Lowest per meal' },
];

const VALUES = [
  { icon: Flame, title: 'Home-style, always', desc: 'Everyday dal, sabzi, rice and roti, cooked the way it is at home.' },
  { icon: Leaf, title: 'Simple ingredients', desc: 'Fresh vegetables, sunflower oil, no soda and no artificial colour.' },
  { icon: Droplets, title: 'Clean kitchen', desc: 'RO-filtered water, washed steel utensils and separate non-veg prep.' },
  { icon: RefreshCw, title: 'A menu that rotates', desc: 'Something different every day of the week, so it never gets dull.' },
  { icon: Wallet, title: 'Fair prices', desc: `Monthly plans from ${formatInr(LOWEST_PER_MEAL)} a meal, paid in advance, no hidden extras.` },
  { icon: HandHeart, title: 'Run by a family', desc: 'The same family has run the kitchen since the first day.' },
];

const HYGIENE = [
  'RO-filtered water for cooking and drinking.',
  'Separate counters and utensils for veg and non-veg.',
  'Kitchen and steel utensils washed down before and after every meal service.',
  'Food packed hot in sealed, spill-proof containers.',
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            A family kitchen, feeding Ranchi <em>since 1999</em>.
          </>
        }
        breadcrumbs={[{ label: 'About Us' }]}
        image="/images/gallery_kitchen.png"
        imageAlt="The Student's Mess kitchen in Hindpiri, Ranchi"
        subtitle={
          <>
            Home-style <strong>mess khana</strong>, a daily changing <strong>mess menu</strong> and a dependable{' '}
            <strong>lunch box service</strong>, all from one kitchen in Nizam Nagar, Hindpiri.
          </>
        }
      />

      {/* Story */}
      <Section tone="ivory">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div data-reveal className="lg:col-span-7">
            <Eyebrow>Our story</Eyebrow>
            <h2 className="text-h2">
              It started with students who <em>missed home food</em>.
            </h2>
            <div className="mt-5 space-y-4 text-[0.9375rem] leading-relaxed text-copy sm:text-base">
              <p>
                In 1999, students arriving in Ranchi for coaching had plenty of places to eat, but nothing that tasted
                like home. Student&apos;s Mess began as a small dining table in Nizam Nagar, Hindpiri, cooking for a
                handful of them.
              </p>
              <p>
                Word spread. Today the same family kitchen feeds students, working professionals, bachelors, PGs and
                office teams across Ranchi, through monthly plans, takeaway and bulk orders.
              </p>
              <p>
                The rules haven&apos;t changed: fresh vegetables, simple spices, no shortcuts, and food you could
                happily eat twice a day, every day.
              </p>
            </div>
          </div>
          <div data-reveal className="lg:col-span-5">
            <dl className="grid grid-cols-2 gap-3 sm:gap-4">
              {FACTS.map((f) => (
                <div key={f.label} className="rounded-[1.25rem] border border-line bg-white p-4 sm:p-5">
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{f.label}</dt>
                  <dd className="mt-1 font-display text-3xl text-brand-900 sm:text-4xl">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section tone="paper">
        <SectionHeader
          align="split"
          eyebrow="What we stand for"
          title={
            <>
              The way we <em>cook and serve</em>.
            </>
          }
          subtitle="Six things that haven't changed since the first plate."
        />
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {VALUES.map(({ icon: Icon, title, desc }, i) => (
            <li
              key={title}
              data-reveal
              style={{ ['--reveal-delay' as string]: `${(i % 3) * 60}ms` }}
              className="flex gap-4 rounded-[1.25rem] border border-line bg-white p-4 sm:p-5"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold-500/10">
                <Icon className="size-5 text-gold-600" />
              </span>
              <div>
                <h3 className="font-display text-[1.0625rem] leading-snug text-brand-900 sm:text-lg">{title}</h3>
                <p className="mt-1 text-sm leading-snug text-soft">{desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* Hygiene */}
      <Section tone="dark" className="grain overflow-hidden">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div data-reveal className="lg:col-span-7">
            <Eyebrow>Kitchen hygiene</Eyebrow>
            <h2 className="text-h2">
              Clean enough for <em>our own family</em>.
            </h2>
            <p className="text-lead mt-4 text-ivory/70">
              Good food starts with a clean kitchen. This is the routine we follow every day.
            </p>
            <CheckList
              className="mt-6 text-ivory/85 [&_li]:text-ivory/85"
              items={HYGIENE.map((content) => ({ content, iconClassName: 'text-gold-300' }))}
            />
          </div>
          <div data-reveal className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-white/10">
              <Image
                src="/images/gallery_prep.png"
                alt="Food being prepared at the Student's Mess kitchen"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Section>

      <CtaBanner
        title={
          <>
            Taste it for yourself, <span>starting tomorrow</span>.
          </>
        }
        subtitle="Pick a monthly plan, or drop by for a single thali first."
        primaryCta={{ href: '/monthly-meal-plans', label: 'See monthly plans' }}
        secondaryCta={{ href: '/contact', label: 'Contact us' }}
      />
    </>
  );
}
