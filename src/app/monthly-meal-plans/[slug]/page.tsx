import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { EnquiryButton } from '@/components/enquiry/EnquiryButton';
import { WeeklyMenuTable } from '@/components/menu/WeeklyMenuTable';
import { HomeFaqSection } from '@/components/sections/home/HomeFaqSection';
import { ButtonLink } from '@/components/ui/Button';
import { CheckList } from '@/components/ui/CheckList';
import { CtaBanner } from '@/components/ui/CtaBanner';
import { NonVegBadgeIcon, VegBadgeIcon, WhatsAppIcon } from '@/components/ui/Icons';
import { JsonLd } from '@/components/ui/JsonLd';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { DEDICATED_PLANS, getPlanBySlug, PLANS_SLUGS, type PlanDetail } from '@/data/plans';
import {
  MEAL_LABEL,
  MEAL_TIMES,
  MONTHLY_PRICES,
  POLICY,
  formatInr,
  mealsPerMonth,
  perMealPrice,
  type Diet,
} from '@/data/pricing';
import { SITE_CONFIG, whatsappUrl } from '@/data/site';
import { buildMetadata } from '@/lib/seo';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PLANS_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const plan = getPlanBySlug(slug);
  if (!plan) return {};
  return buildMetadata({
    title: plan.metaTitle,
    description: plan.metaDescription,
    path: `/monthly-meal-plans/${plan.slug}`,
  });
}

const DIET_LABEL: Record<Diet, string> = { veg: 'Veg', nonveg: 'Non-veg' };

function priceLine(plan: PlanDetail) {
  if (!plan.meals) return 'Quoted for your group';
  return plan.diets.map((d) => `${formatInr(MONTHLY_PRICES[d][plan.meals!])} ${DIET_LABEL[d].toLowerCase()}`).join(' · ');
}

function PriceBlock({ plan }: { plan: PlanDetail }) {
  if (!plan.meals) {
    return (
      <p className="text-ivory/75">
        Priced on headcount and meals per day. Individual plans start at{' '}
        <strong className="text-ivory">{formatInr(MONTHLY_PRICES.veg[1])}/month</strong>.
      </p>
    );
  }
  const meals = plan.meals;
  return (
    <div className="flex flex-wrap gap-x-10 gap-y-4">
      {plan.diets.map((d) => (
        <div key={d}>
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory/55">
            {d === 'veg' ? <VegBadgeIcon size={13} /> : <NonVegBadgeIcon size={13} />} {DIET_LABEL[d]}
          </p>
          <p className="mt-1.5 flex items-baseline gap-2">
            <span className="font-display text-[2.5rem] leading-none tracking-tight text-ivory">
              {formatInr(MONTHLY_PRICES[d][meals])}
            </span>
            <span className="text-sm text-ivory/60">/ month</span>
          </p>
          <p className="mt-1 text-sm text-ivory/60">{formatInr(perMealPrice(d, meals))} a meal</p>
        </div>
      ))}
    </div>
  );
}

export default async function PlanPage({ params }: Props) {
  const { slug } = await params;
  const plan = getPlanBySlug(slug);
  if (!plan) notFound();

  const pageUrl = `${SITE_CONFIG.baseUrl}/monthly-meal-plans/${plan.slug}`;
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': plan.meals ? 'Product' : 'Service',
    name: `${plan.title} | Student's Mess Ranchi`,
    description: plan.metaDescription,
    image: `${SITE_CONFIG.baseUrl}${plan.image}`,
    ...(plan.meals
      ? {
          brand: { '@type': 'Brand', name: "Student's Mess" },
          offers: plan.diets.map((d) => ({
            '@type': 'Offer',
            name: `${DIET_LABEL[d]} · ${MEAL_LABEL[plan.meals!]}`,
            priceCurrency: 'INR',
            price: String(MONTHLY_PRICES[d][plan.meals!]),
            availability: 'https://schema.org/InStock',
            url: pageUrl,
          })),
        }
      : { provider: { '@type': 'LocalBusiness', name: "Student's Mess" }, areaServed: 'Ranchi' }),
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: plan.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  const waMessage = `Hi Student's Mess, I'd like to subscribe to the ${plan.name} plan (${priceLine(plan)}).`;
  const otherPlans = Object.values(DEDICATED_PLANS).filter((p) => p.slug !== plan.slug);
  const isGroup = !plan.meals;

  const facts: Array<[string, string]> = plan.meals
    ? [
        ['Meals', `${MEAL_LABEL[plan.meals]} · ${mealsPerMonth(plan.meals)} a month`],
        ['Timings', plan.menuMeals.map((m) => `${m[0].toUpperCase()}${m.slice(1)} ${MEAL_TIMES[m]}`).join('\n')],
        ['Pickup', `${POLICY.pickup}. Delivery for groups of ${POLICY.deliveryMinGroup}+`],
        ['Payment', `${POLICY.payment}. Pause up to ${POLICY.maxPauseDaysPerMonth} days a month`],
      ]
    : [
        ['Who', `${POLICY.deliveryMinGroup} or more people at one address`],
        ['Meals', 'Breakfast, lunch, dinner or any mix'],
        ['Delivery', 'Doorstep, at the time your team eats'],
        ['Billing', 'One monthly bill, UPI or bank transfer'],
      ];

  return (
    <>
      <JsonLd data={productSchema} />
      <JsonLd data={faqSchema} />

      <PageHero
        eyebrow={plan.badge}
        title={plan.title}
        subtitle={plan.tagline}
        image={plan.image}
        imageAlt={plan.imageAlt}
        breadcrumbs={[{ label: 'Monthly Plans', href: '/monthly-meal-plans' }, { label: plan.name.split(' · ')[0] }]}
      >
        <PriceBlock plan={plan} />
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <EnquiryButton
            intent={isGroup ? 'bulk' : 'subscribe'}
            title={plan.name}
            summary={plan.meals ? `${priceLine(plan)} a month` : undefined}
            waMessage={waMessage}
            source={`Plan page: ${plan.slug}`}
            variant="accent"
            size="lg"
          >
            {isGroup ? 'Get a group quote' : 'Subscribe'} <ArrowRight className="size-4" />
          </EnquiryButton>
          <ButtonLink href={whatsappUrl(waMessage)} variant="outline-light" size="lg">
            <WhatsAppIcon className="size-4" /> Ask on WhatsApp
          </ButtonLink>
        </div>
      </PageHero>

      {/* What you get */}
      <Section tone="ivory">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeader align="left" eyebrow="What you get" title={<>The plan, <em>in short</em>.</>} className="!mb-5" />
            <p data-reveal className="text-[1.0625rem] leading-relaxed text-copy">
              {plan.overview}
            </p>
            <div data-reveal className="mt-7">
              <CheckList items={plan.features} />
            </div>
          </div>

          <aside data-reveal className="lg:col-span-5">
            <dl className="divide-y divide-line overflow-hidden rounded-[1.25rem] border border-line bg-white">
              {facts.map(([k, val]) => (
                <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 px-5 py-3.5 text-[0.9375rem]">
                  <dt className="text-muted">{k}</dt>
                  <dd className="whitespace-pre-line text-heading">{val}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 rounded-[1.25rem] bg-paper px-5 py-5">
              <p className="eyebrow">Good for</p>
              <ul className="mt-3 space-y-2 text-[0.9375rem] text-copy">
                {plan.suitableFor.map((s) => (
                  <li key={s} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-gold-500" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>

      {/* Weekly menu */}
      <Section tone="paper">
        <SectionHeader
          align="split"
          eyebrow="The week on this plan"
          title={<>What you’ll <em>eat</em> each day.</>}
          subtitle={
            plan.diets.includes('nonveg')
              ? 'Non-veg subscribers get the dish marked in red; veg subscribers get the veg special on those days.'
              : 'The same rotation every week. On non-veg days you get a vegetarian special.'
          }
          action={
            <Link href="/todays-menu" className="inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-semibold text-brand-900 hover:text-gold-700">
              Today’s full menu <ArrowRight className="size-4" />
            </Link>
          }
        />
        <div data-reveal>
          <WeeklyMenuTable meals={plan.menuMeals} showNonVeg={plan.diets.includes('nonveg')} />
        </div>
      </Section>

      {/* Other plans */}
      <Section tone="ivory" compact>
        <h2 data-reveal className="text-h3">Compare with other plans</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {otherPlans.map((p) => (
            <li key={p.slug} data-reveal>
              <Link
                href={`/monthly-meal-plans/${p.slug}`}
                className="group flex h-full flex-col justify-between gap-4 rounded-[1.25rem] border border-line bg-white p-5 transition-shadow duration-300 hover:shadow-lift"
              >
                <div>
                  <p className="font-display text-lg leading-snug text-brand-900">{p.title}</p>
                  <p className="mt-1 text-sm text-soft">{p.meals ? MEAL_LABEL[p.meals] : `Delivery for ${POLICY.deliveryMinGroup}+`}</p>
                </div>
                <p className="flex items-center justify-between text-[0.9375rem] font-semibold text-heading">
                  {p.meals ? `From ${formatInr(Math.min(...p.diets.map((d) => MONTHLY_PRICES[d][p.meals!])))}/mo` : 'Custom quote'}
                  <ArrowUpRight className="size-4 text-gold-600 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <HomeFaqSection
        items={plan.faqs.map((f) => ({ q: f.question, a: f.answer }))}
        eyebrow="Questions"
        title={<>About this <em>plan</em>.</>}
        subtitle="Prices, timings, pausing and delivery."
      />

      <CtaBanner
        title={<>Start <span>tomorrow</span>.</>}
        subtitle="Send us a message today and your first meal can be ready tomorrow."
        primaryCta={{ href: whatsappUrl(waMessage), label: 'Subscribe on WhatsApp' }}
        secondaryCta={{ href: SITE_CONFIG.phoneHref, label: `Call ${SITE_CONFIG.phoneDisplay}` }}
      />
    </>
  );
}
