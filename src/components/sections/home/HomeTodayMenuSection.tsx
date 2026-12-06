'use client';

import { useEffect, useState } from 'react';
import { ArrowLink } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { NonVegBadgeIcon, VegBadgeIcon } from '@/components/ui/Icons';
import { WEEKLY_MENU_SCHEDULE } from '@/data/menu';
import { useIstDay } from '@/lib/today';
import { cn } from '@/lib/cn';
import type { DayMeal } from '@/types';

const ORDER = [1, 2, 3, 4, 5, 6, 0];

function clean(text: string) {
  return text.replace(/\s*\((?:R\.D\.S\.B(?: Special)?|Pure Veg Specialty)\)/gi, '').trim();
}

function MealRows({ meal }: { meal: DayMeal }) {
  const rows: Array<[string, string]> = [
    ['Dal', meal.dal],
    ['Bread', meal.bread],
    ['Rice', meal.rice],
    ['Sides', meal.saladAndSides],
  ];
  return (
    <dl className="mt-5 space-y-2.5 text-[0.9375rem]">
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[4.25rem_1fr] gap-3">
          <dt className="text-muted">{k}</dt>
          <dd className="text-body">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function HomeTodayMenuSection() {
  const today = useIstDay();
  const [selected, setSelected] = useState(1);
  const [vegOnly, setVegOnly] = useState(false);

  useEffect(() => {
    if (today !== null) setSelected(today);
  }, [today]);

  const day = WEEKLY_MENU_SCHEDULE.find((d) => d.dayIndex === selected) ?? WEEKLY_MENU_SCHEDULE[0];

  const columns = [
    {
      key: 'breakfast',
      label: 'Breakfast',
      time: '7:30 – 10:00 AM',
      title: day.breakfast.title,
      body: (
        <>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-body">{day.breakfast.description}</p>
          {day.breakfast.sides && (
            <p className="mt-4 text-[0.9375rem]">
              <span className="text-muted">Served with</span> <span className="text-body">{day.breakfast.sides}</span>
            </p>
          )}
        </>
      ),
      nonVeg: undefined as string | undefined,
    },
    {
      key: 'lunch',
      label: 'Lunch',
      time: '11:30 AM – 3:30 PM',
      title: clean(day.lunch.mainSabzi),
      body: <MealRows meal={day.lunch} />,
      nonVeg: day.lunch.nonVegOption,
    },
    {
      key: 'dinner',
      label: 'Dinner',
      time: '7:30 – 10:30 PM',
      title: clean(day.dinner.mainSabzi),
      body: <MealRows meal={day.dinner} />,
      nonVeg: day.dinner.nonVegOption,
    },
  ];

  return (
    <Section tone="ivory" id="menu">
      <SectionHeader
        align="split"
        eyebrow="This week’s menu"
        title={
          <>
            Seven days, <em>seven</em> different menus.
          </>
        }
        subtitle="Every plan follows the same rotating menu, so you never eat the same thing two days running. Tap a day to see what’s cooking."
        action={<ArrowLink href="/todays-menu">Full weekly menu &amp; prices</ArrowLink>}
      />

      <div data-reveal className="flex flex-col gap-2 border-b border-line pb-4 md:flex-row md:items-center md:justify-between">
        <div role="tablist" aria-label="Day of the week" className="no-scrollbar -mx-[var(--gutter)] flex gap-1.5 overflow-x-auto px-[var(--gutter)] md:mx-0 md:px-0">
          {ORDER.map((idx) => {
            const d = WEEKLY_MENU_SCHEDULE.find((x) => x.dayIndex === idx)!;
            const active = idx === selected;
            const isToday = idx === today;
            return (
              <button
                key={d.dayId}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(idx)}
                className={cn(
                  'relative flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 text-[0.9375rem] sm:px-5 font-medium transition-colors duration-300',
                  active ? 'bg-brand-900 text-ivory' : 'text-body hover:bg-paper hover:text-brand-900'
                )}
              >
                {d.shortName}
                {isToday && (
                  <span className={cn('size-1.5 rounded-full', active ? 'bg-gold-300' : 'bg-gold-500')} aria-label="today" />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={vegOnly}
          onClick={() => setVegOnly((v) => !v)}
          className="inline-flex min-h-11 cursor-pointer items-center gap-3 self-start text-sm font-medium text-body md:self-auto"
        >
          <span
            className={cn(
              'relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300',
              vegOnly ? 'bg-veg' : 'bg-sand'
            )}
          >
            <span
              className={cn(
                'absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow-sm ring-1 ring-black/5 transition-transform duration-300',
                vegOnly ? 'translate-x-5' : 'translate-x-0'
              )}
            />
          </span>
          Veg only
        </button>
      </div>

      <div key={day.dayId} className="grid gap-px overflow-hidden rounded-b-[var(--radius-card)] md:grid-cols-3">
        {columns.map((col, i) => (
          <article
            key={col.key}
            className={cn('animate-fade-up py-5 md:px-6 md:py-6', i > 0 && 'border-t border-line md:border-l md:border-t-0', i === 0 && 'md:pl-0')}
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <div className="flex items-baseline justify-between gap-4">
              <span className="eyebrow">{col.label}</span>
              <span className="text-xs text-muted">{col.time}</span>
            </div>
            <h3 className="text-h3 mt-4">{col.title}</h3>
            {col.body}
            {col.nonVeg && !vegOnly && (
              <p className="mt-5 flex items-start gap-2.5 rounded-2xl bg-[#fbeeec] px-4 py-3 text-[0.9375rem] text-[#7a1f19]">
                <NonVegBadgeIcon size={16} className="mt-[0.2em] shrink-0" />
                <span>
                  <span className="font-semibold">Non-veg plan:</span> {col.nonVeg}
                </span>
              </p>
            )}
            {col.nonVeg && vegOnly && (
              <p className="mt-5 flex items-center gap-2.5 text-sm text-veg">
                <VegBadgeIcon size={14} /> Vegetarian plan
              </p>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
