'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { NonVegBadgeIcon, VegBadgeIcon } from '@/components/ui/Icons';
import { EnquiryButton } from '@/components/enquiry/EnquiryButton';
import { cn } from '@/lib/cn';
import { LOWEST_THALI, MONTHLY_PRICES, formatInr, perMealPrice } from '@/data/pricing';

type Meals = 1 | 2 | 3;

const MEAL_OPTIONS: Array<{ value: Meals; label: string; hint: string }> = [
  { value: 1, label: '1 meal', hint: 'Lunch or dinner' },
  { value: 2, label: '2 meals', hint: 'Lunch + dinner' },
  { value: 3, label: '3 meals', hint: 'With breakfast' },
];

const PRICES = MONTHLY_PRICES;

const DETAIL_HREF: Record<'veg' | 'nonveg', Record<Meals, string>> = {
  veg: {
    1: '/monthly-meal-plans/single-meal-plan',
    2: '/monthly-meal-plans/veg-monthly-meal-plan',
    3: '/monthly-meal-plans/full-board-meal-plan',
  },
  nonveg: {
    1: '/monthly-meal-plans/single-meal-plan',
    2: '/monthly-meal-plans/non-veg-monthly-meal-plan',
    3: '/monthly-meal-plans/full-board-meal-plan',
  },
};

const PLAN_COPY = {
  veg: {
    title: 'Vegetarian',
    tagline: 'Everyday home food, with a special on every non-veg day.',
    image: '/images/veg_plan.png',
    imageAlt: 'Vegetarian thali with dal, paneer, sabzi, rice and roti',
    features: [
      'Rice, dal, seasonal sabzi, bhujia and 4 phulkas',
      'Matar Paneer (Wed), Dal Bhaat Chokha & Veg Biryani (Fri), Shahi Paneer (Sun)',
      'Salad, curd or raita and house pickle',
    ],
  },
  nonveg: {
    title: 'Non-vegetarian',
    tagline: 'Everything in the veg plan, plus four non-veg meals a week.',
    image: '/images/nonveg_plan.png',
    imageAlt: 'Chicken curry with rice and roti',
    features: [
      'Rohu fish curry (Wed lunch) and egg curry (Fri lunch)',
      'Hyderabadi chicken biryani (Fri dinner)',
      'Dehati chicken curry (Sun dinner)',
    ],
  },
} as const;

function PlanCard({ kind, meals, featured }: { kind: 'veg' | 'nonveg'; meals: Meals; featured?: boolean }) {
  const copy = PLAN_COPY[kind];
  const price = PRICES[kind][meals];
  const perMeal = perMealPrice(kind, meals);
  const mealsText = meals === 1 ? '1 meal a day' : meals === 2 ? 'Lunch + dinner' : 'Breakfast, lunch + dinner';
  const waMessage = `Hi Student's Mess, I'd like to subscribe to the ${copy.title} plan, ${mealsText} (${formatInr(price)}/month).`;

  return (
    <article
      data-reveal
      className={cn(
        'group relative flex w-[86%] shrink-0 snap-center flex-col overflow-hidden rounded-[1.5rem] sm:w-[62%] lg:w-auto',
        featured ? 'on-dark bg-brand-900 text-ivory shadow-lift' : 'on-light border border-line bg-white'
      )}
    >
      <div className="zoom-media relative aspect-[16/9] overflow-hidden lg:aspect-[2/1]">
        <Image src={copy.image} alt={copy.imageAlt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-brand-900 shadow-sm">
          {kind === 'veg' ? <VegBadgeIcon size={14} /> : <NonVegBadgeIcon size={14} />}
          {kind === 'veg' ? 'Pure veg' : 'Veg + non-veg'}
        </div>
        {featured && (
          <div className="absolute right-5 top-5 rounded-full bg-gold-400 px-3 py-1.5 text-xs font-semibold text-brand-950">
            Most chosen
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <h3 className="text-h3">{copy.title}</h3>
        <p className="mt-1 text-[0.9375rem] text-soft">{copy.tagline}</p>

        <div className="mt-5 flex items-end gap-3">
          <span key={price} className="animate-fade-up font-display text-[2.5rem] leading-none sm:text-[2.75rem] tracking-[-0.03em] text-heading">
            {formatInr(price)}
          </span>
          <span className="pb-1.5 text-sm text-soft">/ month</span>
        </div>
        <p className="mt-2 text-sm text-soft">
          {mealsText} · <span className="font-semibold text-heading">{formatInr(perMeal)} per meal</span>
        </p>

        <ul className="mt-5 space-y-2 border-t border-hairline pt-5 text-[0.9375rem]">
          {copy.features.map((f) => (
            <li key={f} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-gold-500" />
              <span>{f}</span>
            </li>
          ))}
          {meals === 3 && (
            <li className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-gold-500" />
              <span>Hot breakfast daily: paratha, idli, kachori, poha, dhuska or puri</span>
            </li>
          )}
        </ul>

        <div className="mt-auto flex flex-col gap-2.5 pt-6 sm:flex-row">
          <EnquiryButton
            intent="subscribe"
            title={`${copy.title} · ${mealsText}`}
            summary={`${formatInr(price)} / month`}
            waMessage={waMessage}
            source="Plan card"
            variant={featured ? 'accent' : 'primary'}
            size="md"
            className="shrink-0 sm:flex-1"
          >
            Subscribe <ArrowRight className="size-4" />
          </EnquiryButton>
          <ButtonLink
            href={DETAIL_HREF[kind][meals]}
            variant={featured ? 'outline-light' : 'secondary'}
            size="md"
            className="shrink-0 sm:flex-1"
          >
            Plan details
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}

export function SubscriptionPlansGrid({ compareLink = true }: { compareLink?: boolean } = {}) {
  const [meals, setMeals] = useState<Meals>(2);

  return (
    <Section tone="paper" id="plans">
      <SectionHeader
        align="split"
        eyebrow="Monthly plans"
        title={
          <>
            One simple price. <em>Thirty days</em> of home food.
          </>
        }
        subtitle="Pay once a month, pick up from our Hindpiri kitchen or get doorstep delivery for groups of five or more. Pause up to five days whenever you travel."
      />

      {/* Meals-per-day switch */}
      <div data-reveal className="mb-6 flex justify-center lg:justify-start">
        <div role="radiogroup" aria-label="Meals per day" className="grid w-full grid-cols-3 rounded-full bg-white p-1 shadow-card ring-1 ring-line sm:inline-flex sm:w-auto sm:p-1.5">
          {MEAL_OPTIONS.map((opt) => {
            const active = meals === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setMeals(opt.value)}
                className={cn(
                  'relative flex min-h-11 cursor-pointer flex-col items-center justify-center rounded-full px-2 py-2 transition-colors duration-300 sm:px-7 sm:py-2.5',
                  active ? 'bg-brand-900 text-ivory' : 'text-body hover:text-brand-900'
                )}
              >
                <span className="text-[0.9375rem] font-semibold leading-tight">{opt.label}</span>
                <span className={cn('hidden whitespace-nowrap text-xs leading-tight sm:block', active ? 'text-ivory/60' : 'text-muted')}>{opt.hint}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="no-scrollbar -mx-[var(--gutter)] flex snap-x snap-mandatory gap-3 overflow-x-auto px-[var(--gutter)] pb-1 sm:gap-4 lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
        <PlanCard kind="veg" meals={meals} />
        <PlanCard kind="nonveg" meals={meals} featured />
      </div>

      <div data-reveal className="mt-5 grid gap-4 md:grid-cols-2">
        <Link
          href="/monthly-meal-plans/corporate-group-meal-plan"
          className="group flex items-center justify-between gap-6 rounded-[1.25rem] border border-line bg-white px-5 py-4 sm:px-6 transition-shadow duration-500 hover:shadow-lift"
        >
          <div>
            <p className="font-display text-xl text-brand-900">Offices, PGs &amp; groups of 5+</p>
            <p className="mt-1 text-sm text-soft">Doorstep delivery, custom timings and one monthly bill.</p>
          </div>
          <ArrowUpRight className="size-5 shrink-0 text-gold-600 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
        <Link
          href="/takeaway"
          className="group flex items-center justify-between gap-6 rounded-[1.25rem] border border-line bg-white px-5 py-4 sm:px-6 transition-shadow duration-500 hover:shadow-lift"
        >
          <div>
            <p className="font-display text-xl text-brand-900">Just want one meal?</p>
            <p className="mt-1 text-sm text-soft">Takeaway thalis from {formatInr(LOWEST_THALI)}, no subscription needed.</p>
          </div>
          <ArrowUpRight className="size-5 shrink-0 text-gold-600 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>

      <p data-reveal className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-soft lg:justify-start">
        <span>100% advance payment</span>
        <span aria-hidden="true" className="hidden size-1 rounded-full bg-sand sm:block" />
        <span>Pause up to 5 days a month</span>
        <span aria-hidden="true" className="hidden size-1 rounded-full bg-sand sm:block" />
        <span>Self-pickup in Hindpiri · delivery for groups of 5+</span>
        {compareLink && (
          <Link href="/monthly-meal-plans" className="inline-flex min-h-11 items-center gap-1 font-semibold text-brand-900 hover:text-gold-700">
            Compare all plans <ArrowRight className="size-3.5" />
          </Link>
        )}
      </p>
    </Section>
  );
}
